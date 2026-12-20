import React, { useEffect } from "react";
import { ArrowLeft, ShieldCheck, Truck, MessageCircle } from "lucide-react";
import ShopSection from "./ShopSection";
import { COMPANY } from "../../data/site";

/**
 * Dedicated shopping page. The shop catalog no longer appears
 * in the homepage scroll — it lives only here.
 */
export default function ShopPage({ onBackHome }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 pb-16">
      {/* Editorial rounded banner */}
      <div className="relative mt-6 overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-[#102A6B] px-7 py-10 sm:px-12 sm:py-14 text-white shadow-2xl shadow-[#102A6B]/15">
        <div
          className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border-[35px] border-[#FF6500]/15"
          aria-hidden="true"
        />
        <div className="relative z-10">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2 text-xs font-bold text-slate-200 transition hover:bg-white/15 hover:text-white"
          >
            <ArrowLeft size={14} /> Back to Home
          </button>
          <p className="eyebrow text-[#FF6500] mt-6">CRAT Shop · Papeterie</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-[-0.04em] text-white">
            Stationery &amp; printing,{" "}
            <span className="font-editorial italic font-medium text-[#FF6500]">
              delivered.
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-sm sm:text-base leading-7 text-slate-300">
            Order online from our trusted stock of stationery and printing
            supplies — pay on pickup or delivery.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5 text-xs font-semibold">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2.5 text-white">
              <ShieldCheck size={14} className="text-[#FF6500]" /> Genuine stock
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2.5 text-white">
              <Truck size={14} className="text-[#FF6500]" /> Pickup &amp; local delivery
            </span>
            <a
              href={COMPANY.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2.5 text-white transition hover:bg-white/15"
            >
              <MessageCircle size={14} className="text-[#FF6500]" /> Order help on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Full catalog */}
      <ShopSection />
    </div>
  );
}
