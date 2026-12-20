import React from "react";

export default function SectionHeading({
  eyebrow,
  title,
  text,
  dark = false,
  align = "center",
  action = null,
}) {
  if (align === "split") {
    return (
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end mb-10 md:mb-12">
        <div className="max-w-2xl">
          {eyebrow && (
            <p className={`eyebrow ${dark ? "text-[#FF6500]" : "text-[#FF6500]"}`}>
              {eyebrow}
            </p>
          )}
          <h2
            className={`mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] tracking-[-0.035em] ${
              dark ? "text-white" : "text-[#102A6B]"
            }`}
          >
            {title}
          </h2>
          {text && (
            <p
              className={`mt-4 text-base leading-7 ${
                dark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              {text}
            </p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    );
  }

  const alignCls =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start";

  return (
    <div className={`max-w-2xl flex flex-col ${alignCls} mb-10 md:mb-14`}>
      {eyebrow && (
        <p className="eyebrow text-[#FF6500] mb-3">{eyebrow}</p>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] tracking-[-0.035em] ${
          dark ? "text-white" : "text-[#102A6B]"
        }`}
      >
        {title}
      </h2>
      {text && (
        <p
          className={`mt-4 text-base md:text-lg leading-7 ${
            dark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {text}
        </p>
      )}
    </div>
  );
}
