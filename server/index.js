import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { randomUUID, timingSafeEqual } from "node:crypto";
import Product from "./models/Product.js";
import Submission from "./models/Submission.js";
import { requireAdmin } from "./middleware/requireAdmin.js";
import { notifyAdmin } from "./services/notifyAdmin.js";
import { PRODUCTS } from "../src/data/products.js";

const app = express();
const port = Number(process.env.PORT || 4000);
app.set("trust proxy", process.env.TRUST_PROXY === "true" ? 1 : false);
const categories = [
  "Printing paper",
  "Exercise books",
  "Notebooks",
  "Pens & Pencils",
  "Files & Folders",
  "Office supplies",
  "School supplies",
  "Printing materials",
];
// Serve these static catalog entries instead of their MongoDB records.
const staticProductOverrides = new Map(
  PRODUCTS.filter(({ id }) => ["p01", "p16"].includes(id)).map(({ id, ...product }) => [
    id,
    { _id: id, ...product },
  ])
);
const staticOrderProducts = new Map(
  [...staticProductOverrides.values()].flatMap((product) => {
    const variants = Array.isArray(product.variants) && product.variants.length
      ? product.variants
      : [product];
    return variants.map((variant, index) => {
      const id = variant.id || product._id;
      const orderProduct = { ...product, ...variant, _id: id };
      return [index === 0 && product.variants?.length ? product._id : id, orderProduct];
    });
  })
);
const submissionTypes = ["order", "training", "project", "message"];

app.disable("x-powered-by");
app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      const allowedOrigins = (process.env.CLIENT_ORIGIN || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
      if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Origin is not allowed by CORS."));
    },
  })
);
app.use(express.json({ limit: "1mb" }));

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});
const submissionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

function productJSON(product) {
  return {
    id: product._id,
    name: product.name,
    category: product.category,
    price: product.price,
    stock: product.stock,
    image: product.image,
    description: product.description,
    ...(product.variants ? { variants: product.variants } : {}),
  };
}

function submissionJSON(submission) {
  return {
    ...submission.data,
    id: submission._id.toString(),
    type: submission.type,
    createdAt: submission.createdAt,
    emailNotification: submission.emailNotification,
  };
}

function validateProduct(body) {
  const product = {
    name: typeof body.name === "string" ? body.name.trim() : "",
    category: typeof body.category === "string" ? body.category.trim() : "",
    price: Number(body.price),
    stock: Number(body.stock),
    image: typeof body.image === "string" ? body.image.trim() : "",
    description: typeof body.description === "string" ? body.description.trim() : "",
  };

  if (
    !product.name ||
    !categories.includes(product.category) ||
    !Number.isFinite(product.price) ||
    product.price < 0 ||
    !Number.isInteger(product.stock) ||
    product.stock < 0 ||
    !/^https?:\/\//i.test(product.image) ||
    !product.description
  ) {
    return null;
  }
  return product;
}

function validateSubmission(type, data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) return false;
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const phone = typeof data.phone === "string" ? data.phone.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";

  if (type === "order") {
    return (
      name.length >= 2 &&
      phone.length >= 7 &&
      Array.isArray(data.items) &&
      data.items.length > 0 &&
      data.items.length <= 100 &&
      data.items.every((item) => item && typeof item === "object")
    );
  }
  if (type === "training") {
    return name.length >= 2 && phone.length >= 7 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && typeof data.program === "string";
  }
  if (type === "project") {
    return name.length >= 2 && phone.length >= 7 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && typeof data.description === "string" && data.description.trim().length >= 10;
  }
  return name.length >= 2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && typeof data.message === "string" && data.message.trim().length >= 5;
}

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
});

app.get("/api/products", async (_req, res, next) => {
  try {
    const products = await Product.find({
      _id: { $nin: [...staticProductOverrides.keys()] },
    })
      .sort({ createdAt: -1 })
      .lean();
    return res.json([
      ...products.map(productJSON),
      ...[...staticProductOverrides.values()].map(productJSON),
    ]);
  } catch (error) {
    return next(error);
  }
});

