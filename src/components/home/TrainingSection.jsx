import React, { useState } from "react";
import Reveal from "../common/Reveal";
import TrainingForm from "../forms/TrainingForm";
import { GraduationCap, Briefcase, Users, Check, ArrowRight } from "lucide-react";

const PROGRAMS = [
  "Software Development",
  "Web Development",
  "Mobile Development",
  "Networking",
  "IT Support",
  "Database",
  "Other",
];

const TRACKS = [
  {
    number: "01",
    icon: GraduationCap,
    title: "Training",
    text: "Structured, practical courses with real projects and a certificate of completion.",
    points: ["Beginner-friendly", "Small groups", "Real projects", "Certificate"],
  },
  {
    number: "02",
    icon: Briefcase,
    title: "Internship / Attachment",
    text: "Work with our team on live tasks — ideal for students who need industrial attachment.",
    points: [
      "Supervised tasks",
      "Attachment reports",
      "Workplace habits",
      "Recommendation letter",
    ],
  },
  {
    number: "03",
    icon: Users,
    title: "Mentorship",
    text: "One-to-one guidance for career direction, portfolios, and job preparation.",
    points: ["Career plan", "Portfolio review", "Interview prep", "Ongoing advice"],
  },
];

export default function TrainingSection() {
  const [mode, setMode] = useState("Training");

  return (
    <section
      id="training"
      className="py-16 sm:py-20 lg:py-24 border-t border-slate-200 scroll-mt-24"
    >
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Learn with CRAT</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold leading-[1.06] tracking-[-0.035em] text-[#102A6B]">
            Practical training &amp; internships.
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-slate-500">
          Software development, web, mobile, networking, databases, and IT
          support — choose training, internship, or mentorship.
        </p>
      </div>

      {/* Numbered Track Cards matching Services */}
      <div className="mt-10 grid gap-4 md:grid-cols-3 mb-10">
        {TRACKS.map((t, i) => {
          const Icon = t.icon;
          return (
            <Reveal key={t.title} delay={i * 70}>
              <article className="group h-full rounded-[1.75rem] border border-slate-200/90 bg-white p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6500]/50 hover:shadow-xl hover:shadow-[#102A6B]/[0.07]">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-50 text-[#FF6500] transition-colors group-hover:bg-[#102A6B] group-hover:text-white">
                    <Icon size={22} strokeWidth={1.7} />
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {t.number}
                  </span>
                </div>
                <h3 className="mt-7 font-display text-xl font-bold text-[#102A6B]">
                  {t.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-slate-500">
                  {t.text}
                </p>
                <ul className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2">
                  {t.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-center gap-1.5 text-xs font-medium text-slate-600"
                    >
                      <Check size={13} className="text-[#FF6500] shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
                <span className="mt-6 block h-px w-8 bg-[#FF6500] transition-all group-hover:w-14" />
              </article>
            </Reveal>
          );
        })}
      </div>

      {/* Programs Dark Card + Application Form */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <Reveal className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-[#102A6B] text-white p-7 sm:p-9 shadow-xl shadow-[#102A6B]/15">
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border-[28px] border-[#FF6500]/15"
              aria-hidden="true"
            />
            <p className="eyebrow text-[#FF6500]">Open tracks</p>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em]">
              Available programs
            </h3>
            <ul className="mt-6 space-y-2 relative z-10">
              {PROGRAMS.map((p) => (
                <li
                  key={p}
                  className="flex items-center gap-3 rounded-2xl bg-white/[0.07] border border-white/10 px-4 py-3 text-sm font-medium text-slate-100"
                >
                  <span className="h-2 w-2 rounded-full bg-[#FF6500] shrink-0" />
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-7 relative z-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-300 mb-3">
                Select application track
              </p>
              <div
                className="grid grid-cols-2 gap-2"
                role="tablist"
                aria-label="Application type"
              >
                {["Training", "Internship"].map((m) => (
                  <button
                    key={m}
                    type="button"
                    role="tab"
                    aria-selected={mode === m}
                    onClick={() => setMode(m)}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-full text-xs font-bold px-4 py-3 transition ${
                      mode === m
                        ? "bg-[#FF6500] text-white shadow-lg shadow-[#FF6500]/25"
                        : "bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    {m} <ArrowRight size={13} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7">
          <TrainingForm key={mode} defaultType={mode} programs={PROGRAMS} />
        </Reveal>
      </div>
    </section>
  );
}
