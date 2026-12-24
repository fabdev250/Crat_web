import React, { useEffect, useState } from "react";
import { Menu, X, ShoppingCart, ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "../../data/site";
import { useShop } from "../../store/useShop";

export default function Header({ page, onNavigate }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const { count, setCartOpen } = useShop();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      const ids = NAV_LINKS.map((l) => l.href.slice(1));
      let current = "home";
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const r = el.getBoundingClientRect();
          if (r.top <= 150) current = id;
        }
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header
        className={`sticky top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm shadow-slate-900/[0.03]"
            : "bg-white/95 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex items-center justify-between h-[76px] lg:h-[88px]">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                setOpen(false);
                onNavigate("#home");
              }}
              className="flex items-center gap-3 group"
              aria-label="CR.Arcent Technology home"
            >
              <img
                src="/CRAT-Logo.webp"
                alt="CRAT logo"
                className="h-11 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <span className="leading-tight">
                <span className="block font-display font-bold text-[#102A6B] text-sm sm:text-base tracking-[-0.02em]">
                  CR.Arcent Technology
                </span>
                <span className="hidden sm:block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mt-0.5">
                  Smart Ideas · Smart Solutions
                </span>
              </span>
            </a>

            <nav className="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Primary">
              {NAV_LINKS.map((l) => {
                const id = l.href.slice(1);
                const isActive = page === "shop" ? l.href === "#shop" : active === id;
                return (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(l.href);
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative py-2 text-[13px] font-semibold transition-colors ${
                      isActive
                        ? "text-[#FF6500]"
                        : "text-slate-600 hover:text-[#102A6B]"
                    }`}
                  >
                    {l.label}
                    {isActive && (
                      <span
                        className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#FF6500]"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="relative inline-flex items-center justify-center w-11 h-11 rounded-full border border-slate-200 bg-white text-[#102A6B] hover:border-[#FF6500] hover:text-[#FF6500] transition-colors"
                aria-label={`Open cart, ${count} items`}
              >
                <ShoppingCart size={18} />
                {count > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-[#FF6500] text-white text-[11px] font-bold flex items-center justify-center shadow">
                    {count}
                  </span>
                )}
              </button>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("#contact");
                }}
                className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#102A6B] hover:bg-[#0b1e4f] px-5 py-3 text-xs font-bold text-white shadow-lg shadow-[#102A6B]/15 transition hover:-translate-y-0.5"
              >
                Get Started <ArrowUpRight size={14} className="text-[#FF6500]" />
              </a>

              <button
                type="button"
                className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-slate-200 bg-white text-[#102A6B] shadow-sm hover:border-[#FF6500] transition-colors"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-label={open ? "Close menu" : "Open menu"}
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            open ? "max-h-[540px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 pb-5">
            <nav
              className="flex flex-col gap-1.5 rounded-3xl bg-white p-5 text-sm font-semibold shadow-2xl border border-slate-200/80"
              aria-label="Mobile"
            >
              {NAV_LINKS.map((l) => {
                const isActive = page === "shop" ? l.href === "#shop" : active === l.href.slice(1);
                return (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setOpen(false);
                      onNavigate(l.href);
                    }}
                    className={`block px-4 py-3 rounded-2xl transition-colors ${
                      isActive
                        ? "bg-orange-50 text-[#FF6500]"
                        : "text-slate-700 hover:bg-slate-50 hover:text-[#102A6B]"
                    }`}
                  >
                    {l.label}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  setOpen(false);
                  onNavigate("#contact");
                }}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#FF6500] hover:bg-[#d65400] text-white font-bold px-5 py-3.5 text-sm transition-colors"
              >
                Get Started <ArrowUpRight size={15} />
              </a>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
