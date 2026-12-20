import React, { useState } from "react";
import Reveal from "../common/Reveal";
import { SERVICES } from "../../data/services";
import { Check, ArrowRight, ChevronDown } from "lucide-react";

export default function Services({ onShop }) {
  const [showAllDetails, setShowAllDetails] = useState(false);

  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24 scroll-mt-24">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">What we do</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold leading-[1.06] tracking-[-0.035em] text-[#102A6B]">
            Solutions rooted in reality.
          </h2>
        </div>
        <a
          href="#quote"
          className="inline-flex items-center gap-2 pb-1 text-sm font-bold text-[#FF6500] hover:text-[#102A6B] transition-colors"
        >
          Work with us <ArrowRight size={16} />
        </a>
      </div>

      {/* CBG Pro Numbered Editorial Card Grid (01 - 08) */}
      <div className="mt-10 sm:mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s, i) => {
          const Icon = s.icon;
          const num = String(i + 1).padStart(2, "0");
          const isExpanded = showAllDetails;

          return (
            <Reveal key={s.id} delay={(i % 4) * 70}>
              <article className="group h-full rounded-[1.75rem] border border-slate-200/90 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6500]/50 hover:shadow-xl hover:shadow-[#102A6B]/[0.07] flex flex-col">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-50 text-[#FF6500] transition-colors duration-300 group-hover:bg-[#102A6B] group-hover:text-white">
                    <Icon size={22} strokeWidth={1.7} />
                  </span>
                  <span className="font-mono text-xs font-medium text-slate-400">
                    {num}
                  </span>
                </div>

                <h3 className="mt-7 font-display text-xl font-bold tracking-[-0.02em] text-[#102A6B] group-hover:text-[#FF6500] transition-colors">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {s.text}
                </p>

                {isExpanded && (
                  <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                    {s.points.map((p) => (
                      <li
                        key={p}
                        className="flex items-center gap-2 text-xs font-medium text-slate-600"
                      >
                        <Check size={13} className="text-[#FF6500] shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto pt-6">
                  <span className="block h-px w-8 bg-[#FF6500] transition-all duration-300 group-hover:w-14" />
                  {s.cta.href === "#shop" ? (
                    <button
                      type="button"
                      onClick={onShop}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#102A6B] hover:text-[#FF6500] transition-colors"
                    >
                      {s.cta.label} <ArrowRight size={13} />
                    </button>
                  ) : (
                    <a
                      href={s.cta.href}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#102A6B] hover:text-[#FF6500] transition-colors"
                    >
                      {s.cta.label} <ArrowRight size={13} />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      {/* CBG Pro Signature Expandable Toggle Strip */}
      <div className="mt-8 flex flex-col items-center">
        <button
          type="button"
          onClick={() => setShowAllDetails((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-slate-600 hover:border-[#FF6500] hover:text-[#102A6B] transition-colors"
        >
          {showAllDetails ? "Hide deliverables" : "Show deliverables for all 8 areas"}
          <ChevronDown
            size={15}
            className={`transition-transform duration-300 ${
              showAllDetails ? "rotate-180 text-[#FF6500]" : ""
            }`}
          />
        </button>

        {showAllDetails && (
          <div className="mt-4 max-w-2xl rounded-2xl border border-orange-100 bg-orange-50/70 px-6 py-4 text-center text-sm text-slate-700">
            Every service includes a written scope, transparent local pricing,
            hands-on handover, and direct after-service support from our Rubavu
            team.
          </div>
        )}
      </div>
    </section>
  );
}
