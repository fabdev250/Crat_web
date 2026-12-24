import React, { useState } from "react";
import Reveal from "../common/Reveal";
import { PROJECTS, PROJECT_CATEGORIES } from "../../data/projects";
import { X, ArrowUpRight } from "lucide-react";

export default function Portfolio() {
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState(null);

  const list = cat === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === cat);

  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-24 scroll-mt-24">
      {/* CBG Pro split editorial heading */}
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Our work</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold leading-[1.06] tracking-[-0.035em] text-[#102A6B]">
            Projects, in focus.
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-6 text-slate-500">
          A sample of websites, systems, apps, and networks we deliver — new
          work is added regularly.
        </p>
      </div>

      {/* Category pills */}
      <div className="mt-8 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Filter projects">
        {PROJECT_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={cat === c}
            onClick={() => setCat(c)}
            className={`whitespace-nowrap text-xs font-bold px-4 py-2.5 rounded-full border transition-colors ${
              cat === c
                ? "bg-[#102A6B] text-white border-[#102A6B] shadow-md shadow-[#102A6B]/20"
                : "bg-white text-slate-600 border-slate-200 hover:border-[#102A6B] hover:text-[#102A6B]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* CBG Pro gallery grid with floating label chips */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 70}>
            <button
              type="button"
              onClick={() => setOpen(p)}
              aria-label={`View details of ${p.title}`}
              className="group relative block w-full overflow-hidden rounded-[1.5rem] border border-slate-200/80 bg-slate-50 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6500]/60 hover:shadow-xl hover:shadow-[#102A6B]/10"
            >
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[1.18] object-cover transition duration-500 group-hover:scale-105"
              />

              {/* Floating navy label chip — CBG Pro signature */}
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl bg-[#102A6B]/90 px-3.5 py-2.5 text-white backdrop-blur">
                <span className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#FF6500]">
                    {p.category}
                  </span>
                  <span className="block truncate text-xs font-semibold">
                    {p.title}
                  </span>
                </span>
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/15 opacity-0 transition group-hover:opacity-100">
                  <ArrowUpRight size={14} />
                </span>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {/* Lightbox */}
      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={open.title}
        >
          <div className="absolute inset-0 bg-[#0b1e4f]/90 backdrop-blur-sm" onClick={() => setOpen(null)} />
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Close project"
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-slate-700 shadow-lg transition hover:text-[#FF6500]"
            >
              <X size={18} />
            </button>
            <img src={open.image} alt={open.title} className="w-full aspect-[16/9] object-cover" />
            <div className="p-6 sm:p-8">
              <p className="eyebrow">{open.category}</p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#102A6B]">
                {open.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{open.text}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {open.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#quote"
                  onClick={() => setOpen(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF6500] hover:bg-[#d65400] text-white text-sm font-bold px-6 py-3.5 transition-colors"
                >
                  Start a similar project <ArrowUpRight size={15} />
                </a>
                {open.url && (
                  <a
                    href={open.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#102A6B] text-[#102A6B] text-sm font-bold px-6 py-3.5 transition-colors hover:bg-[#102A6B] hover:text-white"
                  >
                    Visit live project <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
