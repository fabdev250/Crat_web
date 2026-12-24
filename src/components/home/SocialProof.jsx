import React from "react";
import Reveal from "../common/Reveal";
import { TESTIMONIALS } from "../../data/site";
import { ShieldCheck, Headset, Wallet, MapPin, Star, ArrowRight, Quote } from "lucide-react";

const REASONS = [
  {
    number: "01",
    icon: ShieldCheck,
    title: "Reliable & accountable",
    text: "Written scope, clear timelines, and handover documentation.",
  },
  {
    number: "02",
    icon: Headset,
    title: "Real after-support",
    text: "Training for your staff plus reachable maintenance and support.",
  },
  {
    number: "03",
    icon: Wallet,
    title: "Fair local pricing",
    text: "Options for small businesses, schools, and growing organizations.",
  },
  {
    number: "04",
    icon: MapPin,
    title: "Local & accessible",
    text: "In-person help in Rubavu with remote follow-up where possible.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-20 lg:py-24" aria-label="Why choose us">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-[#102A6B] px-7 py-12 sm:px-12 lg:px-16 lg:py-16 text-white shadow-2xl shadow-[#102A6B]/15">
          <div
            className="pointer-events-none absolute -left-24 -bottom-28 h-80 w-80 rounded-full border-[35px] border-[#FF6500]/15"
            aria-hidden="true"
          />
          <div className="relative z-10">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="eyebrow text-[#FF6500]">Why CRAT</p>
                <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold leading-[1.08] tracking-[-0.035em] text-white">
                  One team that knows{" "}
                  <span className="text-[#FF6500]">your setup.</span>
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-slate-300">
                We combine software, networks, training, and everyday shop
                services — so you deal with one accountable team.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {REASONS.map((r) => {
                const Icon = r.icon;
                return (
                  <div
                    key={r.title}
                    className="group rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-6 backdrop-blur transition-colors hover:bg-white/[0.1]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#FF6500]/20 text-[#FF6500] transition-colors group-hover:bg-[#FF6500] group-hover:text-white">
                        <Icon size={20} strokeWidth={1.7} />
                      </span>
                      <span className="font-mono text-xs text-white/40">{r.number}</span>
                    </div>
                    <h3 className="mt-6 font-display text-lg font-bold text-white">
                      {r.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{r.text}</p>
                    <span className="mt-5 block h-px w-8 bg-[#FF6500] transition-all duration-300 group-hover:w-14" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Testimonials() {
  if (!TESTIMONIALS.length) return null;

  return (
    <section className="py-16 sm:py-20 lg:py-24" aria-label="Testimonials">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Feedback</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold leading-[1.06] tracking-[-0.035em] text-[#102A6B]">
            Words from our clients.
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-6 text-slate-500">
          Schools, shops, and graduates who work with us every day.
        </p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={t.name} delay={i * 80}>
            <figure className="group flex h-full flex-col rounded-[1.75rem] border border-slate-200/90 bg-white p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6500]/50 hover:shadow-xl hover:shadow-[#102A6B]/[0.07]">
              <Quote size={26} className="text-[#FF6500]" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 text-sm sm:text-base leading-7 text-slate-700">
                “{t.text}”
              </blockquote>
              <div className="mt-5 flex gap-1 text-[#FF6500]" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} size={14} fill="currentColor" />
                ))}
              </div>
              <figcaption className="mt-4 border-t border-slate-100 pt-4">
                <p className="font-display font-bold text-sm text-[#102A6B]">{t.name}</p>
                <p className="mt-0.5 text-xs text-slate-500">{t.role}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="pb-4" aria-label="Call to action">
      <Reveal>
        <div className="grid gap-8 py-16 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-center lg:py-24 border-t border-slate-200">
          <div>
            <p className="eyebrow">Ready to start?</p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-[-0.04em] text-[#102A6B]">
              Let's build your next{" "}
              <span className="font-editorial italic font-medium text-[#FF6500]">
                solution
              </span>{" "}
              together.
            </h2>
          </div>
          <div className="flex flex-col items-start gap-3 lg:items-end">
            <a
              href="#quote"
              className="group inline-flex items-center gap-3 rounded-full bg-[#FF6500] hover:bg-[#d65400] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#FF6500]/25 transition hover:-translate-y-0.5"
            >
              Request a quote
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#102A6B] text-white transition group-hover:translate-x-1">
                <ArrowRight size={14} />
              </span>
            </a>
            <p className="text-xs text-slate-500">
              +250 785 599 926 · Rubavu, Rwanda
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
