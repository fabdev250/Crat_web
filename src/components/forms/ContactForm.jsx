import React, { useState } from "react";
import { submitWebsiteData } from "../../lib/api";

const inputCls =
  "mt-1.5 w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-[#FF6500] focus:bg-white focus:ring-4 focus:ring-[#FF6500]/10";

const labelCls = "block text-xs font-bold uppercase tracking-[0.14em] text-slate-500";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "General inquiry", message: "" });
  const [errors, setErrors] = useState({});
  const [ok, setOk] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [emailWarning, setEmailWarning] = useState("");
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 3) errs.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Enter a valid email.";
    if (form.message.trim().length < 5) errs.message = "Write your message.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSubmitting(true);
    setSubmitError("");
    try {
      const result = await submitWebsiteData("message", form);
      setEmailWarning(result.warning || "");
      setOk(true);
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (ok) {
    return (
      <div className="rounded-[2rem] border border-slate-200/90 bg-white p-8 text-center" role="status">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-2xl font-bold text-green-700">✓</span>
        <h3 className="mt-4 font-display text-xl font-bold text-[#102A6B]">Message sent!</h3>
        <p className="mt-2 text-sm text-slate-600">Thank you, {form.name}. We will get back to you soon.</p>
        {emailWarning && <p className="mt-3 text-sm font-medium text-amber-700">{emailWarning}</p>}
        <button type="button" onClick={() => setOk(false)} className="mt-4 text-sm font-bold text-[#FF6500] hover:text-[#d65400]">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      aria-label="Contact form"
      className="rounded-[2rem] border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
    >
      <p className="eyebrow">Send a message</p>
      <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#102A6B]">
        We reply during business hours
      </h3>
      <div className="mt-6 grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className={labelCls}>Name *</span>
          <input value={form.name} onChange={(e) => set("name", e.target.value)} className={inputCls} autoComplete="name" />
          {errors.name && <span className="mt-1 block text-xs text-red-600">{errors.name}</span>}
        </label>
        <label className="block">
          <span className={labelCls}>Email *</span>
          <input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} className={inputCls} autoComplete="email" />
          {errors.email && <span className="mt-1 block text-xs text-red-600">{errors.email}</span>}
        </label>
        <label className="block">
          <span className={labelCls}>Phone</span>
          <input type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} className={inputCls} autoComplete="tel" />
        </label>
        <label className="block">
          <span className={labelCls}>Subject</span>
          <select value={form.subject} onChange={(e) => set("subject", e.target.value)} className={inputCls}>
            <option>General inquiry</option><option>Software project</option><option>Mobile app</option><option>Networking</option><option>Digital services help</option><option>Training / Internship</option><option>CRAT Shop order</option>
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className={labelCls}>Message *</span>
          <textarea value={form.message} onChange={(e) => set("message", e.target.value)} rows={4} className={inputCls} />
          {errors.message && <span className="mt-1 block text-xs text-red-600">{errors.message}</span>}
        </label>
      </div>
      {submitError && <p className="mt-4 text-sm font-medium text-red-600" role="alert">{submitError}</p>}
      <button
        type="submit"
        disabled={submitting}
        className="btn-primary mt-6 w-full rounded-full py-4 text-sm font-bold text-white disabled:cursor-wait disabled:opacity-60"
      >
        {submitting ? "Sending message…" : "Send Message"}
      </button>
    </form>
  );
}
