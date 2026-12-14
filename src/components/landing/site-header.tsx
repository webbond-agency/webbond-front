"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import BrandLogo from "./brand-logo";

const NAV = ["services", "websites", "process", "about", "faq"] as const;

export default function SiteHeader() {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
      <div
        className={cn(
          "mx-auto flex h-16 max-w-[1240px] items-center justify-between rounded-2xl border px-4 transition-colors duration-300 md:px-6",
          scrolled || open
            ? "border-line bg-ink/80 backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <a href="#top" aria-label="WebBond" onClick={() => setOpen(false)}>
          <BrandLogo />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {NAV.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="text-sm font-medium text-muted transition-colors hover:text-fg"
            >
              {t(id)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LangSwitch locale={locale} />
          <a
            href="#contact"
            className="hidden rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ff4a3f] sm:inline-flex"
          >
            {t("cta")}
          </a>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-line lg:hidden"
            aria-expanded={open}
            aria-label={open ? t("close") : t("menu")}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mx-auto mt-2 max-w-[1240px] rounded-2xl border border-line bg-ink/95 p-6 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-2xl font-semibold transition-colors hover:bg-surface"
              >
                {t(id)}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-6 flex w-full justify-center rounded-full bg-brand px-5 py-3.5 font-semibold text-white"
          >
            {t("cta")}
          </a>
        </div>
      )}
    </header>
  );
}

function LangSwitch({ locale }: { locale: string }) {
  return (
    <div className="flex items-center rounded-full border border-line p-1 text-xs font-semibold">
      {(["da", "en"] as const).map((l) => (
        <Link
          key={l}
          href="/"
          locale={l}
          aria-current={l === locale ? "true" : undefined}
          className={cn(
            "rounded-full px-2.5 py-1 uppercase transition-colors",
            l === locale ? "bg-fg text-ink" : "text-muted hover:text-fg",
          )}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}
