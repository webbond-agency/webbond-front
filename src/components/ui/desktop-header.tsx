"use client";

import LogoWord from "@/components/ui/logo-word";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { navItems } from "@/components/header/navigate-data";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import LocaleSwitcher from "@/components/header/lang-switch";
import dynamic from "next/dynamic";
import Container from "./container";
import Logo from "@/components/header/logo";
import SiteSearch from "@/components/header/site-search";

const FeedbackModal = dynamic(() => import("@/components/feedback-modal"), {
  ssr: false,
});

interface DesktopHeaderProps {
  className?: string;
}

export default function DesktopHeader({ className }: DesktopHeaderProps) {
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const t = useTranslations();

  return (
    <>
      <div
        className={cn(
          "relative h-[60px] w-full border border-white/8 bg-[#0A0704]/55 shadow-[inset_3px_-1px_9px_-1px_rgba(255,255,255,0.10)] backdrop-blur-md safari-blur-fix",
          className,
        )}
      >
        <Container className="flex h-full w-full items-center gap-[20px] lg:px-4 xl:px-5 2xl:px-5">
          <Logo />
          <nav className="ml-[16px] flex items-center gap-[18px] xl:ml-[40px] xl:gap-[32px]">
            {navItems.map((item) => (
              <Link
                key={item.titleKey}
                href={`/${item.href}`}
                className="whitespace-nowrap font-montserrat text-[12px] uppercase leading-[120%] text-white transition-colors duration-300 hover:text-[#ff2b1f] xl:text-[15px]"
              >
                {t.rich(item.titleKey, { logo: () => <LogoWord /> })}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-[14px] xl:gap-[22px]">
            <SiteSearch />
            <LocaleSwitcher triggerClassName="font-montserrat text-[15px] font-medium text-white hover:text-white gap-2 leading-[125%] uppercase" />
            <div className="h-6 w-px bg-white/15" />
            <button
              type="button"
              onClick={() => setIsFeedbackOpen(true)}
              className="group flex cursor-pointer items-center gap-[16px]"
            >
              <span className="whitespace-nowrap font-montserrat text-[12px] uppercase leading-[143%] text-white xl:text-[14px]">
                {t("Navigation.book")}
              </span>
              <span className="flex h-[36px] w-[36px] items-center justify-center bg-[linear-gradient(180deg,#ffffff_0%,#d9dadc_45%,#a7a9ad_100%)] transition-transform duration-300 group-hover:translate-x-[3px]">
                <svg width="14" height="14" viewBox="0 0 21 19" fill="none">
                  <path
                    d="M0.267909 16.9106C-0.0493966 17.1768 -0.0907846 17.6499 0.175467 17.9672C0.441718 18.2845 0.914785 18.3259 1.23209 18.0596L0.75 17.4851L0.267909 16.9106ZM20.7401 1.40374C20.7762 0.991106 20.4709 0.627332 20.0583 0.59123L13.334 0.0029296C12.9213 -0.0331722 12.5576 0.272071 12.5215 0.684708C12.4854 1.09735 12.7906 1.46112 13.2032 1.49722L19.1804 2.02016L18.6575 7.99732C18.6214 8.40996 18.9266 8.77373 19.3393 8.80984C19.7519 8.84594 20.1157 8.54069 20.1518 8.12806L20.7401 1.40374ZM0.75 17.4851L1.23209 18.0596L20.475 1.91291L19.9929 1.33838L19.5108 0.763843L0.267909 16.9106L0.75 17.4851Z"
                    fill="#0B0B0B"
                  />
                </svg>
              </span>
            </button>
          </div>
        </Container>
      </div>
      <FeedbackModal isOpen={isFeedbackOpen} onOpenChange={setIsFeedbackOpen} />
    </>
  );
}
