import React from "react";
import Reveal from "../common/Reveal";
import ContactForm from "../forms/ContactForm";
import ProjectRequestForm from "../forms/ProjectRequestForm";
import { COMPANY } from "../../data/site";
import { Phone, Mail, MapPin, Clock, MessageCircle, CheckCircle2 } from "lucide-react";

export function QuoteSection() {
  return (
    <section id="quote" className="py-16 sm:py-20 lg:py-24 border-t border-slate-200 scroll-mt-24">
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">Start your project</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] tracking-[-0.035em] text-[#102A6B]">
            Request a software project.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Websites, apps, POS, school and business systems, e-commerce,
            databases, and APIs. Describe your idea — we reply with scope,
            price, and timeline.
          </p>
          <ul className="mt-7 space-y-3">
            {[
              "Free consultation, no commitment",
              "Clear written quote in 1–2 working days",
              "Training + handover included",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 text-sm font-medium text-slate-700"
              >
                <CheckCircle2 size={16} className="text-[#FF6500] shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={100} className="lg:col-span-7">
          <ProjectRequestForm />
        </Reveal>
      </div>
    </section>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 border-t border-slate-200 scroll-mt-24">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Get in touch</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold leading-[1.06] tracking-[-0.035em] text-[#102A6B]">
            Let's talk about your project.
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-6 text-slate-500">
          Call, WhatsApp, send a message, or visit us — we respond during
          business hours.
        </p>
      </div>

      <div className="mt-10 grid lg:grid-cols-12 gap-6 items-start">
        {/* Contact channels — editorial stacked cards */}
        <Reveal className="lg:col-span-5">
          <div className="space-y-3">
            <a
              href={COMPANY.phoneHref}
              className="group flex items-center gap-4 rounded-[1.5rem] border border-slate-200/90 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-[#FF6500]/60 hover:shadow-lg hover:shadow-[#102A6B]/[0.06]"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#FF6500] text-white">
                <Phone size={19} />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                  Call us
                </span>
                <span className="block font-bold text-[#102A6B]">{COMPANY.phone}</span>
              </span>
            </a>

            <a
              href={COMPANY.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-[1.5rem] border border-slate-200/90 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-green-500/60 hover:shadow-lg hover:shadow-[#102A6B]/[0.06]"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-green-600 text-white">
                <MessageCircle size={19} />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                  WhatsApp
                </span>
                <span className="block font-bold text-[#102A6B]">Chat now — fast replies</span>
              </span>
            </a>

            <a
              href={`mailto:${COMPANY.email}`}
              className="group flex items-center gap-4 rounded-[1.5rem] border border-slate-200/90 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-[#102A6B]/60 hover:shadow-lg hover:shadow-[#102A6B]/[0.06]"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#102A6B] text-white">
                <Mail size={19} />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                  Email
                </span>
                <span className="block truncate font-bold text-[#102A6B]">{COMPANY.email}</span>
              </span>
            </a>

            <div className="flex items-center gap-4 rounded-[1.5rem] border border-slate-200/90 bg-slate-50/70 p-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-[#102A6B] border border-slate-200">
                <MapPin size={19} />
              </span>
              <span>
                <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                  Visit us
                </span>
                <span className="block font-bold text-[#102A6B]">{COMPANY.location}</span>
              </span>
            </div>

            <div className="flex items-center gap-4 rounded-[1.5rem] border border-slate-200/90 bg-slate-50/70 p-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-[#102A6B] border border-slate-200">
                <Clock size={19} />
              </span>
              <span>
                <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                  Business hours
                </span>
                <span className="block font-semibold text-sm text-[#102A6B]">{COMPANY.hours}</span>
              </span>
            </div>

            <div className="rounded-[1.5rem] border border-dashed border-slate-300 bg-slate-50/70 p-5">
              <p className="font-display font-bold text-sm text-[#102A6B]">Find us</p>
              <p className="mt-1 text-xs text-slate-500">
                Google Maps embed for {COMPANY.location} goes here.
              </p>
              <div className="mt-3 grid h-36 place-items-center rounded-2xl border border-slate-200 bg-white text-sm text-slate-400">
                Map placeholder
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
