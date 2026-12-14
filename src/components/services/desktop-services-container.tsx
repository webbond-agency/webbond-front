'use client';
import GooeyWhiteButton from '../ui/gooey-white-button';
import ServicesTrack from './services-track';
import { useTranslations } from 'next-intl';

import { m } from 'framer-motion';
import dynamic from 'next/dynamic';
import { useState } from 'react';

const FeedbackModal = dynamic(() => import('@/components/feedback-modal'), {
  ssr: false,
});

const DesktopServicesContainer = () => {
  const t = useTranslations('Services');
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  return (
    <m.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{
        opacity: 1,
        y: 0,
        transitionEnd: { transform: 'none' },
      }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{
        duration: 0.8,
        ease: 'easeOut',
      }}
      className="pt-[100px] pb-[100px] relative"
    >
      <div className="mb-[48px] grid grid-cols-[1fr_auto] items-end gap-[40px]">
        <div>
          <h2 className="mb-[16px] font-light font-manrope text-[40px] lg:text-[52px] xl:text-[64px] leading-[110%] text-white uppercase">
            {t('title')}
          </h2>
          <p className="max-w-[560px] font-manrope font-light text-[16px] lg:text-[18px] xl:text-[20px] leading-[130%] text-white/80 uppercase">
            {t('subtitle')}
          </p>
        </div>
        <div className="flex max-w-[340px] flex-col items-end gap-[20px]">
          <p className="text-right font-montserrat font-light text-[13px] xl:text-[15px] leading-[150%] text-white/65">
            {t('description')}
          </p>
          <GooeyWhiteButton
            text={t('button')}
            onClick={() => setIsFeedbackOpen(true)}
            className="text-[14px] font-montserrat font-light text-black"
            width={236}
            height={52}
          />
        </div>
      </div>
      <ServicesTrack />

      <FeedbackModal isOpen={isFeedbackOpen} onOpenChange={setIsFeedbackOpen} />
    </m.section>
  );
};

export default DesktopServicesContainer;
