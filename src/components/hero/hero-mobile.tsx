'use client';
import { useTranslations } from 'next-intl';

import { useRef } from 'react';
import Image from 'next/image';
import Planet from '../ui/planet';
import GooeyWhiteButton from '../ui/gooey-white-button';
import dynamic from 'next/dynamic';
import { useState } from 'react';

const FeedbackModal = dynamic(() => import('@/components/feedback-modal'), {
  ssr: false,
});

const HeroMobile = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const t = useTranslations('Hero');
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  return (
    <section
      ref={containerRef}
      className="px-[20px] sm:px-[40px] pt-[36px] sm:pt-[60px] pb-[72px] relative"
    >
      {/* Full-bleed photo background (Copenhagen at sunset) */}
      <div className="pointer-events-none absolute left-1/2 top-[-80px] bottom-0 z-0 w-screen -translate-x-1/2">
        <Image
          src="/hero-bg-mobile.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={78}
          className="object-cover object-[50%_40%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,7,4,0.75)_0%,rgba(10,7,4,0.55)_40%,rgba(10,7,4,0.8)_75%,#0A0704_100%)]" />
      </div>
      <div className="relative z-10 flex flex-col">
        <p className="mb-[16px] flex items-center gap-[12px] font-montserrat text-[11px] sm:text-[13px] uppercase tracking-[0.16em] text-white/85">
          <span className="h-[2px] w-[32px] bg-[linear-gradient(90deg,#ff2b1f,#680c0c)]" />
          {t('subtitle')}
        </p>
        <h1 className="mb-[24px] font-manrope text-[38px] sm:text-[48px] leading-[108%] text-white uppercase font-light">
          {t('title')}
        </h1>
        <div className="relative mb-[28px] pl-[18px]">
          <span className="absolute inset-y-0 left-0 w-[2px] bg-[linear-gradient(180deg,#ff2b1f,rgba(255,255,255,0.15))]" />
          <p className="font-montserrat font-light text-[15px] sm:text-[17px] leading-[145%] text-white">
            {t.rich('mainDescription', {
              gray: (chunks) => <span className="text-white/60">{chunks}</span>,
            })}
          </p>
        </div>
        <Planet priority className="mx-auto mb-[8px] w-[min(72vw,300px)]" />
        <p className="mx-auto mb-[28px] max-w-[300px] border-t border-white/15 pt-[14px] text-center font-montserrat font-light text-[14px] leading-[140%] text-white/85">
          {t('description')}
        </p>
        <GooeyWhiteButton
          text={t('button')}
          onClick={() => setIsFeedbackOpen(true)}
          className="w-full text-[14px] font-montserrat font-light text-black"
          height={54}
        />
      </div>
      <FeedbackModal isOpen={isFeedbackOpen} onOpenChange={setIsFeedbackOpen} />
    </section>
  );
};

export default HeroMobile;