app.post("/api/submissions", submissionLimiter, async (req, res, next) => {
  try {
    const { type, data } = req.body || {};
    if (!submissionTypes.includes(type) || !validateSubmission(type, data)) {
      return res.status(400).json({ error: "Please check the submitted information and try again." });
    }

    let storedData = { ...data };
    if (type === "order") {
      const quantitiesById = new Map();
      for (const item of data.items) {
        const id = String(item.id || "");
        const qty = Number(item.qty);
        quantitiesById.set(id, (quantitiesById.get(id) || 0) + qty);
      }
      const requestedItems = [...quantitiesById].map(([id, qty]) => ({ id, qty }));
      if (requestedItems.some((item) => !item.id || !Number.isInteger(item.qty) || item.qty < 1 || item.qty > 99)) {
        return res.status(400).json({ error: "The order contains invalid product quantities." });
      }

      const databaseProductIds = requestedItems
        .map((item) => item.id)
        .filter((id) => !staticOrderProducts.has(id));
      const foundProducts = await Product.find({
        _id: { $in: databaseProductIds },
      }).lean();
      const productsById = new Map(foundProducts.map((item) => [item._id, item]));
      for (const [id, product] of staticOrderProducts) {
        productsById.set(id, product);
      }
      if (requestedItems.some((item) => !productsById.has(item.id))) {
        return res.status(400).json({ error: "One or more products are no longer available. Refresh the shop and try again." });
      }

      const items = requestedItems.map(({ id, qty }) => {
        const product = productsById.get(id);
        if (qty > product.stock) {
          throw Object.assign(new Error(`${product.name} does not have enough stock.`), { status: 400 });
        }
        return {
          id,
          name: product.name,
          price: product.price,
          image: product.image,
          qty,
        };
      });
      storedData = {
        name: data.name.trim(),
        phone: data.phone.trim(),
        note: typeof data.note === "string" ? data.note.trim() : "",
        items,
        total: items.reduce((sum, item) => sum + item.price * item.qty, 0),
      };
    }

    const submission = await Submission.create({ type, data: storedData });
    let emailNotification = "sent";
    try {
      await notifyAdmin(submission);
    } catch (emailError) {
      emailNotification = "failed";
      console.error("Admin notification email failed:", emailError.message);
    }
    submission.emailNotification = emailNotification;
    await submission.save();

    let confirmationEmailSent = false;
    if (storedData.email) {
      try {
        const { sendConfirmation } = await import("./services/sendConfirmation.js");
        await sendConfirmation(type, storedData);
        confirmationEmailSent = true;
      } catch (emailError) {
        console.error("Customer confirmation email failed:", emailError.message);
      }
    }

    return res.status(201).json({
      submission: submissionJSON(submission),
      emailNotification,
      confirmationEmailSent,
      ...(emailNotification === "failed" && {
        warning: "Your information was saved, but the admin email alert could not be sent. Please contact CRAT directly if this is urgent.",
      }),
    });
  } catch (error) {
    return next(error);
  }
});

app.post("/api/admin/login", loginLimiter, async (req, res) => {
  const configuredPassword = process.env.ADMIN_PASSWORD || "";
  const submittedPassword = typeof req.body?.password === "string" ? req.body.password : "";
  const expectedPassword = Buffer.from(configuredPassword);
  const attemptedPassword = Buffer.from(submittedPassword);
  const passwordMatches =
    expectedPassword.length > 0 &&
    attemptedPassword.length === expectedPassword.length &&
    timingSafeEqual(attemptedPassword, expectedPassword);

  if (!passwordMatches) {
    return res.status(401).json({ error: "Incorrect admin password." });
  }
  const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET, { expiresIn: "8h" });
  return res.json({ token });
});

