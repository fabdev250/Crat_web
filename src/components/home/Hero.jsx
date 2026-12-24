import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShieldCheck,
} from "lucide-react";
import StudioImg from "../../assets/image/HB-STUDIO.webp";
import ProImg from "../../assets/image/Crat_pro.webp";
import TrainingImg from "../../assets/image/Test.webp";

const SLIDES = [
  {
    id: 1,
    image: TrainingImg,
    alt: "Students learning through practical CRAT technology training",
    eyebrow: "Training & Internship Applications Open",
    title: "Start Your Tech Journey with CRAT.",
    text: "Want practical IT training or an internship? Apply now to learn by doing, build real-world skills, and get guidance from our team.",
    caption: "Apply for practical training or internship",
    tag: "Training & Internship",
    cta: { label: "Apply for Training or Internship", href: "#training" },
  },
  {
    id: 2,
    image: ProImg,
    alt: "Software and networking project by CRAT",
    eyebrow: "Engineering & Infrastructure",
    title: "Software, Mobile Apps & Networks That Work.",
    text: "Websites, business systems, mobile apps, Wi-Fi and LAN installations — designed, deployed, and supported by one accountable local team.",
    caption: "Professional delivery with training and support",
    tag: "Services",
    cta: { label: "Request a software quote", href: "#quote" },
  },
  {
    id: 3,
    image: TrainingImg,
    alt: "Students in a CRAT practical training session",
    eyebrow: "Skills & Community",
    title: "Learn Technology. Access Services. Shop Supplies.",
    text: "Hands-on IT training and internships, everyday assistance with digital services like Irembo, and stationery supplies at CRAT Shop.",
    caption: "Hands-on training and everyday digital help",
    tag: "Community",
    cta: { label: "View training programs", href: "#training" },
  },
];

