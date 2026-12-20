import React from "react";
import Reveal from "../common/Reveal";
import {
  Code2,
  Smartphone,
  Wifi,
  FileCheck2,
  ArrowRight,
  Check,
} from "lucide-react";

function SpotRow(props) {
  const { flip, Icon, eyebrow, title, text, points, cta, image, alt } = props;
  return (
    <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      <Reveal className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 border border-orange-100 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF6500]">
            <Icon size={13} aria-hidden="true" /> {eyebrow}
          </span>
          <h3 className="mt-5 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold leading-[1.12] tracking-[-0.03em] text-[#102A6B]">
            {title}
          </h3>
          <p className="mt-4 text-base leading-7 text-slate-600">{text}</p>
          <ul className="mt-6 grid sm:grid-cols-2 gap-2.5">
            {points.map((p) => (
              <li
                key={p}
                className="flex items-start gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-700"
              >
                <Check size={15} className="text-[#FF6500] mt-0.5 shrink-0" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <a
            href={cta.href}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#102A6B] hover:bg-[#0b1e4f] text-white font-bold px-6 py-3.5 text-xs tracking-wide transition hover:-translate-y-0.5"
          >
            {cta.label} <ArrowRight size={14} />
          </a>
        </div>
      </Reveal>

      <Reveal delay={100} className={`lg:col-span-6 ${flip ? "lg:order-1" : ""}`}>
        <div className="group relative overflow-hidden rounded-[2rem] bg-[#102A6B] shadow-xl shadow-[#102A6B]/10">
          <img
            src={image}
            alt={alt}
            loading="lazy"
            className="w-full aspect-[16/10] object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1e4f]/40 via-transparent to-transparent"
            aria-hidden="true"
          />
        </div>
      </Reveal>
    </div>
  );
}

export default function TechSpotlights({ onShop }) {
  return (
    <section
      className="py-16 sm:py-20 lg:py-24 scroll-mt-24"
      aria-label="Technology focus areas"
    >
      <div className="space-y-16 md:space-y-24">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end border-b border-slate-200 pb-8">
          <div>
            <p className="eyebrow">Core engineering</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold leading-[1.06] tracking-[-0.035em] text-[#102A6B]">
              Built for real operations.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-slate-500">
            Websites, business systems, mobile apps, and network infrastructure
            — mapped with you and documented for your team.
          </p>
        </div>

        <SpotRow
          Icon={Code2}
          eyebrow="Websites · Systems · APIs"
          title="From simple website to full management system"
          text="Tell us how your business works today. We map the process, build the system, migrate your data, and train your staff — so the software fits your work, not the other way around."
          points={[
            "Website development",
            "Web applications",
            "POS & inventory systems",
            "School management systems",
            "E-commerce & databases",
            "API development & integration",
          ]}
          cta={{ label: "Request a Software Project", href: "#quote" }}
          image="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1000&q=70"
          alt="Developer writing code for a business system"
        />

        <SpotRow
          flip
          Icon={Smartphone}
          eyebrow="Android · iOS · Cross-platform"
          title="Mobile apps your customers will actually use"
          text="Business apps, shop and e-commerce apps, school apps and custom tools. We design simple screens, test on real devices, and publish with you."
          points={[
            "Android applications",
            "iOS applications",
            "Cross-platform apps",
            "Business & e-commerce apps",
            "App updates & support",
          ]}
          cta={{ label: "Build Your App", href: "#quote" }}
          image="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=70"
          alt="Person using a mobile business application"
        />

        <SpotRow
          Icon={Wifi}
          eyebrow="LAN · WAN · Wi-Fi · Servers"
          title="Networking & IT infrastructure done properly"
          text="Site survey, clean cabling, configured routers and switches, secure Wi-Fi zones, and a maintenance plan — with a handover report you can keep."
          points={[
            "Network installation & LAN/WAN setup",
            "Wi-Fi installation & coverage",
            "Router & switch configuration",
            "Network troubleshooting",
            "Server setup & consultation",
            "Security basics & maintenance",
          ]}
          cta={{ label: "Request Networking Service", href: "#contact" }}
          image="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=70"
          alt="Network server room with cabling"
        />

        {/* Digital Services / Irembo Banner — CBG Pro rounded 40px editorial surface in CRAT Orange */}
        <Reveal>
          <div
            id="digital"
            className="scroll-mt-24 relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-orange p-8 sm:p-12 lg:p-14 text-white shadow-2xl shadow-[#FF6500]/20"
          >
            <div
              className="pointer-events-none absolute -right-20 -bottom-28 h-80 w-80 rounded-full border-[35px] border-white/15"
              aria-hidden="true"
            />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center gap-8">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-[#FF6500] shrink-0 shadow-xl">
                <FileCheck2 size={24} />
              </span>
              <div className="flex-1">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/90">
                  Digital Services · Irembo Assistance
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.03em] text-white">
                  Help with online government &amp; digital services
                </h3>
                <p className="mt-4 text-sm sm:text-base text-white/90 leading-7 max-w-2xl">
                  We provide{" "}
                  <strong className="text-white font-semibold">
                    assistance with accessing and using digital government
                    services such as Irembo
                  </strong>{" "}
                  — including online applications, document preparation guidance,
                  registrations, and follow-up. We are an independent support
                  service and do not claim official affiliation with Irembo or
                  the government.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#102A6B] hover:bg-[#0b1e4f] text-white font-bold px-7 py-3.5 text-xs tracking-wide transition hover:-translate-y-0.5 shadow-lg"
                  >
                    Get Assistance <ArrowRight size={14} />
                  </a>
                  <button
                    type="button"
                    onClick={onShop}
                    className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/80 hover:bg-white/10 text-white font-bold px-7 py-3.5 text-xs tracking-wide transition"
                  >
                    Visit CRAT Shop for printing <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
