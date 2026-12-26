"use client";

import { m } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import Planet from "@/components/ui/planet";
import { FORUM_URL, RESULTS, type ResultRow } from "./results-data";

const glass =
  "bg-white/3 shadow-[inset_3px_-1px_9px_-1px_rgba(255,255,255,0.12)] backdrop-blur-sm safari-blur-fix";

/** 1 170 in every language; decimals with a point in English, a comma elsewhere. */
const fmt = (n: number, locale: string) => {
  const [whole, decimals] = String(n).split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+$)/g, "\u00a0");
  return decimals ? `${grouped}${locale === "en" ? "." : ","}${decimals}` : grouped;
};

function FlowArrow() {
  return (
    <svg viewBox="0 0 40 16" fill="none" aria-hidden className="mt-[15px] h-[14px] w-[32px] shrink-0 text-[#ff2b1f] xl:mt-[22px] xl:h-[16px] xl:w-[40px]">
      <path d="M0 8h38M31 1l7 7-7 7" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function Row({ row }: { row: ResultRow }) {
  const locale = useLocale();
  const t = useTranslations("Results");
  return (
    <div className="border-t border-white/10 pt-[18px]">
      {row.caption && (
        <p className="mb-[12px] font-montserrat text-[13px] font-light text-white/65">{t(`rows.${row.caption}`)}</p>
      )}
      <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-[12px]">
        <div>
          <p className="flex h-[40px] items-end font-manrope text-[32px] font-light leading-none text-white/60 xl:h-[52px] xl:text-[40px]">{fmt(row.from.value, locale)}</p>
          <p className="mt-[8px] font-montserrat text-[12px] leading-[140%] text-white/65">{t(`labels.${row.from.label}`)}</p>
        </div>
        <FlowArrow />
        <div>
          <p className="font-manrope text-[40px] font-light leading-none text-white xl:text-[52px]">{fmt(row.to.value, locale)}</p>
          <p className="mt-[8px] font-montserrat text-[12px] leading-[140%] text-white">{t(`labels.${row.to.label}`)}</p>
        </div>
      </div>
    </div>
  );
}

/** What changed for the clients, then the step to the reader's own figures: the forum. */
export default function ResultsSection() {
  const t = useTranslations("Results");

  return (
    <section className="relative isolate pt-[40px] pb-[40px] md:pt-[80px] md:pb-[60px]">
      <div className="mb-[32px] grid gap-[20px] md:mb-[56px] md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="mb-[14px] flex items-center gap-[12px] font-montserrat text-[12px] uppercase tracking-[0.18em] text-[#ff2b1f] md:text-[14px]">
            <span className="h-[2px] w-[36px] bg-[linear-gradient(90deg,#ff2b1f,#680c0c)]" />
            {t("eyebrow")}
          </p>
          <h2 className="font-manrope text-[36px] font-light uppercase leading-[110%] text-white sm:text-[48px] xl:text-[64px]">
            {t("title")}
          </h2>
        </div>
        <p className="max-w-[380px] font-montserrat text-[14px] font-light leading-[150%] text-white/65 md:text-right md:text-[16px]">
          {t("subtitle")}
        </p>
      </div>

      <div className="grid gap-[12px] md:gap-[16px] lg:grid-cols-3">
        {RESULTS.map((r, i) => (
          <m.article
            key={r.key}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className={`flex flex-col gap-[24px] p-[20px] sm:p-[28px] xl:p-[32px] ${glass}`}
          >
            <div>
              <h3 className="font-manrope text-[24px] font-light text-white xl:text-[28px]">
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#ff2b1f]">
                  {r.name}
                </a>
              </h3>
              <p className="mt-[4px] font-montserrat text-[13px] font-light text-white/65">{t(`items.${r.key}.field`)}</p>
            </div>
            <div className="flex flex-col gap-[20px]">
              {r.rows.map((row, j) => (
                <Row key={j} row={row} />
              ))}
            </div>
            <div className="mt-auto">
              <p className="font-manrope text-[18px] font-light leading-[135%] text-white xl:text-[20px]">
                {t(`items.${r.key}.outcome`)}
              </p>
              <p className="mt-[12px] font-montserrat text-[12px] font-light leading-[145%] text-white/55">
                {t(`items.${r.key}.source`)}
              </p>
            </div>
          </m.article>
        ))}
      </div>

      <div className={`relative mt-[12px] overflow-hidden p-[24px] sm:p-[36px] md:mt-[16px] xl:p-[48px] ${glass}`}>
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_50%,rgba(255,43,31,0.28)_0%,rgba(104,12,12,0.14)_35%,transparent_65%)]" aria-hidden />
        <Planet className="absolute -right-[70px] -top-[70px] -z-10 w-[220px] opacity-50 md:-right-[60px] md:top-1/2 md:w-[380px] md:-translate-y-1/2" />
        <div className="max-w-[760px]">
          <h3 className="max-w-[78%] font-manrope text-[30px] font-light uppercase leading-[112%] text-white sm:max-w-none sm:text-[40px] xl:text-[52px]">
            {t("forum.title")}
          </h3>
          <p className="mt-[18px] max-w-[560px] font-montserrat text-[15px] font-light leading-[155%] text-white/85 md:text-[18px]">
            {t("forum.text")}
          </p>
          <a
            href={FORUM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-[26px] inline-flex min-h-[52px] items-center gap-[14px] bg-[linear-gradient(180deg,#ffffff_0%,#d9dadc_50%,#a7a9ad_100%)] px-[22px] py-[12px] font-montserrat text-[14px] text-black"
          >
            {t("forum.cta")}
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
              <path d="M3 9h12M10 4l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </a>
          <p className="mt-[20px] max-w-[560px] font-montserrat text-[12px] font-light leading-[150%] text-white/60">{t("forum.note")}</p>
        </div>
      </div>
    </section>
  );
}
