import nodemailer from "nodemailer";

function getTransport() {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error("SMTP settings are not configured.");
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: SMTP_SECURE === "true",
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

export async function notifyAdmin(submission) {
  const messageSubjects = {
    "General inquiry": "Website contact message",
    "Software project": "Software project inquiry",
    "Mobile app": "Mobile app inquiry",
    Networking: "Networking inquiry",
    "Digital services help": "Digital services inquiry",
    "Training / Internship": "Training / internship inquiry",
    "CRAT Shop order": "CRAT Shop order inquiry",
  };
  const applicationType =
    submission.data.type === "Internship" || submission.data.type === "Mentorship"
      ? submission.data.type
      : "Training";
  const typeName =
    submission.type === "message"
      ? messageSubjects[submission.data.subject] || "Website contact message"
      : {
          order: "Shop order",
          training: `${applicationType} application`,
          project: "Software project request",
        }[submission.type];
  const subject = `CRAT Website: New ${typeName}`;
  const body = [
    `New ${typeName} received from the CRAT website.`,
    `Received: ${submission.createdAt.toISOString()}`,
    "",
    JSON.stringify(submission.data, null, 2),
  ].join("\n");

  await getTransport().sendMail({
    from: process.env.MAIL_FROM || process.env.SMTP_USER,
    to: process.env.ADMIN_EMAIL || "jsongclaude21@gmail.com",
    replyTo: submission.data.email || undefined,
    subject,
    text: body,
  });
}
