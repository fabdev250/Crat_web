import React, { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock3,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  Mail,
  MessageCircle,
  Package,
  Phone,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { SHOP_CATEGORIES, formatRwf } from "../../data/products";
import { useShop } from "../../store/useShop";
import { readJSON } from "../../store/storage";
import { apiRequest } from "../../lib/api";

const TABLES = [
  { key: "order", label: "Orders" },
  { key: "training", label: "Training / Internship" },
  { key: "project", label: "Project requests" },
  { key: "message", label: "Messages" },
];

const EMPTY_PRODUCT = {
  name: "",
  category: SHOP_CATEGORIES[1],
  price: "",
  stock: "",
  image: "",
  description: "",
};
const LEGACY_SUBMISSION_KEYS = [
  "crat_orders",
  "crat_training_apps",
  "crat_project_requests",
  "crat_messages",
];
const LEGACY_MIGRATION_KEY = "crat_legacy_submissions_migrated_v1";

async function migrateLegacySubmissions(token) {
  if (localStorage.getItem(LEGACY_MIGRATION_KEY)) return 0;
  const submissions = LEGACY_SUBMISSION_KEYS.map((key) => ({
    key,
    entries: readJSON(key, []),
  })).filter((group) => Array.isArray(group.entries) && group.entries.length > 0);
  const total = submissions.reduce((sum, group) => sum + group.entries.length, 0);

  if (total === 0) {
    localStorage.setItem(LEGACY_MIGRATION_KEY, "true");
    return 0;
  }

  const result = await apiRequest("/api/admin/migrate-local-submissions", {
    method: "POST",
    token,
    body: { submissions },
  });
  if (result.processed !== total) {
    throw new Error("Some older browser submissions could not be migrated. They remain saved in this browser.");
  }

  LEGACY_SUBMISSION_KEYS.forEach((key) => localStorage.removeItem(key));
  localStorage.setItem(LEGACY_MIGRATION_KEY, "true");
  return result.imported;
}

function formatDate(value) {
  if (!value) return "Date unavailable";
  return new Date(value).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function whatsappNumber(phone) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (digits.startsWith("250")) return digits;
  if (digits.startsWith("0")) return `250${digits.slice(1)}`;
  return digits;
}

function ContactActions({ entry, label = "Chat with customer" }) {
  const phone = whatsappNumber(entry.phone);
  const message = encodeURIComponent(
    `Hello ${entry.name || "there"}, this is CRAT. We received your ${label === "Chat with customer" ? "request" : "order"} and would like to assist you.`
  );

  return (
    <div className="flex flex-wrap gap-2">
      {entry.phone && (
        <>
          <a
            href={`https://wa.me/${phone}?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-green-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-green-700"
          >
            <MessageCircle size={14} /> {label}
          </a>
          <a
            href={`tel:${entry.phone}`}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2.5 text-xs font-bold text-[#102A6B] transition hover:border-[#102A6B]"
          >
            <Phone size={14} /> Call
          </a>
        </>
      )}
      {entry.email && (
        <a
          href={`mailto:${entry.email}`}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2.5 text-xs font-bold text-[#102A6B] transition hover:border-[#102A6B]"
        >
          <Mail size={14} /> Email
        </a>
      )}
    </div>
  );
}

export default function AdminPanel({ open, onClose }) {
  const { products, productsError, saveProduct: persistProduct, removeProduct: persistDeleteProduct } = useShop();
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [token, setToken] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginBusy, setLoginBusy] = useState(false);
  const [migrationWarning, setMigrationWarning] = useState("");
  const [tab, setTab] = useState("products");
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_PRODUCT);
  const [entriesVersion, setEntriesVersion] = useState(0);
  const [entries, setEntries] = useState([]);
  const [entriesLoading, setEntriesLoading] = useState(false);
  const [entriesError, setEntriesError] = useState("");
  const [productError, setProductError] = useState("");
  const [productBusy, setProductBusy] = useState(false);

  useEffect(() => {
    if (!authed || tab === "products") return undefined;
    let active = true;
    setEntriesLoading(true);
    setEntriesError("");
    apiRequest(`/api/admin/submissions?type=${encodeURIComponent(tab)}`, { token })
      .then((data) => {
        if (active) setEntries(data);
      })
      .catch((error) => {
        if (active) {
          setEntriesError(error.message);
          if (error.message.includes("session")) {
            setAuthed(false);
            setToken("");
          }
        }
      })
      .finally(() => {
        if (active) setEntriesLoading(false);
      });
    return () => {
      active = false;
    };
  }, [authed, tab, token, entriesVersion]);

  if (!open) return null;

  const startNewProduct = () => {
    setEditingId(null);
    setForm(EMPTY_PRODUCT);
    setShowForm(true);
  };

  const editProduct = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      image: product.image,
      description: product.description,
    });
    setShowForm(true);
  };

  const saveProduct = async (event) => {
    event.preventDefault();
    const product = {
      ...form,
      name: form.name.trim(),
      description: form.description.trim(),
      image: form.image.trim(),
      price: Number(form.price),
      stock: Number(form.stock),
      ...(editingId ? { id: editingId } : {}),
    };

    setProductBusy(true);
    setProductError("");
    try {
      await persistProduct(product, token);
      setShowForm(false);
      setEditingId(null);
      setForm(EMPTY_PRODUCT);
    } catch (error) {
      setProductError(error.message);
    } finally {
      setProductBusy(false);
    }
  };

  const deleteProduct = async (product) => {
    if (!window.confirm(`Remove "${product.name}" from the shop?`)) return;
    setProductError("");
    try {
      await persistDeleteProduct(product.id, token);
      if (editingId === product.id) {
        setShowForm(false);
        setEditingId(null);
        setForm(EMPTY_PRODUCT);
      }
    } catch (error) {
      setProductError(error.message);
    }
  };

  const selectedTable = TABLES.find((table) => table.key === tab);

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Admin dashboard"
    >
      <div className="absolute inset-0 bg-[#0b1e4f]/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-[1.5rem] bg-slate-50 shadow-2xl sm:rounded-[2rem]">
        <div className="flex items-center justify-between bg-[#102A6B] px-5 py-4 text-white sm:px-7">
          <h2 className="flex items-center gap-2.5 font-display text-base font-bold tracking-[-0.01em]">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-[#FF6500]">
              <LayoutDashboard size={17} />
            </span>
            CRAT Admin Dashboard
          </h2>
          <div className="flex items-center gap-2">
            {authed && (
              <button
                type="button"
                onClick={() => {
                  setAuthed(false);
                  setToken("");
                  setPw("");
                }}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs font-bold transition hover:bg-white/20"
              >
                <LogOut size={14} /> <span className="hidden sm:inline">Lock</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close admin"
              className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {!authed ? (
          <form
            className="overflow-y-auto p-6 sm:p-8"
            onSubmit={async (event) => {
              event.preventDefault();
              setLoginBusy(true);
              setLoginError("");
              try {
                const result = await apiRequest("/api/admin/login", {
                  method: "POST",
                  body: { password: pw },
                });
                setToken(result.token);
                setAuthed(true);
                setPw("");
                setMigrationWarning("");
                try {
                  await migrateLegacySubmissions(result.token);
                } catch (error) {
                  setMigrationWarning(error.message);
                }
              } catch (error) {
                setLoginError(error.message);
              } finally {
                setLoginBusy(false);
              }
            }}
          >
            <p className="max-w-2xl text-sm leading-6 text-slate-600">
              Manage the CRAT Shop catalog and review customer submissions. This
              dashboard is connected to the CRAT server and MongoDB.
            </p>
            <label className="mt-5 block max-w-md">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                Admin password
              </span>
              <input
                type="password"
                value={pw}
                onChange={(event) => setPw(event.target.value)}
                className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#FF6500] focus:ring-4 focus:ring-[#FF6500]/10"
                autoComplete="current-password"
                required
              />
            </label>
            <button
              type="submit"
              disabled={loginBusy}
              className="btn-navy mt-5 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white disabled:cursor-wait disabled:opacity-60"
            >
              <LockKeyhole size={15} /> {loginBusy ? "Checking…" : "Unlock dashboard"}
            </button>
            {loginError && <p className="mt-4 text-sm font-medium text-red-600" role="alert">{loginError}</p>}
          </form>
        ) : (
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
            {migrationWarning && (
              <p className="border-b border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800" role="alert">
                {migrationWarning}
              </p>
            )}
            <div className="flex gap-2 overflow-x-auto border-b border-slate-200 bg-white p-3 sm:px-5">
              <button
                type="button"
                onClick={() => setTab("products")}
                className={`whitespace-nowrap rounded-full border px-4 py-2.5 text-xs font-bold transition-colors ${
                  tab === "products"
                    ? "border-[#102A6B] bg-[#102A6B] text-white"
                    : "border-slate-200 text-slate-600 hover:border-[#102A6B] hover:text-[#102A6B]"
                }`}
              >
                Products ({products.length})
              </button>
              {TABLES.map((table) => (
                <button
                  key={table.key}
                  type="button"
                  onClick={() => setTab(table.key)}
                  className={`whitespace-nowrap rounded-full border px-4 py-2.5 text-xs font-bold transition-colors ${
                    tab === table.key
                      ? "border-[#102A6B] bg-[#102A6B] text-white"
                      : "border-slate-200 text-slate-600 hover:border-[#102A6B] hover:text-[#102A6B]"
                  }`}
                >
                  {table.label}
                </button>
              ))}
            </div>

            {tab === "products" ? (
              <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-4 sm:p-6">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#102A6B]">
                      Shop products
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Add products or update price, stock, category, image, and details.
                    </p>
                  </div>
                  {productsError && (
                    <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800" role="alert">
                      Could not load the server catalog: {productsError}
                    </p>
                  )}
                  {productError && <p className="text-sm font-medium text-red-600" role="alert">{productError}</p>}
                  {!showForm && (
                    <button
                      type="button"
                      onClick={startNewProduct}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#FF6500] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#d65400]"
                    >
                      <Plus size={16} /> Add product
                    </button>
                  )}
                </div>

                {showForm && (
                  <form
                    onSubmit={saveProduct}
                    className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <h4 className="font-display font-bold text-[#102A6B]">
                        {editingId ? "Update product" : "Add a product"}
                      </h4>
                      <button
                        type="button"
                        onClick={() => {
                          setShowForm(false);
                          setEditingId(null);
                        }}
                        aria-label="Cancel product form"
                        className="grid h-8 w-8 place-items-center rounded-full text-slate-500 hover:bg-slate-100"
                      >
                        <X size={16} />
                      </button>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      <label className="text-xs font-semibold text-slate-600">
                        Product name
                        <input
                          required
                          value={form.name}
                          onChange={(event) => setForm({ ...form, name: event.target.value })}
                          className="mt-1 block w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal outline-none focus:border-[#FF6500]"
                        />
                      </label>
                      <label className="text-xs font-semibold text-slate-600">
                        Category
                        <select
                          value={form.category}
                          onChange={(event) => setForm({ ...form, category: event.target.value })}
                          className="mt-1 block w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-normal outline-none focus:border-[#FF6500]"
                        >
                          {SHOP_CATEGORIES.filter((category) => category !== "All").map((category) => (
                            <option key={category} value={category}>{category}</option>
                          ))}
                        </select>
                      </label>
                      <label className="text-xs font-semibold text-slate-600">
                        Price (RWF)
                        <input
                          required
                          type="number"
                          min="0"
                          step="1"
                          value={form.price}
                          onChange={(event) => setForm({ ...form, price: event.target.value })}
                          className="mt-1 block w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal outline-none focus:border-[#FF6500]"
                        />
                      </label>
                      <label className="text-xs font-semibold text-slate-600">
                        Stock quantity
                        <input
                          required
                          type="number"
                          min="0"
                          step="1"
                          value={form.stock}
                          onChange={(event) => setForm({ ...form, stock: event.target.value })}
                          className="mt-1 block w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal outline-none focus:border-[#FF6500]"
                        />
                      </label>
                      <label className="text-xs font-semibold text-slate-600 sm:col-span-2">
                        Product image URL
                        <input
                          required
                          type="url"
                          value={form.image}
                          onChange={(event) => setForm({ ...form, image: event.target.value })}
                          placeholder="https://..."
                          className="mt-1 block w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal outline-none focus:border-[#FF6500]"
                        />
                        <span className="mt-1 block font-normal text-slate-500">
                          Paste a public image URL. The preview updates as you enter it.
                        </span>
                      </label>
                      {form.image.trim() && (
                        <div className="sm:col-span-2 lg:col-span-3">
                          <img
                            src={form.image.trim()}
                            alt={form.name ? `${form.name} preview` : "Product image preview"}
                            className="h-32 w-32 rounded-xl border border-slate-200 bg-white object-cover"
                          />
                        </div>
                      )}
                      <label className="text-xs font-semibold text-slate-600 sm:col-span-2 lg:col-span-3">
                        Description
                        <textarea
                          required
                          rows={2}
                          value={form.description}
                          onChange={(event) => setForm({ ...form, description: event.target.value })}
                          className="mt-1 block w-full resize-y rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal outline-none focus:border-[#FF6500]"
                        />
                      </label>
                    </div>
                    <button
                      type="submit"
                      disabled={productBusy}
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#102A6B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0b1e4f] disabled:cursor-wait disabled:opacity-60"
                    >
                      <Save size={15} /> {productBusy ? "Saving…" : editingId ? "Save changes" : "Add to shop"}
                    </button>
                  </form>
                )}

                {products.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-12 text-center">
                    <Package className="mx-auto text-slate-300" size={28} />
                    <p className="mt-3 font-semibold text-[#102A6B]">No products in the catalog</p>
                    <p className="mt-1 text-sm text-slate-500">Add your first product to show it in CRAT Shop.</p>
                  </div>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {products.map((product) => (
                      <article key={product.id} className="flex min-w-0 gap-3 rounded-2xl border border-slate-200 bg-white p-3">
                        <img
                          src={product.image}
                          alt=""
                          className="h-20 w-20 shrink-0 rounded-xl bg-slate-100 object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <h4 className="truncate text-sm font-bold text-[#102A6B]">{product.name}</h4>
                          <p className="mt-1 truncate text-xs text-slate-500">{product.category}</p>
                          <p className="mt-1 text-sm font-bold text-[#FF6500]">{formatRwf(product.price)}</p>
                          <p className="text-xs text-slate-500">Stock: {product.stock}</p>
                          <div className="mt-2 flex gap-2">
                            <button
                              type="button"
                              onClick={() => editProduct(product)}
                              className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-bold text-[#102A6B] hover:border-[#102A6B]"
                            >
                              <Pencil size={12} /> Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteProduct(product)}
                              className="inline-flex items-center gap-1 rounded-full border border-red-100 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50"
                            >
                              <Trash2 size={12} /> Delete
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="flex-1 space-y-3 overflow-y-auto p-4 sm:p-6">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#102A6B]">{selectedTable.label}</h3>
                  <p className="mt-1 text-sm text-slate-500">Submissions from the CRAT server.</p>
                </div>
                {entriesLoading && (
                  <p className="rounded-2xl bg-white py-10 text-center text-sm text-slate-500">
                    Loading submissions…
                  </p>
                )}
                {entriesError && (
                  <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">
                    {entriesError}
                  </p>
                )}
                {!entriesLoading && !entriesError && entries.length === 0 && (
                  <p className="rounded-2xl bg-white py-10 text-center text-sm text-slate-400">
                    No submissions yet.
                  </p>
                )}
                {!entriesLoading && !entriesError && entries.map((entry) => {
                  const deleteEntry = async () => {
                    if (!window.confirm(`Delete this ${selectedTable.label.toLowerCase()} entry?`)) return;
                    try {
                      await apiRequest(`/api/admin/submissions/${encodeURIComponent(entry.id)}`, {
                        method: "DELETE",
                        token,
                      });
                      setEntriesVersion((version) => version + 1);
                    } catch (error) {
                      setEntriesError(error.message);
                    }
                  };

                  if (tab === "order") {
                    return (
                      <article key={entry.id} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="font-display text-lg font-bold text-[#102A6B]">{entry.name || "Customer"}</h4>
                              <span className="rounded-full bg-orange-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#FF6500]">
                                New order
                              </span>
                            </div>
                            <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                              <Clock3 size={12} /> {formatDate(entry.createdAt)}
                            </p>
                          </div>
                          <p className="font-display text-xl font-bold text-[#FF6500]">{formatRwf(entry.total)}</p>
                        </div>

                        <div className="mt-4 grid gap-2 rounded-xl bg-slate-50 p-3 sm:grid-cols-2">
                          <p className="flex items-center gap-2 text-sm text-slate-600">
                            <Phone size={14} className="text-[#102A6B]" />
                            <a href={`tel:${entry.phone}`} className="font-semibold hover:text-[#FF6500]">{entry.phone || "No phone"}</a>
                          </p>
                          <p className="text-sm text-slate-600">
                            <span className="font-semibold text-[#102A6B]">Delivery note:</span>{" "}
                            {entry.note || "No note"}
                          </p>
                        </div>

                        <div className="mt-4 space-y-2">
                          {(entry.items || []).map((item) => (
                            <div key={item.id} className="flex items-center gap-3 rounded-xl border border-slate-100 p-2.5">
                              <img
                                src={item.image}
                                alt=""
                                className="h-12 w-12 shrink-0 rounded-lg bg-slate-100 object-cover"
                              />
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-bold text-[#102A6B]">{item.name}</p>
                                <p className="text-xs text-slate-500">
                                  {item.qty} × {formatRwf(item.price)}
                                </p>
                              </div>
                              <p className="shrink-0 text-sm font-bold text-slate-700">
                                {formatRwf(item.qty * item.price)}
                              </p>
                            </div>
                          ))}
                        </div>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                          <ContactActions entry={entry} />
                          <button
                            type="button"
                            onClick={deleteEntry}
                            className="inline-flex items-center gap-2 rounded-full border border-red-100 px-3.5 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-50"
                          >
                            <Trash2 size={13} /> Delete
                          </button>
                        </div>
                      </article>
                    );
                  }

                  const message =
                    entry.message ||
                    entry.description ||
                    entry.extra ||
                    "";
                  return (
                    <article key={entry.id} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        <div>
                          <h4 className="font-display text-lg font-bold text-[#102A6B]">
                            {entry.name || entry.subject || "Customer"}
                          </h4>
                          <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                            <CalendarDays size={12} /> {formatDate(entry.createdAt)}
                          </p>
                        </div>
                        {(entry.subject || entry.type || entry.program) && (
                          <span className="w-fit rounded-full bg-[#102A6B]/8 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#102A6B]">
                            {entry.subject || entry.type || entry.program}
                          </span>
                        )}
                      </div>

                      <div className="mt-4 grid gap-3 rounded-xl bg-slate-50 p-3 sm:grid-cols-2">
                        {entry.phone && (
                          <p className="flex items-center gap-2 text-sm text-slate-600">
                            <Phone size={14} className="text-[#102A6B]" />
                            <a href={`tel:${entry.phone}`} className="font-semibold hover:text-[#FF6500]">{entry.phone}</a>
                          </p>
                        )}
                        {entry.email && (
                          <p className="flex items-center gap-2 truncate text-sm text-slate-600">
                            <Mail size={14} className="shrink-0 text-[#102A6B]" />
                            <a href={`mailto:${entry.email}`} className="truncate font-semibold hover:text-[#FF6500]">{entry.email}</a>
                          </p>
                        )}
                        {entry.company && <p className="text-sm text-slate-600"><span className="font-semibold text-[#102A6B]">Company:</span> {entry.company}</p>}
                        {entry.budget && <p className="text-sm text-slate-600"><span className="font-semibold text-[#102A6B]">Budget:</span> {entry.budget}</p>}
                        {entry.timeline && <p className="text-sm text-slate-600"><span className="font-semibold text-[#102A6B]">Timeline:</span> {entry.timeline}</p>}
                        {entry.education && <p className="text-sm text-slate-600"><span className="font-semibold text-[#102A6B]">Education:</span> {entry.education}</p>}
                        {entry.experience && <p className="text-sm text-slate-600"><span className="font-semibold text-[#102A6B]">Experience:</span> {entry.experience}</p>}
                        {entry.start && <p className="text-sm text-slate-600"><span className="font-semibold text-[#102A6B]">Start date:</span> {entry.start}</p>}
                      </div>

                      {message && (
                        <div className="mt-4 rounded-xl border border-slate-100 p-3">
                          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                            Message
                          </p>
                          <p className="mt-1 text-sm leading-6 text-slate-600">{message}</p>
                        </div>
                      )}

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        <ContactActions entry={entry} />
                        <button
                          type="button"
                          onClick={deleteEntry}
                          className="inline-flex items-center gap-2 rounded-full border border-red-100 px-3.5 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-50"
                        >
                          <Trash2 size={13} /> Delete
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
