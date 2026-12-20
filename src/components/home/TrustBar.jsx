import React from "react";
import Reveal from "../common/Reveal";
import { STATS } from "../../data/site";

export default function TrustBar() {
  return (
    <section aria-label="Company achievements">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-[#102A6B] px-7 py-12 text-white sm:px-12 lg:px-20 lg:py-16 shadow-2xl shadow-[#102A6B]/10">
          {/* Signature CBG Pro decorative oversized ring, colored in CRAT orange */}
          <div
            className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border-[35px] border-[#FF6500]/15"
            aria-hidden="true"
          />

          <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div>
              <p className="eyebrow text-[#FF6500]">Our impact</p>
              <h2 className="mt-4 max-w-xl font-display text-3xl sm:text-5xl font-semibold leading-[1.08] tracking-[-0.035em] text-white">
                When skills grow,{" "}
                <span className="text-[#FF6500]">everything</span> grows.
              </h2>
              <p className="mt-5 max-w-md text-sm sm:text-base leading-7 text-slate-300">
                From a student building their first web application to a local
                business running a dependable POS and network, we deliver
                practical results that last.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-6 border-t border-white/15 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              {STATS.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#FF6500]">
                    {s.value}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-slate-300">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
