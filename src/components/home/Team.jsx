import React from "react";
import Reveal from "../common/Reveal";
import founderPhoto from "../../assets/image/Founder-CEO.PNG";
import technicalLeadPhoto from "../../assets/image/DEV1.PNG";
import marketConnectorPhoto from "../../assets/image/Market-connector.PNG";
import supportPhoto from "../../assets/image/ndiho.PNG";

const TEAM = [
  {
    name: "Jean Claude Tuyizere",
    role: "Managing Director",
    text: "Strategy, partnerships, and service quality.",
    photo: founderPhoto,
  },
  {
    name: "IRAFASHA FABRICE ",
    role: "Software Developer",
    text: "Building reliable software & Digital Services Provaider in CRAT",
    photo: technicalLeadPhoto,
  },
  {
    name: "ISHIMWE PRINCE",
    role: "Branded Clothing & Market Connector",
    text: "Connecting local businesses to customers and suppliers.",
    photo: marketConnectorPhoto,
  },
  {
    name: "NDIHOKUBWAYO Olivier",
    role: "Online Service Provider & Graphic Designer",
    text: "Designing graphics, websites, and digital services for local businesses.",
    photo: supportPhoto,
  },
];

export default function Team() {
  return (
    <section id="team" className="py-16 sm:py-20 lg:py-24 scroll-mt-24">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Our people</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold leading-[1.06] tracking-[-0.035em] text-[#102A6B]">
            A team that delivers.
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-6 text-slate-500">
          Approachable engineers, trainers, and mentors working side by side
          with our clients and students.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TEAM.map((m, i) => (
          <Reveal key={m.name} delay={i * 70}>
            <article className="group h-full rounded-[1.75rem] border border-slate-200/90 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6500]/50 hover:shadow-xl hover:shadow-[#102A6B]/[0.07]">
              <div className="relative mx-auto w-24">
                <img
                  src={m.photo}
                  alt={m.name}
                  loading="lazy"
                  className="aspect-square w-24 rounded-2xl object-cover shadow-md"
                />
                <span className="absolute -bottom-2 -right-2 grid h-8 w-8 place-items-center rounded-full bg-[#102A6B] font-mono text-[10px] font-bold text-white shadow-md">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-6 text-center font-display text-lg font-bold tracking-[-0.01em] text-[#102A6B]">
                {m.name}
              </h3>
              <p className="mt-1 text-center text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF6500]">
                {m.role}
              </p>
              <p className="mt-3 text-center text-sm leading-6 text-slate-500">
                {m.text}
              </p>
              <span className="mx-auto mt-5 block h-px w-8 bg-[#FF6500] transition-all duration-300 group-hover:w-14" />
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
