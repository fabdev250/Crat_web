import React from "react";
import { Facebook, Instagram, Linkedin, MessageCircle, Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { COMPANY, NAV_LINKS } from "../../data/site";

export default function Footer({ onAdmin, onNavigate }) {
  const go = (e, target) => {
    e.preventDefault();
    if (onNavigate) onNavigate(target);
  };
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0b1e4f] text-slate-300">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand block */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src="/CRAT-Logo.webp"
                alt="CRAT logo"
                className="h-12 w-12 rounded-2xl bg-white p-1.5 object-contain"
              />
              <div>
                <p className="font-display font-bold text-white tracking-[-0.01em]">
                  CR.Arcent Technology
                </p>
                <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                  Smart Ideas · Smart Solutions
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              Reliable technology solutions, digital services, software
              development, networking, training, and stationery products
              through CRAT Shop.
            </p>
            <div className="mt-6 flex gap-2.5">
              {[
                { icon: Facebook, label: "Facebook (add link)" },
                { icon: Instagram, label: "Instagram (add link)" },
                { icon: Linkedin, label: "LinkedIn (add link)" },
                { icon: MessageCircle, label: "WhatsApp" },
              ].map((s, i) => {
                const Icon = s.icon;
                return (
                  <a
                    key={i}
                    href={i === 3 ? COMPANY.whatsapp : "#contact"}
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.06] transition-all hover:-translate-y-0.5 hover:border-[#FF6500] hover:bg-[#FF6500] hover:text-white"
                  >
                    <Icon size={17} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <nav className="lg:col-span-2" aria-label="Quick links">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => go(e, l.href)}
                    className="text-slate-400 transition-colors hover:text-[#FF6500]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white">
              Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li><a href="#quote" onClick={(e) => go(e, "#quote")} className="text-slate-400 hover:text-[#FF6500]">Software Development</a></li>
              <li><a href="#quote" onClick={(e) => go(e, "#quote")} className="text-slate-400 hover:text-[#FF6500]">Mobile Apps</a></li>
              <li><a href="#contact" onClick={(e) => go(e, "#contact")} className="text-slate-400 hover:text-[#FF6500]">Networking</a></li>
              <li><a href="#digital" onClick={(e) => go(e, "#digital")} className="text-slate-400 hover:text-[#FF6500]">Digital Services</a></li>
              <li><a href="#training" onClick={(e) => go(e, "#training")} className="text-slate-400 hover:text-[#FF6500]">Training</a></li>
            </ul>
            <h3 className="mt-7 text-[11px] font-bold uppercase tracking-[0.2em] text-white">
              CRAT Shop
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li><a href="#shop" onClick={(e) => go(e, "#shop")} className="text-slate-400 hover:text-[#FF6500]">Stationery</a></li>
              <li><a href="#shop" onClick={(e) => go(e, "#shop")} className="text-slate-400 hover:text-[#FF6500]">School &amp; Office Supplies</a></li>
              <li><a href="#shop" onClick={(e) => go(e, "#shop")} className="text-slate-400 hover:text-[#FF6500]">Printing Materials</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-white">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <Phone size={16} className="mt-0.5 shrink-0 text-[#FF6500]" />
                <a href={COMPANY.phoneHref} className="text-slate-400 hover:text-white">{COMPANY.phone}</a>
              </li>
              <li className="flex gap-3">
                <Mail size={16} className="mt-0.5 shrink-0 text-[#FF6500]" />
                <a href={`mailto:${COMPANY.email}`} className="break-all text-slate-400 hover:text-white">{COMPANY.email}</a>
              </li>
              <li className="flex gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-[#FF6500]" />
                <span className="text-slate-400">{COMPANY.location}</span>
              </li>
            </ul>
            <a
              href="#contact"
              onClick={(e) => go(e, "#contact")}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FF6500] hover:bg-[#d65400] px-6 py-3.5 text-xs font-bold text-white transition hover:-translate-y-0.5"
            >
              Get In Touch <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {year} CR.Arcent Technology. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#home" className="hover:text-white">Privacy Policy</a>
            <a href="#home" className="hover:text-white">Terms &amp; Conditions</a>
            <button type="button" onClick={onAdmin} className="underline underline-offset-2 hover:text-white">
              Admin
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
