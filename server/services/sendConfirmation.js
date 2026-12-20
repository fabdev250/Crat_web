import nodemailer from "nodemailer";

export async function sendConfirmation(type, data) {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error("SMTP settings are not configured.");
  }

  const messages = {
    order: "We received your CRAT Shop order and will contact you shortly to confirm pickup or delivery.",
    training: `We received your ${data.type || "training"} application for ${data.program}. Our team will contact you with next steps.`,
    project: "We received your software project request. Our team will review it and get back to you.",
    message: "We received your message. Our team will get back to you soon.",
  };
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: SMTP_SECURE === "true",
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  await transport.sendMail({
    from: process.env.MAIL_FROM || SMTP_USER,
    to: data.email,
    subject: "We received your message — CR.Arcent Technology",
    text: `Hello ${data.name},\n\n${messages[type]}\n\nCR.Arcent Technology\n${process.env.ADMIN_EMAIL || "jsongclaude21@gmail.com"}`,
  });
}
