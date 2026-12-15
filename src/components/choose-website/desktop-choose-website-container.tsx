"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { useAnimate } from "framer-motion";
import TypeCaseShot from "@/components/cases/case-shot";
import { WEBSITE_TYPES_MOCK } from "./choose-website-mock";

import { useTranslations } from "next-intl";
import OrderButton from "@/components/order-button";

const DesktopChooseWebsiteContainer = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scope, animate] = useAnimate();
  const isAnimatingRef = useRef(false);
  const t = useTranslations("ChooseWebsite");

  const activeContent = WEBSITE_TYPES_MOCK[activeIndex];

  const handleToggle = async (index: number) => {
    if (index === activeIndex || isAnimatingRef.current) return;

    isAnimatingRef.current = true;

    // Animate out content
    await animate(
      ".animate-content",
      { opacity: 0, y: 10 },
      { duration: 0.3, ease: "easeInOut" },
    );

    setActiveIndex(index);

    // Animate in content
    await animate(
      ".animate-content",
      { opacity: 1, y: 0 },
      { duration: 0.3, ease: "easeInOut" },
    );

    isAnimatingRef.current = false;
  };

  return (
    <section ref={scope} className="relative">
      <div className="mb-[40px] lg:mb-[30px] xl:mb-[55px]">
        <h2 className="max-w-[990px] font-manrope font-light text-[42px] lg:text-[48px] xl:text-[64px] leading-[120%] text-white uppercase">
          {t.rich("title", {
            gray: (chunks) => <span className="text-[#818181]">{chunks}</span>,
          })}
        </h2>
        <p className="font-montserrat font-light text-[12px] lg:text-[13px] xl:text-[14px] lg:mt-[-40px] xl:mt-[-70px] leading-[120%] text-white max-w-[343px] ml-auto">
          {t("subtitle")}
        </p>
      </div>

      <ul className="flex gap-[10px] xl:gap-[20px] mb-[40px] lg:mb-[35px] xl:mb-[55px]">
        {WEBSITE_TYPES_MOCK.map((item, index) => {
          const isActive = activeIndex === index;
          return (
            <li
              key={item.id}
              onClick={() => handleToggle(index)}
              className={`font-manrope font-light text-[16px] lg:text-[18px] xl:text-[24px] uppercase leading-[120%] rounded-[56px] flex items-center justify-center w-full h-[60px] lg:h-[64px] xl:h-[83px] backdrop-blur-sm shadow-[inset_3px_-1px_9px_-1px_rgba(255,255,255,0.12)] cursor-pointer transition-all duration-300 ease-in-out active:scale-[0.95] safari-blur-fix ${
                isActive ? "bg-white text-[#0a0705]" : "bg-white/3 text-white"
              }`}
            >
              <span>{t(`types.${item.id}.label`)}</span>
            </li>
          );
        })}
      </ul>

      <div className="mb-[44px] grid gap-[15px] xl:gap-[20px] lg:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col bg-white/3 shadow-[inset_3px_-1px_9px_-1px_rgba(255,255,255,0.12)]">
          <div className="animate-content relative aspect-[16/10] w-full overflow-hidden will-change-opacity will-change-transform transform-gpu">
            <TypeCaseShot type={activeContent.id} />
          </div>
          <div className="animate-content flex flex-1 items-start gap-[16px] p-[20px] xl:p-[28px]">
            <span className="mt-[8px] h-[2px] w-[28px] shrink-0 bg-[#ff2b1f]" />
            <p className="font-montserrat font-light text-[14px] xl:text-[16px] leading-[150%] text-white/80">
              {t(`types.${activeContent.id}.description`)}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-[15px] xl:gap-[20px]">
            <div className="flex-1 w-full py-[20px] px-[18px] xl:py-[28px] xl:px-[24px] bg-white/3 backdrop-blur-sm shadow-[inset_3px_-1px_9px_-1px_rgba(255,255,255,0.12)] safari-blur-fix">
              <div className="animate-content h-full flex flex-col will-change-opacity will-change-transform transform-gpu">
                <h3 className="mb-[18px] xl:mb-[24px] font-manrope font-light text-[22px] lg:text-[24px] xl:text-[30px] text-white uppercase leading-[120%]">
                  {t(`types.${activeContent.id}.firstSection.title`)}
                </h3>
                <ul className="flex flex-col gap-[8px] xl:gap-[10px] mt-auto">
                  {["0", "1", "2"].map((key) => (
                    <li
                      className="relative w-full min-h-[50px] xl:min-h-[56px] py-[10px] xl:py-[14px] pl-[40px] xl:pl-[52px] pr-[20px] bg-white/4 shadow-[inset_1px_-1px_6px_-1px_rgba(255,255,255,0.10)] flex items-center font-montserrat font-light text-[13px] xl:text-[14px] text-white leading-[130%] before:content-[''] before:absolute before:left-[16px] xl:before:left-[22px] before:w-[8px] before:h-[8px] before:bg-[#ff2b1f]"
                      key={`firstSection-${key}`}
                    >
                      {t(`types.${activeContent.id}.firstSection.items.${key}`)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex-1 w-full py-[20px] px-[18px] xl:py-[28px] xl:px-[24px] bg-white/3 backdrop-blur-sm shadow-[inset_3px_-1px_9px_-1px_rgba(255,255,255,0.12)] safari-blur-fix">
              <div className="animate-content h-full flex flex-col will-change-opacity will-change-transform transform-gpu">
                <h3 className="mb-[18px] xl:mb-[24px] font-manrope font-light text-[22px] lg:text-[24px] xl:text-[30px] text-white uppercase leading-[120%]">
                  {t(`types.${activeContent.id}.secondSection.title`)}
                </h3>
                <ul className="flex flex-col gap-[8px] xl:gap-[10px] mt-auto">
                  {["0", "1", "2"].map((key) => (
                    <li
                      className="relative w-full min-h-[50px] xl:min-h-[56px] py-[10px] xl:py-[14px] pl-[40px] xl:pl-[52px] pr-[20px] bg-white/4 shadow-[inset_1px_-1px_6px_-1px_rgba(255,255,255,0.10)] flex items-center font-montserrat font-light text-[13px] xl:text-[14px] text-white leading-[130%] before:content-[''] before:absolute before:left-[16px] xl:before:left-[22px] before:w-[8px] before:h-[8px] before:bg-[#ff2b1f]"
                      key={`secondSection-${key}`}
                    >
                      {t(`types.${activeContent.id}.secondSection.items.${key}`)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex-1 h-px bg-linear-to-r from-[#FFFFFF] to-[#0A0704]"></div>
        <OrderButton
          text={t("buttonOrder")}
          height={52}
          width={267}
          className="block mx-auto text-center w-[267px] lg:w-[220px] h-[52px] lg:h-[48px] text-[14px] font-montserrat font-light text-black"
        />
      </div>

      <Image
        src="/decor-chosse-desktop.webp"
        alt="decor-chosse-desktop"
        width={1150}
        height={1150}
        quality={100}
        sizes="(max-width: 1280px) 800px, 1150px"
        className="absolute bottom-[130px] lg:bottom-[-70px] xl:bottom-[15px] left-[-250px] lg:left-[50px] xl:left-[115px] -z-10 max-w-none lg:w-[1050px] lg:h-[1050px] xl:w-[1150px] xl:h-[1150px] pointer-events-none select-none"
      />
    </section>
  );
};

export default DesktopChooseWebsiteContainer;
