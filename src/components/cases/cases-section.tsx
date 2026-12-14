"use client";

import { m } from "framer-motion";
import { useTranslations } from "next-intl";

const CASES = [
  { name: "Zuhvala", url: "https://zuhvala.com/", domain: "zuhvala.com" },
  { name: "Boulevard", url: "https://www.boulevardsalon.dk/", domain: "boulevardsalon.dk" },
  { name: "NB Copenhagen", url: "https://xn--nbygkbenhavn-zjb.dk/", domain: "nbygkøbenhavn.dk" },
  { name: "Dorava", url: "https://www.dorava.sk/", domain: "dorava.sk" },
  { name: "Bezlad", url: "https://bezlad.com/", domain: "bezlad.com" },
  { name: "Studio Photo Yuliia", url: "https://www.studiophoto-yuliia.fr/", domain: "studiophoto-yuliia.fr" },
];

// Live screenshot of the site, rendered by the WordPress mShots service.
const shot = (url: string) =>
  `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=1280&h=800`;

export default function CasesSection() {
  const t = useTranslations("Cases");

  return (
    <section className="py-[60px] md:py-[100px]">
      <div className="mb-[32px] md:mb-[48px] flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <m.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="font-manrope text-[40px] sm:text-[48px] xl:text-[64px] font-light uppercase leading-[120%] text-white"
        >
          {t("title")}
        </m.h2>
        <p className="max-w-[360px] font-montserrat text-[14px] md:text-[16px] font-light leading-[120%] text-white md:text-right">
          {t("subtitle")}
        </p>
      </div>
      <div className="mb-[32px] md:mb-[48px] h-px w-full bg-linear-to-r from-white to-[#0A0704]" />

      <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 xl:grid-cols-3">
        {CASES.map((c, i) => (
          <m.a
            key={c.url}
            href={c.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.1, ease: "easeOut" }}
            className="group relative flex flex-col overflow-hidden rounded-[12px] bg-white/3 p-[12px] shadow-[inset_3px_-1px_9px_-1px_rgba(255,255,255,0.12)] backdrop-blur-[32px] safari-blur-fix"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px] bg-[#141010]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={shot(c.url)}
                alt={`${c.name} – ${t("alt")}`}
                loading="lazy"
                className="h-full w-full object-cover object-top text-transparent transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/60 to-transparent" />
            </div>
            <div className="flex items-center justify-between gap-3 px-[6px] pt-[16px] pb-[4px]">
              <div>
                <p className="font-manrope text-[20px] md:text-[24px] font-light uppercase leading-[120%] text-white">
                  {c.name}
                </p>
                <p className="font-montserrat text-[12px] md:text-[14px] font-light text-[#9a9a9a]">
                  {c.domain}
                </p>
              </div>
              <span className="flex h-[44px] w-[44px] shrink-0 items-center justify-center bg-[linear-gradient(180deg,#ffffff_0%,#d9dadc_50%,#a7a9ad_100%)] text-black transition-transform duration-300 group-hover:-translate-y-[2px]">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <path d="M4 12L12 4M12 4H5.5M12 4V10.5" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </span>
            </div>
          </m.a>
        ))}
      </div>
    </section>
  );
}
