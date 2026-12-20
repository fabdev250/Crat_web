import React, { useState } from "react";
import { submitWebsiteData } from "../../lib/api";

const inputCls =
  "mt-1.5 w-full rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-[#FF6500] focus:bg-white focus:ring-4 focus:ring-[#FF6500]/10";

const labelCls = "block text-xs font-bold uppercase tracking-[0.14em] text-slate-500";

export default function TrainingForm({ defaultType = "Training", programs = [] }) {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", program: programs[0] || "Web Development",
    type: defaultType, education: "Secondary", experience: "Beginner",
    start: "", message: "",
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
    if (!form.program) errs.program = "Choose a program.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSubmitting(true);
    setSubmitError("");
    try {
      const result = await submitWebsiteData("training", form);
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
        <h3 className="mt-4 font-display text-xl font-bold text-[#102A6B]">Application received!</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
          Thank you, {form.name}. Your <strong>{form.type}</strong> application for{" "}
          <strong>{form.program}</strong> was received. We will contact you at {form.email} / {form.phone} with next steps.
        </p>
        {emailWarning && <p className="mx-auto mt-3 max-w-md text-sm font-medium text-amber-700">{emailWarning}</p>}
        <button
          type="button"
          onClick={() => { setOk(false); setForm({ ...form, name: "", email: "", phone: "", message: "" }); }}
          className="mt-5 text-sm font-bold text-[#FF6500] hover:text-[#d65400]"
        >
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      className="rounded-[2rem] border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm"
      aria-label={`${defaultType} application form`}
    >
      <p className="eyebrow">Apply now</p>
      <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#102A6B]">
        Apply for {defaultType}
      </h3>
      <div className="mt-6 grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className={labelCls}>Full name *</span>
          <input value={form.name} onChange={(e) => set("name", e.target.value)} className={inputCls} placeholder="Your full name" autoComplete="name" />
          {errors.name && <span className="mt-1 block text-xs text-red-600">{errors.name}</span>}
        </label>
        <label className="block">
          <span className={labelCls}>Email *</span>
          <input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} className={inputCls} placeholder="you@example.com" autoComplete="email" />
          {errors.email && <span className="mt-1 block text-xs text-red-600">{errors.email}</span>}
        </label>
        <label className="block">
          <span className={labelCls}>Phone *</span>
          <input type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} className={inputCls} placeholder="07…" autoComplete="tel" />
          {errors.phone && <span className="mt-1 block text-xs text-red-600">{errors.phone}</span>}
        </label>
        <label className="block">
          <span className={labelCls}>Program *</span>
          <select value={form.program} onChange={(e) => set("program", e.target.value)} className={inputCls}>
            {programs.map((p) => <option key={p}>{p}</option>)}
          </select>
        </label>
        <label className="block">
          <span className={labelCls}>Application type</span>
          <select value={form.type} onChange={(e) => set("type", e.target.value)} className={inputCls}>
            <option>Training</option><option>Internship</option><option>Mentorship</option>
          </select>
        </label>
        <label className="block">
          <span className={labelCls}>Education level</span>
          <select value={form.education} onChange={(e) => set("education", e.target.value)} className={inputCls}>
            <option>Primary</option><option>Secondary</option><option>University</option><option>Graduate</option><option>Other</option>
          </select>
        </label>
        <label className="block">
          <span className={labelCls}>Experience level</span>
          <select value={form.experience} onChange={(e) => set("experience", e.target.value)} className={inputCls}>
            <option>Beginner</option><option>Some basics</option><option>Intermediate</option><option>Advanced</option>
          </select>
        </label>
        <label className="block">
          <span className={labelCls}>Preferred start date</span>
          <input type="date" value={form.start} onChange={(e) => set("start", e.target.value)} className={inputCls} />
        </label>
      </div>
      <label className="mt-4 block">
        <span className={labelCls}>Message</span>
        <textarea value={form.message} onChange={(e) => set("message", e.target.value)} rows={4} className={inputCls} placeholder="Tell us your goal…" />
      </label>
      {submitError && <p className="mt-4 text-sm font-medium text-red-600" role="alert">{submitError}</p>}
      <button
        type="submit"
        disabled={submitting}
        className="btn-primary mt-6 w-full rounded-full py-4 text-sm font-bold text-white disabled:cursor-wait disabled:opacity-60"
      >
        {submitting ? "Sending application…" : defaultType === "Internship" ? "Apply for Internship" : "Apply for Training"}
      </button>
    </form>
  );
}
