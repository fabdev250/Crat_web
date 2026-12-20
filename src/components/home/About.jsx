import React from "react";
import Reveal from "../common/Reveal";
import { VALUES } from "../../data/site";
import { CheckCircle2, ArrowRight, Target, Eye } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24">
      {/* CBG Pro Asymmetric Editorial Intro Band */}
      <div className="grid gap-10 border-y border-slate-200 py-14 lg:grid-cols-[0.85fr_1.15fr] lg:py-20">
        <Reveal>
          <p className="eyebrow">Who we are</p>
          <h2 className="mt-4 max-w-md font-display text-4xl sm:text-5xl font-semibold leading-[1.08] tracking-[-0.035em] text-[#102A6B]">
            Practical technology built{" "}
            <span className="whitespace-nowrap text-[#FF6500]">hands-on.</span>
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <div className="max-w-2xl">
            <p className="text-xl sm:text-2xl leading-8 sm:leading-9 text-slate-700 font-normal">
              CR.Arcent Technology is a technology-focused company turning ideas
              into reliable digital systems, networks, skills, and everyday
              business support.
            </p>
            <p className="mt-5 text-base leading-7 text-slate-500">
              We work alongside local businesses, schools, young innovators, and
              organizations across Rubavu and Rwanda to make modern software,
              networking, digital services, and stationery supplies accessible,
              practical, and dependable.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Mission, Vision & Core Values Editorial Bento */}
      <div className="py-14 lg:py-20 grid lg:grid-cols-12 gap-6">
        <Reveal className="lg:col-span-5">
          <div className="h-full rounded-[2rem] bg-[#102A6B] text-white p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden">
            <div
              className="pointer-events-none absolute -right-16 -bottom-16 h-56 w-56 rounded-full border-[28px] border-[#FF6500]/15"
              aria-hidden="true"
            />
            <div className="relative z-10 space-y-8">
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF6500]">
                  <Target size={14} /> Our Mission
                </span>
                <p className="mt-3 text-slate-200 leading-7 text-sm sm:text-base">
                  To empower communities and businesses with practical
                  technology — reliable systems, clear training, and honest
                  support that create opportunities for youth and growth for
                  local businesses.
                </p>
              </div>

              <div className="h-px bg-white/10" />

              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF6500]">
                  <Eye size={14} /> Our Vision
                </span>
                <p className="mt-3 text-slate-200 leading-7 text-sm sm:text-base">
                  To be a trusted technology partner in Rwanda, known for
                  quality software, dependable networks, accessible digital
                  services, and career-changing training.
                </p>
              </div>
            </div>

            <div className="relative z-10 mt-9 pt-6 border-t border-white/10">
              <p className="font-display font-semibold text-sm text-white mb-3">
                What makes us different
              </p>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li className="flex gap-2.5">
                  <CheckCircle2 size={16} className="text-[#FF6500] shrink-0 mt-0.5" />
                  One team for software, networks, training &amp; shop supplies
                </li>
                <li className="flex gap-2.5">
                  <CheckCircle2 size={16} className="text-[#FF6500] shrink-0 mt-0.5" />
                  Practical, in-person support in Rubavu and surroundings
                </li>
                <li className="flex gap-2.5">
                  <CheckCircle2 size={16} className="text-[#FF6500] shrink-0 mt-0.5" />
                  Clear pricing and training so you stay independent
                </li>
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-7">
          <div className="h-full rounded-[2rem] border border-slate-200/90 bg-slate-50/70 p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="eyebrow">What guides us</p>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#102A6B]">
                    Our core values
                  </h3>
                </div>
                <span className="font-mono text-xs text-slate-400">06 PILLARS</span>
              </div>

              <div className="mt-7 grid sm:grid-cols-2 gap-4">
                {VALUES.map((v, idx) => (
                  <article
                    key={v.title}
                    className="group card-hover rounded-[1.5rem] border border-slate-200/80 bg-white p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-orange-50 text-[#FF6500] font-display font-bold text-xs transition group-hover:bg-[#102A6B] group-hover:text-white">
                        0{idx + 1}
                      </span>
                      <span className="h-px w-6 bg-[#FF6500]/50 transition-all group-hover:w-10 group-hover:bg-[#FF6500]" />
                    </div>
                    <p className="mt-4 font-display font-bold text-[#102A6B] text-base">
                      {v.title}
                    </p>
                    <p className="mt-1.5 text-sm text-slate-500 leading-6">
                      {v.text}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-3">
              <a
                href="#team"
                className="inline-flex items-center gap-2 rounded-full bg-[#102A6B] hover:bg-[#0b1e4f] text-white font-bold px-6 py-3.5 text-xs tracking-wide transition hover:-translate-y-0.5"
              >
                Meet the Team <ArrowRight size={14} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white text-[#102A6B] hover:border-[#FF6500] hover:text-[#FF6500] font-bold px-6 py-3.5 text-xs tracking-wide transition"
              >
                Work With Us <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
