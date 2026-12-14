'use client';
import ServicesTrack from './services-track';
import { useTranslations } from 'next-intl';
import dynamic from 'next/dynamic';
import { useState } from 'react';

const FeedbackModal = dynamic(() => import('@/components/feedback-modal'), {
  ssr: false,
});

const ServicesContainer = () => {
  const t = useTranslations('Services');
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  return (
    <section className="px-[20px] sm:px-[40px] pt-[24px] pb-[72px]">
      <h2 className="font-light font-manrope text-[40px] sm:text-[48px] leading-[120%] text-white uppercase ">
        {t('title')}
      </h2>
      <p className="mt-[14px] mb-[28px] font-manrope font-light uppercase text-[16px] sm:text-[20px] leading-[130%] text-white/80">
        {t('subtitle')}
      </p>
      <ServicesTrack />
      <FeedbackModal isOpen={isFeedbackOpen} onOpenChange={setIsFeedbackOpen} />
    </section>
  );
};

export default ServicesContainer;
