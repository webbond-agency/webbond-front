"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { OPEN_SETTINGS_EVENT, readConsent, saveConsent } from "@/lib/consent";

const silver =
  "bg-[linear-gradient(180deg,#ffffff_0%,#d9dadc_50%,#a7a9ad_100%)] text-black";
const ghost = "border border-white/25 text-white hover:border-white/60";

function Toggle({ on, onClick, disabled }: { on: boolean; onClick?: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      disabled={disabled}
      onClick={onClick}
      className={`relative h-[22px] w-[40px] shrink-0 transition-colors ${on ? "bg-[#ff2b1f]" : "bg-white/15"} ${disabled ? "opacity-60" : ""}`}
    >
      <span className={`absolute top-[3px] h-[16px] w-[16px] bg-white transition-all ${on ? "left-[21px]" : "left-[3px]"}`} />
    </button>
  );
}

export default function CookieBanner() {
  const t = useTranslations("Cookies");
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState(false);
  const [stats, setStats] = useState(false);
  const [mkt, setMkt] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!readConsent()) setOpen(true);
    }, 0);
    const reopen = () => {
      const c = readConsent();
      setStats(!!c?.statistics);
      setMkt(!!c?.marketing);
      setDetails(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, reopen);
    return () => {
      clearTimeout(timer);
      window.removeEventListener(OPEN_SETTINGS_EVENT, reopen);
    };
  }, []);

  if (!open) return null;

  const done = (s: boolean, m: boolean) => {
    setOpen(false);
    saveConsent(s, m);
  };

  const btn = "h-[44px] px-[18px] font-montserrat text-[13px] font-light uppercase tracking-[0.04em] transition-colors";

  return (
    <div
      role="dialog"
      aria-label={t("title")}
      className="fixed inset-x-0 bottom-0 z-[300] p-[12px] md:p-[20px]"
    >
      <div className="mx-auto w-full max-w-[980px] bg-[#0b0b0b]/95 p-[20px] text-white shadow-[inset_3px_-1px_9px_-1px_rgba(255,255,255,0.12),0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-[24px] safari-blur-fix md:p-[28px]">
        <div className="mb-[10px] h-[3px] w-[56px] bg-[linear-gradient(90deg,#ff2b1f,#680c0c)]" />
        <p className="font-manrope text-[18px] md:text-[22px] font-light uppercase leading-[120%]">{t("title")}</p>
        <p className="mt-[10px] font-montserrat text-[13px] md:text-[14px] font-light leading-[150%] text-white/80">
          {t("text")}{" "}
          <Link href="/cookies" className="underline underline-offset-2 hover:text-white">{t("policy")}</Link>
          {" · "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-white">{t("privacy")}</Link>
        </p>

        {details && (
          <div className="mt-[16px] divide-y divide-white/10 border-y border-white/10">
            {[
              { k: "necessary", on: true, disabled: true },
              { k: "statistics", on: stats, click: () => setStats(!stats) },
              { k: "marketing", on: mkt, click: () => setMkt(!mkt) },
            ].map((row) => (
              <div key={row.k} className="flex items-center justify-between gap-4 py-[12px]">
                <div>
                  <p className="font-montserrat text-[14px] text-white">{t(`${row.k}.name`)}</p>
                  <p className="font-montserrat text-[12px] font-light text-white/60">{t(`${row.k}.desc`)}</p>
                </div>
                <Toggle on={row.on} disabled={row.disabled} onClick={row.click} />
              </div>
            ))}
          </div>
        )}

        <div className="mt-[18px] flex flex-col gap-[8px] sm:flex-row sm:flex-wrap sm:justify-end">
          {details ? (
            <button type="button" className={`${btn} ${ghost}`} onClick={() => done(stats, mkt)}>
              {t("save")}
            </button>
          ) : (
            <button type="button" className={`${btn} ${ghost}`} onClick={() => setDetails(true)}>
              {t("settings")}
            </button>
          )}
          <button type="button" className={`${btn} ${ghost}`} onClick={() => done(false, false)}>
            {t("reject")}
          </button>
          <button type="button" className={`${btn} ${silver}`} onClick={() => done(true, true)}>
            {t("accept")}
          </button>
        </div>
      </div>
    </div>
  );
}
