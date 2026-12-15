"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { servicesData } from "./services-data";
import PlanetArrow from "../ui/planet-arrow";
import OrderButton from "@/components/order-button";

/** Services: separate cards, 2 per view on larger screens, 1 on phones; planet arrows on the sides. */
export default function ServicesTrack() {
  const t = useTranslations("Services");
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const w = card ? card.offsetWidth + 20 : el.clientWidth;
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir === -1 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * w, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft + el.clientWidth > el.scrollWidth - 8);
  };

  return (
    <div>
    <div className="relative flex items-center gap-[16px]">
      <PlanetArrow dir="prev" onClick={() => step(-1)} className="relative z-20 hidden md:flex" />
      <div ref={track} onScroll={onScroll} className="no-scrollbar flex flex-1 snap-x snap-mandatory gap-[20px] overflow-x-auto py-[6px]">
        {servicesData.map((s, i) => (
          <article
            key={s.id}
            data-card
            className="flex w-full shrink-0 snap-start flex-col justify-between gap-[20px] overflow-hidden bg-white/3 shadow-[inset_3px_-1px_9px_-1px_rgba(255,255,255,0.12)] backdrop-blur-xl safari-blur-fix md:w-[calc(50%-10px)] md:flex-row p-[22px] md:p-[28px]"
          >
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="mb-[10px] font-manrope text-[14px] font-light text-[#ff2b1f]">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mb-[12px] font-manrope text-[24px] md:text-[30px] xl:text-[34px] hyphens-auto [overflow-wrap:anywhere] font-light uppercase leading-[115%] text-white">
                {t(`items.${s.id}.title`)}
              </h3>
              <p className="mb-[16px] font-montserrat text-[13px] md:text-[15px] font-light leading-[150%] text-[#bebebe]">
                {t(`items.${s.id}.description`)}
              </p>
              <p className="mb-[20px] font-montserrat text-[13px] md:text-[14px] uppercase text-white">{t(`items.${s.id}.price`)}</p>
              <div className="mt-auto">
                <OrderButton
                  text={t("button")}
                  height={48}
                  className="text-center w-full md:w-[220px] h-[48px] text-[13px] font-montserrat font-light text-black"
                />
              </div>
            </div>
            <div className="relative hidden w-[28%] shrink-0 overflow-hidden bg-[linear-gradient(168deg,#e63b44_0%,#1b0000_100%)] md:block">
              <span className="absolute bottom-[-18px] right-[8px] font-montserrat text-[120px] xl:text-[150px] font-semibold leading-none text-transparent bg-linear-to-b from-white/35 to-white/0 bg-clip-text">
                {i + 1}
              </span>
            </div>
          </article>
        ))}
      </div>
      <PlanetArrow dir="next" onClick={() => step(1)} className="relative z-20 hidden md:flex" />
    </div>
    <div className="mt-[18px] flex items-center justify-center gap-[20px] md:hidden">
      <PlanetArrow dir="prev" onClick={() => step(-1)} className="relative z-20 !h-[52px] !w-[52px]" />
      <PlanetArrow dir="next" onClick={() => step(1)} className="relative z-20 !h-[52px] !w-[52px]" />
    </div>
    </div>
  );
}
