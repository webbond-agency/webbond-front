'use client';
import LogoWord from "@/components/ui/logo-word";
import Image from 'next/image';
import FounderPhoto from './founder-photo';
import GooeyWhiteButton from '../ui/gooey-white-button';
import { useTranslations } from 'next-intl';
import { m } from 'framer-motion';
import dynamic from 'next/dynamic';
import { useState } from 'react';

const FeedbackModal = dynamic(() => import('@/components/feedback-modal'), {
  ssr: false,
});

const AboutDesktopContainer = () => {
  const t = useTranslations('About');
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  return (
    <section className="relative pt-[60px] lg:pt-[80px] pb-[100px] md:pb-[140px] xl:pb-[173px]">
      {/* decor elements */}

      <div className="absolute inset-0 pointer-events-none -z-20">
        {/* right decor */}
        <Image
          src="/about-desktop-right-decor.webp"
          alt="about-red-decor-right"
          width={1700}
          height={1700}
          sizes="(max-width: 1700px) 100vw, 1700px"
          quality={80}
          className="absolute top-[-450px] md:right-[-1050px] lg:right-[-800px] origin-top-right h-auto max-w-none pointer-events-none contrast-125 saturate-150"
        />
        {/* left decor */}
        <Image
          src="/about-desktop-left-decor.webp"
          alt="about-red-decor-left"
          width={1500}
          height={1500}
          sizes="(max-width: 1500px) 100vw, 1500px"
          quality={80}
          className="absolute top-[-550px] md:left-[-1190px] lg:left-[-1060px] origin-top-left scale-[1.18] h-auto max-w-none pointer-events-none contrast-125 saturate-150"
        />
        {/* shadow */}
      </div>

      <div className="flex items-start gap-[40px] xl:gap-[72px]">
      <FounderPhoto className="hidden md:block w-[240px] lg:w-[300px] xl:w-[400px] 2xl:w-[440px] shrink-0" />
      <div className="flex-1 max-w-[951px] ml-auto">
        <m.h2
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-[32px] md:mb-[40px] text-[42px] md:text-[52px] xl:text-[64px] font-manrope font-light uppercase text-white leading-[120%] will-change-[opacity,transform] transform-gpu"
        >
          {t.rich('title', { logo: () => <LogoWord /> })}
        </m.h2>
        <div className="relative pl-[20px]">
          <m.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="absolute bottom-0 left-0 w-[2px] h-[88px] origin-bottom"
          >
            <Image
              src="/hero-mobile-description-vetical-lie.png"
              alt="hero-mobile-description-vetical-lie"
              width={2}
              height={88}
              className="w-full h-full"
            />
          </m.div>

          <m.p
            initial={{ opacity: 0, x: 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-monserat text-[16px] xl:text-[18px] text-white leading-[120%] mb-[25px] max-w-[270px] will-change-[opacity,transform] transform-gpu"
          >
            {t.rich('description', {
              gray: (chunks) => (
                <span className="text-[#818181]">{chunks}</span>
              ),
            })}
          </m.p>
        </div>
        <m.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="relative max-w-[407px] font-manrope text-[16px] lg:text-[18px] xl:text-[20px] font-light uppercase text-white leading-[120%] ml-auto mb-[32px] md:mb-[48px] after:content-[''] after:block after:absolute after:top-1/2 after:-translate-y-1/2 after:left-[-28px] md:after:left-[-36px] after:size-[14px] md:after:size-[20px] after:bg-white after:rounded-full after:z-20 will-change-[opacity,transform] transform-gpu"
        >
          {t('resultsTitle')}
        </m.p>
        <m.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.15, delayChildren: 0.8 },
            },
          }}
          className="flex flex-wrap md:flex-nowrap justify-end gap-[12px] xl:gap-[20px] relative z-30 mb-[32px] md:mb-[48px]"
        >
          <li className="relative w-[220px] md:w-auto md:flex-1 md:min-w-0 md:max-w-[304px] h-[160px] md:h-[170px] lg:h-[180px] xl:h-[213px] p-[16px] xl:p-[20px] rounded-[12px] backdrop-blur-sm bg-white/3 shadow-[inset_3px_-1px_9px_-1px_rgba(255,255,255,0.12)] overflow-hidden safari-blur-fix will-change-transform transform-gpu">
            <m.p
              variants={{
                hidden: { opacity: 0, x: -20 },
                show: { opacity: 1, x: 0 },
              }}
              transition={{ duration: 0.8 }}
              className="max-w-[150px] lg:max-w-[199px] font-manrope font-light text-[20px] lg:text-[22px] xl:text-[24px] text-white leading-[120%] uppercase"
            >
              <span className="block mb-[12px] lg:mb-[20px]">
                {t('growthTitle')}
              </span>
              <span className="block text-[12px] xl:text-[14px] leading-[120%]">
                {t('growthDesc')}
              </span>
            </m.p>
            <m.div
              variants={{
                hidden: { opacity: 0, scale: 0.8, y: 20 },
                show: { opacity: 1, scale: 1, y: 0 },
              }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute bottom-[-35px] lg:bottom-[-45px] right-[15px] lg:right-[25px] font-montserrat font-semibold text-[100px] md:text-[120px] lg:text-[145px] leading-[120%] pointer-events-none select-none z-30 bg-linear-to-b from-white/25 to-white/0 bg-clip-text text-transparent"
            >
              1
            </m.div>
          </li>
          <li className="flex items-end relative w-[220px] md:w-auto md:flex-1 md:min-w-0 md:max-w-[304px] h-[160px] md:h-[170px] lg:h-[180px] xl:h-[213px] p-[16px] xl:p-[20px] rounded-[12px] backdrop-blur-sm bg-white/3 shadow-[inset_3px_-1px_9px_-1px_rgba(255,255,255,0.12)] overflow-hidden safari-blur-fix will-change-transform transform-gpu">
            <m.p
              variants={{
                hidden: { opacity: 0, x: -20 },
                show: { opacity: 1, x: 0 },
              }}
              transition={{ duration: 0.8 }}
              className="max-w-[200px] lg:max-w-[264px] font-manrope font-light text-[20px] lg:text-[22px] xl:text-[24px] text-white leading-[120%] uppercase"
            >
              <span className="block mb-[12px] lg:mb-[20px]">
                {t('visibilityTitle')}
              </span>
              <span className="block text-[12px] xl:text-[14px] leading-[120%]">
                {t('visibilityDesc')}
              </span>
            </m.p>
            <m.div
              variants={{
                hidden: { opacity: 0, scale: 0.8, y: -20 },
                show: { opacity: 1, scale: 1, y: 0 },
              }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute top-[-50px] lg:top-[-65px] right-[15px] lg:right-[25px] font-montserrat font-semibold text-[100px] md:text-[120px] lg:text-[145px] leading-[120%] pointer-events-none select-none z-0 bg-linear-to-b from-white/25 to-white/0 bg-clip-text text-transparent"
            >
              2
            </m.div>
          </li>
          <li className="relative w-[220px] md:w-auto md:flex-1 md:min-w-0 md:max-w-[304px] h-[160px] md:h-[170px] lg:h-[180px] xl:h-[213px] p-[16px] xl:p-[20px] rounded-[12px] backdrop-blur-sm bg-white/3 shadow-[inset_3px_-1px_9px_-1px_rgba(255,255,255,0.12)] overflow-hidden safari-blur-fix will-change-transform transform-gpu">
            <m.p
              variants={{
                hidden: { opacity: 0, x: -20 },
                show: { opacity: 1, x: 0 },
              }}
              transition={{ duration: 0.8 }}
              className="max-w-[150px] lg:max-w-[176px] font-manrope font-light text-[20px] lg:text-[22px] xl:text-[24px] text-white leading-[120%] uppercase"
            >
              <span className="block mb-[12px] lg:mb-[20px]">
                {t('efficiencyTitle')}
              </span>
              <span className="block text-[12px] xl:text-[14px] leading-[120%]">
                {t('efficiencyDesc')}
              </span>
            </m.p>
            <m.div
              variants={{
                hidden: { opacity: 0, scale: 0.8, y: 20 },
                show: { opacity: 1, scale: 1, y: 0 },
              }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute bottom-[-35px] lg:bottom-[-50px] right-[10px] lg:right-[15px] font-montserrat font-semibold text-[100px] md:text-[120px] lg:text-[145px] leading-[120%] pointer-events-none select-none z-0 bg-linear-to-b from-white/25 to-white/0 bg-clip-text text-transparent"
            >
              3
            </m.div>
          </li>
        </m.ul>
        <m.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex items-center will-change-opacity transform-gpu"
        >
          <GooeyWhiteButton
            width={236}
            height={52}
            text={t('button')}
            onClick={() => setIsFeedbackOpen(true)}
            className="relative z-30 text-center w-[200px] lg:w-[236px] h-[48px] lg:h-[52px] text-[12px] md:text-[14px] font-montserrat font-light text-black"
          />
          <div className="flex-1 h-px bg-linear-to-r from-[#FFFFFF] to-[#0A0704]"></div>
        </m.div>
      </div>
      </div>
      <FeedbackModal isOpen={isFeedbackOpen} onOpenChange={setIsFeedbackOpen} />
    </section>
  );
};

export default AboutDesktopContainer;
