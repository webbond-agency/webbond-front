"use client";

import LogoWord from "@/components/ui/logo-word";
import Image from "next/image";
import { m } from "framer-motion";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

/** Portrait of the founder in a glass frame, with her name and role. */
export default function FounderPhoto({ className }: { className?: string }) {
  const t = useTranslations("About");
  return (
    <m.figure
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={cn(
        "relative overflow-hidden rounded-[12px] bg-white/3 p-[10px] shadow-[inset_3px_-1px_9px_-1px_rgba(255,255,255,0.12)] backdrop-blur-sm safari-blur-fix",
        className,
      )}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[8px]">
        <Image
          src="/founder-christina.webp"
          alt={`${t("founderName")} – WebBond`}
          fill
          sizes="(max-width: 768px) 90vw, 420px"
          quality={85}
          className="object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 h-[40%] bg-linear-to-t from-black/80 to-transparent" />
        <figcaption className="absolute inset-x-0 bottom-0 p-[16px] md:p-[20px]">
          <div className="mb-[8px] h-[3px] w-[44px] bg-[linear-gradient(90deg,#ff2b1f,#680c0c)]" />
          <p className="font-manrope text-[20px] md:text-[24px] font-light uppercase leading-[120%] text-white">
            {t("founderName")}
          </p>
          <p className="font-montserrat text-[12px] md:text-[14px] font-light uppercase tracking-[0.06em] text-white/75">
            {t.rich("founderRole", { logo: () => <LogoWord /> })}
          </p>
        </figcaption>
      </div>
    </m.figure>
  );
}