app.get("/api/admin/submissions", requireAdmin, async (req, res, next) => {
  try {
    const { type } = req.query;
    if (!submissionTypes.includes(type)) {
      return res.status(400).json({ error: "A valid submission type is required." });
    }
    const submissions = await Submission.find({ type }).sort({ createdAt: -1 }).lean();
    return res.json(submissions.map(submissionJSON));
  } catch (error) {
    return next(error);
  }
});

app.post("/api/admin/migrate-local-submissions", requireAdmin, async (req, res, next) => {
  try {
    const groups = req.body?.submissions;
    if (!Array.isArray(groups)) {
      return res.status(400).json({ error: "Local submissions must be provided as a list." });
    }

    let imported = 0;
    let processed = 0;
    const legacyTypeByKey = {
      crat_orders: "order",
      crat_training_apps: "training",
      crat_project_requests: "project",
      crat_messages: "message",
    };

    for (const group of groups) {
      const type = legacyTypeByKey[group?.key];
      if (!type || !Array.isArray(group.entries)) continue;
      for (const entry of group.entries.slice(0, 500)) {
        if (!entry || typeof entry !== "object" || Array.isArray(entry)) continue;
        const { id, createdAt, ...data } = entry;
        if (!id || !validateSubmission(type, data)) continue;
        processed += 1;
        const timestamp = new Date(createdAt);
        const legacyId = `${group.key}:${id}`;
        const result = await Submission.updateOne(
          { legacyId },
          {
            $setOnInsert: {
              type,
              data,
              legacyId,
              createdAt: Number.isNaN(timestamp.getTime()) ? new Date() : timestamp,
              emailNotification: "not-sent",
            },
          },
          { upsert: true }
        );
        if (result.upsertedCount) imported += 1;
      }
    }

    return res.json({ imported, processed });
  } catch (error) {
    return next(error);
  }
});

app.delete("/api/admin/submissions/:id", requireAdmin, async (req, res, next) => {
  try {
    const deleted = await Submission.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Submission was not found." });
    return res.status(204).end();
  } catch (error) {
    return next(error);
  }
});

app.post("/api/admin/products", requireAdmin, async (req, res, next) => {
  try {
    const product = validateProduct(req.body || {});
    if (!product) return res.status(400).json({ error: "Please provide valid product details." });
    const created = await Product.create({ _id: randomUUID(), ...product });
    return res.status(201).json(productJSON(created));
  } catch (error) {
    return next(error);
  }
});

app.put("/api/admin/products/:id", requireAdmin, async (req, res, next) => {
  try {
    const product = validateProduct(req.body || {});
    if (!product) return res.status(400).json({ error: "Please provide valid product details." });
    const updated = await Product.findByIdAndUpdate(req.params.id, product, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: "Product was not found." });
    return res.json(productJSON(updated));
  } catch (error) {
    return next(error);
  }
});

app.delete("/api/admin/products/:id", requireAdmin, async (req, res, next) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Product was not found." });
    return res.status(204).end();
  } catch (error) {
    return next(error);
  }
});

app.use((error, _req, res, next) => {
  console.error("API request failed:", error);
  if (res.headersSent) return next(error);
  const status = Number(error.status) || 500;
  return res.status(status).json({
    error: status < 500 ? error.message : "The server could not complete the request.",
  });
});

async function start() {
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI must be configured.");
  if (!process.env.ADMIN_PASSWORD) throw new Error("ADMIN_PASSWORD must be configured.");
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error("JWT_SECRET must be at least 32 characters.");
  }

  await mongoose.connect(process.env.MONGODB_URI);
  const productCount = await Product.countDocuments();
  if (productCount === 0) {
    await Product.insertMany(
      PRODUCTS.map(({ id, ...product }) => ({ _id: id, ...product }))
    );
    console.log(`Seeded ${PRODUCTS.length} shop products.`);
  }
  app.listen(port, () => {
    console.log(`CRAT API listening on http://localhost:${port}`);
  });
}

start().catch((error) => {
  console.error("Unable to start CRAT API:", error);
  process.exitCode = 1;
});
