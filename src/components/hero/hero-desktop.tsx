'use client';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Planet from '../ui/planet';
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
      className="relative isolate pt-[40px] pb-[60px]"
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
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,7,4,0.9)_0%,rgba(10,7,4,0.7)_40%,rgba(10,7,4,0.25)_75%,rgba(10,7,4,0.15)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[45%] bg-linear-to-b from-transparent to-[#0A0704]" />
      </div>
      <div className="grid min-h-[calc(100svh-200px)] grid-cols-[1.25fr_1fr] items-center gap-[48px] xl:gap-[80px]">
        <div className="flex flex-col">
          <p className="mb-[20px] flex items-center gap-[14px] font-montserrat text-[13px] xl:text-[15px] uppercase tracking-[0.18em] text-white/85">
            <span className="h-[2px] w-[44px] bg-[linear-gradient(90deg,#ff2b1f,#680c0c)]" />
            {t('subtitle')}
          </p>
          <h1 className="mb-[32px] font-manrope text-[52px] lg:text-[56px] xl:text-[76px] 2xl:text-[88px] font-light uppercase leading-[105%] text-white">
            {t('title')}
          </h1>
          <div className="relative mb-[40px] max-w-[560px] pl-[22px]">
            <span className="absolute inset-y-0 left-0 w-[2px] bg-[linear-gradient(180deg,#ff2b1f,rgba(255,255,255,0.15))]" />
            <p className="font-montserrat font-light text-[17px] xl:text-[20px] leading-[145%] text-white">
              {t.rich('mainDescription', {
                gray: (chunks) => <span className="text-white/60">{chunks}</span>,
              })}
            </p>
          </div>
          <GooeyWhiteButton
            text={t('button')}
            onClick={() => setIsFeedbackOpen(true)}
            className="text-[14px] font-montserrat font-light text-black"
            width={300}
            height={56}
          />
        </div>
        <div className="relative flex flex-col items-center">
          <Planet priority silk className="w-[min(34vw,520px)]" />
          <p className="relative z-10 mt-[8px] max-w-[320px] border-t border-white/15 pt-[16px] text-center font-montserrat font-light text-[15px] xl:text-[17px] leading-[140%] text-white/85">
            {t('description')}
          </p>
        </div>
      </div>
      <FeedbackModal isOpen={isFeedbackOpen} onOpenChange={setIsFeedbackOpen} />
    </section>
  );
};

export default HeroDesktop;
