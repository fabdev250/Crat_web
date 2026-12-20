import React, { useState } from "react";
import { submitWebsiteData } from "../../lib/api";

const inputCls =
  "mt-1.5 w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-[#FF6500] focus:bg-white focus:ring-4 focus:ring-[#FF6500]/10";

const labelCls = "block text-xs font-bold uppercase tracking-[0.14em] text-slate-500";

const TYPES = ["Website", "Web Application", "Mobile App", "Business Management System", "E-commerce", "POS", "Database System", "API", "Other"];

export default function ProjectRequestForm() {
  const [form, setForm] = useState({
    name: "", company: "", email: "", phone: "", type: "Website",
    description: "", budget: "Under 500,000 RWF", timeline: "1 month", extra: "",
  });
  const [errors, setErrors] = useState({});
  const [ok, setOk] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [emailWarning, setEmailWarning] = useState("");
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 3) errs.name = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Enter a valid email.";
    if (form.phone.trim().length < 9) errs.phone = "Enter a valid phone number.";
    if (form.description.trim().length < 10) errs.description = "Describe your project briefly (min 10 characters).";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSubmitting(true);
    setSubmitError("");
    try {
      const result = await submitWebsiteData("project", form);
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
        <h3 className="mt-4 font-display text-xl font-bold text-[#102A6B]">Request received!</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
          Thank you, {form.name}. Your <strong>{form.type}</strong> request was received. We will reply
          with a quote and clarifying questions within 1–2 working days.
        </p>
        {emailWarning && <p className="mx-auto mt-3 max-w-md text-sm font-medium text-amber-700">{emailWarning}</p>}
        <button type="button" onClick={() => setOk(false)} className="mt-5 text-sm font-bold text-[#FF6500] hover:text-[#d65400]">
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      aria-label="Software project request form"
      className="rounded-[2rem] border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
    >
      <p className="eyebrow">Request a quote</p>
      <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#102A6B]">
        Free, with no commitment
      </h3>
      <p className="mt-1 text-sm text-slate-500">We respond with scope, price, and timeline.</p>
      <div className="mt-6 grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className={labelCls}>Full name *</span>
          <input value={form.name} onChange={(e) => set("name", e.target.value)} className={inputCls} autoComplete="name" />
          {errors.name && <span className="mt-1 block text-xs text-red-600">{errors.name}</span>}
        </label>
        <label className="block">
          <span className={labelCls}>Company / Organization</span>
          <input value={form.company} onChange={(e) => set("company", e.target.value)} className={inputCls} placeholder="Optional" autoComplete="organization" />
        </label>
        <label className="block">
          <span className={labelCls}>Email *</span>
          <input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} className={inputCls} autoComplete="email" />
          {errors.email && <span className="mt-1 block text-xs text-red-600">{errors.email}</span>}
        </label>
        <label className="block">
          <span className={labelCls}>Phone *</span>
          <input type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} className={inputCls} autoComplete="tel" />
          {errors.phone && <span className="mt-1 block text-xs text-red-600">{errors.phone}</span>}
        </label>
        <label className="block">
          <span className={labelCls}>Project type</span>
          <select value={form.type} onChange={(e) => set("type", e.target.value)} className={inputCls}>
            {TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label className="block">
          <span className={labelCls}>Budget range</span>
          <select value={form.budget} onChange={(e) => set("budget", e.target.value)} className={inputCls}>
            <option>Under 500,000 RWF</option><option>500,000 – 1,500,000 RWF</option><option>1,500,000 – 5,000,000 RWF</option><option>Above 5,000,000 RWF</option><option>Not sure yet</option>
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className={labelCls}>Expected timeline</span>
          <select value={form.timeline} onChange={(e) => set("timeline", e.target.value)} className={inputCls}>
            <option>Urgent (under 2 weeks)</option><option>1 month</option><option>1–3 months</option><option>Flexible</option>
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className={labelCls}>Project description *</span>
          <textarea value={form.description} onChange={(e) => set("description", e.target.value)} rows={4} className={inputCls} placeholder="What should the system do? Who will use it?" />
          {errors.description && <span className="mt-1 block text-xs text-red-600">{errors.description}</span>}
        </label>
        <label className="block sm:col-span-2">
          <span className={labelCls}>Additional requirements</span>
          <textarea value={form.extra} onChange={(e) => set("extra", e.target.value)} rows={2} className={inputCls} placeholder="Optional" />
        </label>
      </div>
      {submitError && <p className="mt-4 text-sm font-medium text-red-600" role="alert">{submitError}</p>}
      <button
        type="submit"
        disabled={submitting}
        className="btn-navy mt-6 w-full rounded-full py-4 text-sm font-bold text-white disabled:cursor-wait disabled:opacity-60"
      >
        {submitting ? "Sending request…" : "Request a Quote"}
      </button>
    </form>
  );
}
