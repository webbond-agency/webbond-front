"use client";

import Image from "next/image";
import LogoWord from "@/components/ui/logo-word";
import { m } from "framer-motion";
import { useTranslations } from "next-intl";

/** Real organic Google sessions over 6 months (from Christina's own client reports). */
const ITEMS = [
  { key: "kondorpc", domain: "kondorpc.com.ua", value: 8155 },
  { key: "zuhvala", domain: "zuhvala.com", value: 3236 },
  { key: "nbyg", domain: "n-byg.dk", value: 2666 },
  { key: "studiophoto", domain: "studiophoto-yuliia.fr", value: 2342 },
  { key: "lilov", domain: "lilovfencing.com", value: 1749 },
] as const;

const MAX = ITEMS[0].value;

export default function NumbersSection() {
  const t = useTranslations("Numbers");
  const fmt = (n: number) => n.toLocaleString("da-DK").replace(/\./g, " ");

  return (
    <section className="relative isolate pt-[40px] pb-[72px] md:py-[100px]">
      <div className="pointer-events-none absolute inset-0 -z-10 hidden md:block" aria-hidden>
        <Image
          src="/about-desktop-right-decor.webp"
          alt=""
          width={1700}
          height={1700}
          sizes="1700px"
          quality={80}
          className="absolute top-[-380px] md:right-[-1100px] lg:right-[-900px] h-auto max-w-none contrast-125 saturate-150"
        />
        <Image
          src="/about-desktop-left-decor.webp"
          alt=""
          width={1500}
          height={1500}
          sizes="1500px"
          quality={80}
          className="absolute top-[-420px] md:left-[-1200px] lg:left-[-1080px] scale-[1.1] h-auto max-w-none contrast-125 saturate-150"
        />
      </div>
      <div className="mb-[40px] grid gap-[20px] md:mb-[56px] md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="mb-[14px] flex items-center gap-[12px] font-montserrat text-[12px] md:text-[14px] uppercase tracking-[0.18em] text-[#ff2b1f]">
            <span className="h-[2px] w-[36px] bg-[linear-gradient(90deg,#ff2b1f,#680c0c)]" />
            {t("eyebrow")}
          </p>
          <h2 className="font-manrope text-[36px] sm:text-[48px] xl:text-[64px] font-light uppercase leading-[110%] text-white">
            {t("title")}
          </h2>
        </div>
        <p className="max-w-[380px] font-montserrat text-[14px] md:text-[16px] font-light leading-[150%] text-white/65 md:text-right">
          {t.rich("subtitle", { logo: () => <LogoWord /> })}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-[10px] md:gap-[16px] lg:grid-cols-5">
        {ITEMS.map((it, i) => (
          <m.div
            key={it.key}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className={`relative flex flex-col justify-between gap-[20px] md:gap-[28px] bg-white/3 shadow-[inset_3px_-1px_9px_-1px_rgba(255,255,255,0.12)] backdrop-blur-sm safari-blur-fix p-[16px] sm:p-[24px] md:p-[28px] xl:p-[32px] ${i === 0 ? "col-span-2 lg:col-span-1" : ""}`}
          >
            <div>
              <p className="font-manrope text-[34px] sm:text-[44px] md:text-[52px] xl:text-[60px] font-light leading-none text-white">
                {fmt(it.value)}
              </p>
              <p className="mt-[8px] font-montserrat text-[12px] uppercase tracking-[0.12em] text-white/50">
                {t("unit")}
              </p>
            </div>
            <div>
              <div className="mb-[16px] h-[3px] w-full bg-white/8">
                <m.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(it.value / MAX) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.2 + i * 0.08, ease: "easeOut" }}
                  className="h-full bg-[linear-gradient(90deg,#ff2b1f,#680c0c)]"
                />
              </div>
              <p className="font-manrope text-[14px] sm:text-[16px] md:text-[18px] font-light text-white [overflow-wrap:break-word]">{it.domain}</p>
              <p className="mt-[4px] font-montserrat text-[13px] font-light text-white/55">{t(`items.${it.key}`)}</p>
            </div>
          </m.div>
        ))}
      </div>
      <p className="mt-[20px] md:mt-[28px] font-montserrat text-[14px] md:text-[16px] font-light leading-[150%] text-white/65">
        {t("zuhvalaNote")}
      </p>
    </section>
  );
}
