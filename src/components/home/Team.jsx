import React from "react";
import Reveal from "../common/Reveal";
import founderPhoto from "../../assets/image/Founder-CEO.webp";
import technicalLeadPhoto from "../../assets/image/DEV1.webp";
import marketConnectorPhoto from "../../assets/image/Market-connector.webp";
import supportPhoto from "../../assets/image/ndiho.webp";
import cbgLogo from "../../assets/parten/cbg-logo.png";
import gacubaLogo from "../../assets/parten/GS Gacuba II A LOGO.png";
import kamuhozaLogo from "../../assets/parten/GS KAMUHOZA LOGO.png";
import triniteLogo from "../../assets/parten/GS_TRINITE-removebg-preview.png";
import ruheheLogo from "../../assets/parten/gs-ruhehe-logo.jpeg";
import hbLabLogo from "../../assets/parten/hb lab.jfif";
import ictChamberLogo from "../../assets/parten/ict chamber.png";
import iloLogo from "../../assets/parten/ilo.png";
import luxaidLogo from "../../assets/parten/luxaid.png";
import ramburaLogo from "../../assets/parten/rambura logo.PNG";

const PARTNERS = [
  { name: "CBG Digital Agri Innovation Hub", logo: cbgLogo },
  { name: "GS Gacuba II A", logo: gacubaLogo },
  { name: "Groupe Scolaire Kamuhoza", logo: kamuhozaLogo },
  { name: "GS Trinité", logo: triniteLogo },
  { name: "G.S. Ruhehe", logo: ruheheLogo },
  { name: "HB Lab", logo: hbLabLogo },
  { name: "ICT Chamber", logo: ictChamberLogo },
  { name: "International Labour Organization", logo: iloLogo },
  { name: "Luxembourg Aid & Development", logo: luxaidLogo },
  { name: "Groupe Scolaire Rambura Filles", logo: ramburaLogo },
];

function PartnerLogoGroup({ duplicate = false }) {
  return (
    <ul
      className="flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5"
      aria-hidden={duplicate || undefined}
    >
      {PARTNERS.map((partner) => (
        <li
          key={partner.name}
          className="flex h-28 w-48 shrink-0 items-center justify-center rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#FF6500]/40 hover:shadow-lg sm:h-32 sm:w-56"
        >
          <img
            src={partner.logo}
            alt={duplicate ? "" : partner.name}
            loading="lazy"
            decoding="async"
            className="max-h-20 max-w-full object-contain sm:max-h-24"
          />
        </li>
      ))}
    </ul>
  );
}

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
                  decoding="async"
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

      <section
        className="mt-14 overflow-hidden rounded-[2rem] border border-slate-200/80 bg-slate-50/80 px-5 py-7 sm:px-8 sm:py-9"
        aria-label="Our partners"
      >
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Together, we go further</p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-[#102A6B] sm:text-3xl">
              Our partners
            </h3>
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-500">
            Working alongside organizations and schools to support innovation,
            learning, and opportunity.
          </p>
        </div>

        <div className="partner-marquee mt-7" aria-label="Partner logos">
          <div className="partner-marquee-track flex w-max">
            <PartnerLogoGroup />
            <PartnerLogoGroup duplicate />
          </div>
        </div>
      </section>
    </section>
  );
}
