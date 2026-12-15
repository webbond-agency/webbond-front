"use client";

import Image from "next/image";
import Planet from "@/components/ui/planet";
import dynamic from "next/dynamic";
import { useState } from "react";
import { m } from "framer-motion";

import GooeyWhiteButton from "@/components/ui/gooey-white-button";
import Container from "@/components/ui/container";
import { cn } from "@/lib/utils";

const FeedbackModal = dynamic(() => import("@/components/feedback-modal"), {
  ssr: false,
});

type CtaDesktopProps = {
  title: React.ReactNode;
  description: string;
  buttonText: string;
  className?: string;
  onButtonClick?: () => void;
};

const CtaDesktop = ({
  title,
  description,
  buttonText,
  className,
  onButtonClick,
}: CtaDesktopProps) => {
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  const handleClick = onButtonClick ?? (() => setIsFeedbackOpen(true));

  return (
    <section className={cn("relative pb-[120px] pt-[20px]", className)}>
      <Container className="relative">
        <m.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, delay: 0.5 }}
          className="will-change-opacity"
        >
          <Image
            src="/busines-desktop-decor.webp"
            alt="business-desktop-decor"
            width={1600}
            height={1600}
            sizes="(max-width: 1600px) 100vw, 1600px"
            quality={100}
            className="absolute top-[-500px] right-[-900px] 2xl:right-[-1000px] max-w-none pointer-events-none -z-10 contrast-110 saturate-170"
          />
        </m.div>
        <Planet className="absolute right-[2%] top-[-60px] -z-10 w-[220px] xl:w-[300px] opacity-80" />
        <div className="grid grid-cols-[minmax(260px,380px)_1fr] items-center gap-[56px] xl:gap-[96px]">
          <m.figure
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative bg-white/3 p-[10px] shadow-[inset_3px_-1px_9px_-1px_rgba(255,255,255,0.12)] backdrop-blur-sm safari-blur-fix"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image src="/cta-forum-christina.jpg" alt="Christina Bondarenko taler på Moment Business Forum" fill sizes="380px" quality={85} className="object-cover" />
              <div className="absolute inset-x-0 bottom-0 h-[35%] bg-linear-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-[16px] left-[16px] h-[3px] w-[44px] bg-[linear-gradient(90deg,#ff2b1f,#680c0c)]" />
            </div>
          </m.figure>
        <div className="flex flex-col">
          <m.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-manrope text-[48px] xl:text-[64px] font-light uppercase text-white text-left leading-[115%] mb-[48px] will-change-transform transform-gpu"
          >
            {title}
          </m.h2>
          <m.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap items-center justify-between gap-[32px] will-change-opacity"
          >
            <div className="relative flex">
              <m.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="w-[2px] h-auto bg-[linear-gradient(0deg,_#ffffff_0%,_#0a0704_100%)] opacity-32 rounded-full"
              />

              <m.p
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="pl-[20px] max-w-[350px] font-montserrat font-light text-[14px] xl:text-[20px] text-white leading-[120%] will-change-transform transform-gpu"
              >
                {description}
              </m.p>
            </div>
            <GooeyWhiteButton
              text={buttonText}
              onClick={handleClick}
              className="text-[14px] text-center font-montserrat font-light text-black"
              width={256}
              height={52}
            />
          </m.div>
        </div>
        </div>
        {!onButtonClick && (
          <FeedbackModal
            isOpen={isFeedbackOpen}
            onOpenChange={setIsFeedbackOpen}
          />
        )}
      </Container>
    </section>
  );
};

export default CtaDesktop;
