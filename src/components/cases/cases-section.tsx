"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { CASES } from "./cases-data.mjs";
import Planet from "@/components/ui/planet";
import PlanetArrow from "@/components/ui/planet-arrow";

const silver = "bg-[linear-gradient(180deg,#ffffff_0%,#d9dadc_50%,#a7a9ad_100%)] text-black";

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden className={dir === "left" ? "rotate-180" : ""}>
      <path d="M3 9h12M10 4l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** Full-screen slider: one case per screen, swipe or arrows. */
export default function CasesSection() {
  const t = useTranslations("Cases");
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const total = CASES.length;

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = (i + total) % total;
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = track.current;
    if (el) setActive(Math.round(el.scrollLeft / el.clientWidth));
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="relative left-1/2 flex md:min-h-[100svh] w-screen -translate-x-1/2 flex-col justify-center overflow-hidden py-[64px] md:py-[110px]">
      <Planet className="absolute -right-[120px] top-[60px] -z-10 w-[260px] opacity-60 md:w-[380px]" />
      <div className="mb-[24px] flex items-end justify-between gap-4 px-5 md:mb-[36px] md:px-8 xl:px-[56px] 2xl:px-[80px]">
        <div>
          <h2 className="font-manrope text-[40px] sm:text-[48px] xl:text-[64px] font-light uppercase leading-[110%] text-white">
            {t("title")}
          </h2>
          <p className="mt-[8px] max-w-[420px] font-montserrat text-[13px] md:text-[16px] font-light text-white/70">
            {t("subtitle")}
          </p>
        </div>
        <div className="flex items-center gap-[10px]">
          <span className="mr-[8px] hidden font-manrope text-[18px] font-light text-white sm:block">
            {pad(active + 1)} <span className="text-white/40">/ {pad(total)}</span>
          </span>
        </div>
      </div>

      <div className="relative">
      <PlanetArrow dir="prev" onClick={() => go(active - 1)} className="absolute left-[14px] top-1/2 z-20 hidden -translate-y-1/2 md:flex" />
      <PlanetArrow dir="next" onClick={() => go(active + 1)} className="absolute right-[14px] top-1/2 z-20 hidden -translate-y-1/2 md:flex" />
      <div ref={track} onScroll={onScroll} className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto">
        {CASES.map((c, i) => (
          <article key={c.url} className="grid w-full shrink-0 snap-start grid-cols-1 items-center gap-[20px] px-5 md:px-[100px] lg:grid-cols-[1.7fr_1fr] lg:gap-[48px] xl:px-[110px] 2xl:px-[130px]">
            <a href={c.url} target="_blank" rel="noopener noreferrer" className="group block bg-white/3 p-[8px] shadow-[inset_3px_-1px_9px_-1px_rgba(255,255,255,0.12)] md:p-[12px]">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141010]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/cases/${c.slug}.webp?v=7`}
                  srcSet={`/cases/${c.slug}-720.webp?v=7 720w, /cases/${c.slug}.webp?v=7 1440w`}
                  sizes="(max-width: 768px) 100vw, 60vw"
                  decoding="async"
                  alt={`${c.name} – ${t("alt")}`}
                  loading={i < 2 ? "eager" : "lazy"}
                  onError={(e) => {
                    e.currentTarget.style.opacity = "0";
                  }}
                  className="h-full w-full object-cover object-top text-transparent transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </a>
            <div className="flex flex-col gap-[14px] md:gap-[20px]">
              <span className="font-manrope text-[44px] md:text-[96px] font-light leading-none text-transparent bg-linear-to-b from-white/40 to-white/0 bg-clip-text">
                {pad(i + 1)}
              </span>
              <h3 className="font-manrope text-[28px] md:text-[44px] font-light uppercase leading-[110%] text-white">{c.name}</h3>
              <p className="font-montserrat text-[14px] md:text-[16px] font-light text-[#9a9a9a]">{c.domain}</p>
              <div className="h-[3px] w-[64px] bg-[linear-gradient(90deg,#ff2b1f,#680c0c)]" />
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-[6px] inline-flex h-[52px] w-fit items-center gap-[14px] px-[22px] font-montserrat text-[14px] font-light ${silver}`}
              >
                {t("visit")}
                <Arrow dir="right" />
              </a>
            </div>
          </article>
        ))}
      </div>
      </div>

      <div className="mt-[24px] flex items-center justify-center gap-[8px] px-5">
        <PlanetArrow dir="prev" onClick={() => go(active - 1)} className="mr-[10px] !h-[48px] !w-[48px] md:hidden" />
        {CASES.map((c, i) => (
          <button
            key={c.slug}
            type="button"
            aria-label={c.name}
            onClick={() => go(i)}
            className={`h-[3px] transition-all ${i === active ? "w-[28px] bg-[#ff2b1f] md:w-[40px]" : "w-[12px] bg-white/30 md:w-[18px]"}`}
          />
        ))}
        <PlanetArrow dir="next" onClick={() => go(active + 1)} className="ml-[10px] !h-[48px] !w-[48px] md:hidden" />
      </div>
    </section>
  );
}
