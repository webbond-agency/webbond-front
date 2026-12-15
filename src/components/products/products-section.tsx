"use client";

import LogoWord from "@/components/ui/logo-word";
import Image from "next/image";
import { m } from "framer-motion";
import { useTranslations } from "next-intl";
import { useState } from "react";
import dynamic from "next/dynamic";
import Planet from "@/components/ui/planet";

const FeedbackModal = dynamic(() => import("@/components/feedback-modal"), { ssr: false });

type Product = {
  key: "saas" | "momentbo" | "forum";
  image?: string;
  href?: string;
};

const PRODUCTS: Product[] = [
  { key: "saas", image: "/products/saas-v2.jpg" },
  { key: "momentbo", image: "/products/momentbo-v2.jpg", href: "https://momentbo.com/" },
  { key: "forum", image: "/products/forum-v2.jpg", href: "https://www.instagram.com/bondarenko_christina/" },
];

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 21 19" fill="none" aria-hidden>
      <path d="M1 17.5 20 1.3M20 1.3l-6.6-.6M20 1.3l-.6 6.6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function ProductsSection() {
  const t = useTranslations("Products");
  const [open, setOpen] = useState(false);

  return (
    <section className="relative px-[20px] sm:px-[40px] md:px-0 py-[72px] md:py-[100px]">
      <div className="mb-[40px] grid gap-[20px] md:mb-[56px] md:grid-cols-[1fr_auto] md:items-end">
        <h2 className="font-manrope text-[36px] sm:text-[48px] xl:text-[64px] font-light uppercase leading-[110%] text-white">
          {t("title")}
        </h2>
        <p className="max-w-[380px] font-montserrat text-[14px] md:text-[16px] font-light leading-[150%] text-white/65 md:text-right">
          {t.rich("subtitle", { logo: () => <LogoWord /> })}
        </p>
      </div>

      <div className="grid gap-[20px] md:grid-cols-3">
        {PRODUCTS.map((p, i) => {
          const cta = (
            <span className="inline-flex items-center gap-[10px] bg-[linear-gradient(180deg,#ffffff_0%,#d9dadc_45%,#a7a9ad_100%)] px-[18px] py-[12px] font-montserrat text-[13px] uppercase text-black transition-transform group-hover/cta:translate-x-[3px]">
              {t(`${p.key}.cta`)} <ArrowIcon />
            </span>
          );
          return (
            <m.article
              key={p.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="group flex flex-col bg-white/3 shadow-[inset_3px_-1px_9px_-1px_rgba(255,255,255,0.12)] backdrop-blur-xl safari-blur-fix"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[linear-gradient(160deg,#2a0d0b_0%,#0A0704_70%)]">
                {p.image ? (
                  <Image
                    src={p.image}
                    alt={p.key === "saas" ? "WebBond E-commerce System" : p.key === "momentbo" ? "MomentBo" : "Moment Business Forum"}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    quality={80}
                    className="object-cover object-top transition-transform duration-[1.2s] group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_50%_55%,#3a0f0b_0%,#0A0704_70%)]">
                    <Planet className="w-[58%] max-w-[260px]" />
                  </div>
                )}
                <div className="absolute inset-0 bg-linear-to-t from-[#0A0704] via-[#0A0704]/20 to-transparent" />
                <span className="absolute left-[16px] top-[16px] bg-black/55 px-[12px] py-[7px] font-montserrat text-[11px] uppercase tracking-[0.14em] text-white backdrop-blur-md">
                  {t(`${p.key}.label`)}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-[24px] md:p-[28px]">
                <div className="mb-[14px] h-[3px] w-[44px] bg-[linear-gradient(90deg,#ff2b1f,#680c0c)]" />
                <h3 className="mb-[12px] font-manrope text-[26px] xl:text-[32px] font-light uppercase leading-[115%] text-white">
                  {t.rich(`${p.key}.name`, { logo: () => <LogoWord /> })}
                </h3>
                <p className="mb-[24px] font-montserrat text-[14px] md:text-[15px] font-light leading-[155%] text-white/70">
                  {t(`${p.key}.description`)}
                </p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-[14px]">
                  <span className="flex items-center gap-[8px] font-montserrat text-[12px] uppercase tracking-[0.1em] text-white/80">
                    <span className="keep-round h-[8px] w-[8px] bg-[#ff2b1f] shadow-[0_0_10px_#ff2b1f]" />
                    {t(`${p.key}.status`)}
                  </span>
                  {p.href ? (
                    <a href={p.href} target="_blank" rel="noopener noreferrer" className="group/cta">
                      {cta}
                    </a>
                  ) : (
                    <button type="button" onClick={() => setOpen(true)} className="group/cta cursor-pointer">
                      {cta}
                    </button>
                  )}
                </div>
              </div>
            </m.article>
          );
        })}
      </div>
      <FeedbackModal isOpen={open} onOpenChange={setOpen} />
    </section>
  );
}
