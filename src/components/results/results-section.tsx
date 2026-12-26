"use client";

import { m } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import GooeyWhiteLink from "@/components/ui/gooey-white-link";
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

      {/* Open on the black page like the closing block: heading, line, button, the whole planet. */}
      <div className="relative mt-[72px] grid items-center gap-[48px] md:mt-[110px] md:grid-cols-[1fr_auto] md:gap-[40px] xl:gap-[80px]">
        <div>
          <m.h3
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-manrope text-[36px] font-light uppercase leading-[115%] text-white sm:text-[48px] xl:text-[64px]"
          >
            {t.rich("forum.title", { gray: (chunks) => <span className="text-[#999]">{chunks}</span> })}
          </m.h3>
          <div className="mt-[28px] flex md:mt-[40px]">
            <span className="w-[2px] shrink-0 bg-[linear-gradient(0deg,#ffffff_0%,#0a0704_100%)] opacity-32" aria-hidden />
            <p className="max-w-[460px] pl-[20px] font-montserrat text-[15px] font-light leading-[145%] text-white xl:text-[18px]">
              {t("forum.text")}
            </p>
          </div>
          <div className="mt-[32px] md:mt-[44px]">
            <GooeyWhiteLink
              text={t("forum.cta")}
              href={FORUM_URL}
              linkType="external"
              width={256}
              height={52}
              className="font-montserrat text-[14px] font-light text-black"
            />
          </div>
          <p className="mt-[24px] max-w-[460px] font-montserrat text-[12px] font-light leading-[150%] text-white/60">{t("forum.note")}</p>
        </div>
        <Planet className="mx-auto w-[240px] md:mr-[2%] md:w-[300px] xl:w-[420px]" />
      </div>
    </section>
  );
}