const SHOWCASE_FRAMES = [
  {
    image: StudioImg,
    alt: "Inside CR.Arcent Technology workspace in Rubavu",
    headline: "Smart ideas.",
    subline: "Reliable digital solutions.",
  },
  {
    image: ProImg,
    alt: "CRAT engineering and client project showcase",
    headline: "Built to last.",
    subline: "Software, networks & IT support.",
  },
  {
    image: TrainingImg,
    alt: "CRAT hands-on technology training session",
    headline: "Skills that grow.",
    subline: "Practical training & mentorship.",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [frameIndex, setFrameIndex] = useState(0);
  const timer = useRef(null);

  const go = useCallback((dir) => {
    setIndex((p) => (p + dir + SLIDES.length) % SLIDES.length);
  }, []);

  const goFrame = useCallback((dir) => {
    setFrameIndex((p) => (p + dir + SHOWCASE_FRAMES.length) % SHOWCASE_FRAMES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    timer.current = setInterval(() => {
      setIndex((p) => (p + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer.current);
  }, [paused]);

  const slide = SLIDES[index];
  const frame = SHOWCASE_FRAMES[frameIndex];

  return (
    <div id="home" className="scroll-mt-24">
      {/* 1. CBG Pro Signature Top Field-Notes Showcase Card (refined proportions, synced transitions, high contrast) */}
      <section
        aria-roledescription="carousel"
        aria-label="CRAT Field Notes Highlights"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-[#102A6B] text-white shadow-2xl shadow-[#102A6B]/15"
      >
        <div className="grid min-h-[420px] lg:min-h-[460px] lg:grid-cols-[1.2fr_0.8fr]">
          {/* Photography side with fallback tint and seamless fade into navy */}
          <div className="relative min-h-[280px] sm:min-h-[340px] overflow-hidden bg-[#0b1e4f] lg:min-h-0">
            {SLIDES.map((s, i) => (
              <img
                key={s.id}
                src={s.image}
                alt={s.alt}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
                decoding="async"
                aria-hidden={i !== index}
                className={`hero-slide-img absolute inset-0 h-full w-full object-cover ${
                  i === index ? "opacity-100 scale-100" : "opacity-0 scale-105"
                }`}
              />
            ))}
            {/* Seamless directional fade into #102A6B */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102A6B]/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#102A6B]/25 lg:to-[#102A6B]"
              aria-hidden="true"
            />
            {/* High-contrast frosted badge */}
            <div className="absolute bottom-5 left-5 sm:left-8 z-20 inline-flex items-center gap-2 rounded-full bg-[#0b1e4f]/75 border border-white/15 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF6500]" aria-hidden="true" />
              CRAT Field Notes · 0{index + 1}
            </div>
          </div>

          {/* Copy & Controls side */}
          <div className="relative flex flex-col justify-between px-6 py-8 sm:px-10 sm:py-11 lg:-ml-10 lg:pl-6 lg:pr-12">
            <div key={slide.id} className="animate-editorial-fade">
              <p className="eyebrow text-[#FF6500]">{slide.eyebrow}</p>
              <h2 className="mt-4 max-w-lg font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.06] tracking-[-0.04em] text-white">
                {slide.title}
              </h2>
              <p className="mt-4 max-w-md text-sm sm:text-base leading-7 text-slate-200/80">
                {slide.text}
              </p>
              <a
                href={slide.cta.href}
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#FF6500] hover:text-white transition-colors"
              >
                {slide.cta.label} <ArrowRight size={15} />
              </a>
            </div>

            <div className="mt-8 flex items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-2" role="tablist" aria-label="Choose slide">
                {SLIDES.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Show slide ${i + 1}: ${s.tag}`}
                    onClick={() => setIndex(i)}
                    className={`hero-dot h-1.5 rounded-full ${
                      i === index
                        ? "w-10 bg-[#FF6500]"
                        : "w-5 bg-white/25 hover:bg-white/50"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPaused((v) => !v)}
                  aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white/80 transition hover:bg-white/10 hover:text-white"
                >
                  {paused ? <Play size={16} /> : <Pause size={16} />}
                </button>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous slide"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition hover:bg-white/10"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next slide"
                  className="grid h-10 w-10 place-items-center rounded-full bg-[#FF6500] text-white transition hover:bg-[#d65400]"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CBG Pro Asymmetric Editorial Split Hero */}
      <section className="relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 lg:py-24">
        <RevealBlock className="relative z-10 max-w-2xl">
          <div className="mb-7 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[#FF6500]">
            <span className="h-px w-10 bg-[#FF6500]" aria-hidden="true" />
            Rubavu District, Rwanda
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-[70px] xl:text-[82px] font-semibold leading-[0.98] tracking-[-0.045em] text-[#102A6B]">
            Technology for a{" "}
            <span className="font-editorial italic font-medium text-[#FF6500]">
              smarter
            </span>{" "}
            digital future.
          </h1>

          <p className="mt-7 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
            We connect software engineering, dependable networking, practical
            IT training, and everyday digital services to create lasting tools
            for businesses and young people.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-[#FF6500] hover:bg-[#d65400] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#FF6500]/25 transition hover:-translate-y-0.5"
            >
              Start your project
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#102A6B] text-white transition group-hover:translate-x-1">
                <ArrowRight size={14} />
              </span>
            </a>

            <a
              href="#services"
              className="inline-flex items-center gap-2 px-3 py-3 text-sm font-bold text-[#102A6B] transition hover:text-[#FF6500]"
            >
              Explore services <ArrowRight size={16} />
            </a>
          </div>
        </RevealBlock>

        {/* Right framed visual showcase card with non-overlapping floating trust badge */}
        <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
          <div
            className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 rounded-full bg-[#FF6500]/15 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -left-8 -bottom-8 h-44 w-44 rounded-full bg-[#102A6B]/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative aspect-[0.95] overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-[#102A6B] shadow-2xl shadow-[#102A6B]/15">
            {SHOWCASE_FRAMES.map((item, idx) => (
              <img
                key={item.headline}
                src={item.image}
                alt={item.alt}
                loading={idx === 0 ? "eager" : "lazy"}
                decoding="async"
                aria-hidden={idx !== frameIndex}
                className={`hero-slide-img absolute inset-0 h-full w-full object-cover ${
                  idx === frameIndex ? "opacity-100 scale-100" : "opacity-0 scale-105"
                }`}
              />
            ))}

            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1e4f]/85 via-[#0b1e4f]/15 to-[#0b1e4f]/10"
              aria-hidden="true"
            />

            <div className="absolute left-6 top-6 z-20 inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#102A6B] backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF6500]" aria-hidden="true" />
              Innovation in action
            </div>

            {/* Extra bottom clearance (bottom-14) prevents collision with floating white badge */}
            <div className="absolute bottom-14 left-6 right-6 z-20 flex items-end justify-between gap-3 text-white">
              <div key={frame.headline} className="animate-editorial-fade">
                <p className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em]">
                  {frame.headline}
                </p>
                <p className="text-sm text-white/80">{frame.subline}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => goFrame(-1)}
                  aria-label="Previous showcase photo"
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/25"
                >
                  <ChevronLeft size={17} />
                </button>
                <button
                  type="button"
                  onClick={() => goFrame(1)}
                  aria-label="Next showcase photo"
                  className="grid h-10 w-10 place-items-center rounded-full bg-[#FF6500] text-white transition hover:bg-[#d65400]"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          </div>

          {/* Floating trust badge positioned cleanly below the frame caption */}
          <div className="absolute -bottom-6 -left-2 sm:-left-6 z-30 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl shadow-[#102A6B]/10 border border-slate-100">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-orange-50 text-[#FF6500]">
              <ShieldCheck size={19} />
            </span>
            <div>
              <p className="text-sm sm:text-base font-bold text-[#102A6B] leading-tight">
                Trusted local team
              </p>
              <p className="text-[11px] font-medium text-slate-500">
                Install · Train · Support
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function RevealBlock({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}
