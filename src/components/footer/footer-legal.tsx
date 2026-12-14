"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { openConsentSettings } from "@/lib/consent";

export default function FooterLegal() {
  const t = useTranslations("Cookies");
  const item = "hover:text-white transition-colors";
  return (
    <div className="relative z-20 flex flex-wrap items-center gap-x-[18px] gap-y-[6px] font-montserrat text-[11px] md:text-[13px] font-light uppercase tracking-[0.06em] text-white/85">
      <Link href="/privacy" className={item}>{t("privacy")}</Link>
      <Link href="/cookies" className={item}>{t("policy")}</Link>
      <button type="button" onClick={openConsentSettings} className={`${item} uppercase`}>
        {t("footerSettings")}
      </button>
      <span className="whitespace-nowrap">© {new Date().getFullYear()} Webbond</span>
    </div>
  );
}
