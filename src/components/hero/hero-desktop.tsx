'use client';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import GooeyWhiteButton from '../ui/gooey-white-button';
import { useRef } from 'react';
import dynamic from 'next/dynamic';
import { useState } from 'react';

const FeedbackModal = dynamic(() => import('@/components/feedback-modal'), {
  ssr: false,
});

const HeroDesktop = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const t = useTranslations('Hero');
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  return (
    <section
      ref={containerRef}
      className="pt-[96px] lg:pt-[45px] xl:pt-[96px] pb-[93px] lg:pb-[40px] xl:pb-[93px] relative isolate"
    >
      {/* Full-bleed photo background (Copenhagen at sunset) */}
      <div className="pointer-events-none absolute left-1/2 top-[-110px] bottom-0 -z-10 w-screen -translate-x-1/2">
        <Image
          src="/hero-bg-desktop.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={80}
          className="object-cover object-[50%_45%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,7,4,0.82)_0%,rgba(10,7,4,0.45)_45%,rgba(10,7,4,0.15)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[45%] bg-linear-to-b from-transparent to-[#0A0704]" />
      </div>
      <div className="flex justify-between relative">
        <div className="flex flex-col">
          <p className="font-light font-manrope text-[16px] leading-[120%] text-white uppercase mb-[12px] lg:mb-[6px] xl:mb-[12px]">
            {t('subtitle')}
          </p>
          <div className="flex">
            <h1 className="max-w-[624px] lg:max-w-[500px] xl:max-w-[624px] min-h-[154px] lg:min-h-[120px] xl:min-h-[154px] font-manrope text-[64px] lg:text-[48px] xl:text-[64px] leading-[120%] text-white uppercase font-light mb-[42px] lg:mb-[20px] xl:mb-[42px]">
              {t('title')}
            </h1>
          </div>
          <GooeyWhiteButton
            text={t('button')}
            onClick={() => setIsFeedbackOpen(true)}
            className="text-center w-full text-[14px] font-montserrat font-light text-black"
            width={313}
            height={52}
          />
        </div>

        <p className="mt-[35px] lg:mt-[15px] xl:mt-[35px] max-w-[235px] text-[14px] leading-[120%] font-light font-montserrat text-right text-white">
          {t('description')}
        </p>
      </div>
      <div className="relative flex">
        <p className="absolute top-[100px] lg:top-[90px] xl:top-[100px] left-[-48px] transform max-w-[112px] -rotate-90 text-[14px] uppercase font-light font-manrope text-[#9a9a9a]">
          {t('digitalAgency')}
        </p>
        <div className="relative pl-[20px] max-w-[290px] md:mr-[20px] lg:mr-0 lg:max-w-[330px] ml-0 lg:ml-[70px] xl:ml-[157px] mt-auto mb-[23px] lg:mb-[15px] xl:mb-[23px]">
          <Image
            src="/hero-mobile-description-vetical-lie.png"
            alt="hero-mobile-description-vetical-lie"
            width={2}
            height={88}
            className="absolute bottom-[-5px] left-0 w-[2px] h-[97px]"
          />
          <p className="font-montserrat font-light text-[18px] leading-[120%] text-white">
            {t.rich('mainDescription', {
              gray: (chunks) => (
                <span className="text-[#818181]">{chunks}</span>
              ),
            })}
          </p>
        </div>
      </div>
      <FeedbackModal isOpen={isFeedbackOpen} onOpenChange={setIsFeedbackOpen} />
    </section>
  );
};

export default HeroDesktop;
