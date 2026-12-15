'use client';

import TypeCaseShot from '@/components/cases/case-shot';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { WEBSITE_TYPES_MOCK } from './choose-website-mock';
import { m, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';

const WebsiteSelector = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(WEBSITE_TYPES_MOCK[0].id);
  const t = useTranslations('ChooseWebsite');

  const selectedData =
    WEBSITE_TYPES_MOCK.find((item) => item.id === selectedId) ||
    WEBSITE_TYPES_MOCK[0];

  return (
    <>
      <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
        <DropdownMenuTrigger asChild>
          <button className="w-full px-[18px] h-[53px] rounded-[42px] backdrop-blur-xl bg-white/3 shadow-[inset_3px_-1px_9px_-1px_rgba(255,255,255,0.12)] cursor-pointer flex justify-between items-center text-white outline-none safari-blur-fix">
            <span className="font-manrope font-light text-[14px] uppercase text-white">
              {t(`types.${selectedData.id}.label`)}
            </span>
            {isOpen ? (
              <ChevronUp className="w-[16px] h-[16px]" />
            ) : (
              <ChevronDown className="w-[16px] h-[16px]" />
            )}
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="start"
          className="relative border-none bg-white/3 backdrop-blur-[32px] rounded-[24px] p-[16px] w-(--radix-dropdown-menu-trigger-width) shadow-[inset_3px_-1px_9px_-1px_rgba(255,255,255,0.12)] mt-2 z-250 overflow-hidden safari-blur-fix"
        >
          <div
            className="absolute inset-0 rounded-[24px] pointer-events-none"
            style={{
              padding: '1px',
              background:
                'linear-gradient(to right, rgba(74, 14, 14, 0.6), rgba(74, 14, 14, 0.1))',
              WebkitMask:
                'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
          />
          <div className="relative flex flex-col gap-[8px] z-10">
            {WEBSITE_TYPES_MOCK.map((item) => (
              <DropdownMenuItem
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className="flex items-center justify-between p-0 focus:bg-white/10 cursor-pointer rounded-lg px-2 py-1 transition-colors outline-none"
              >
                <div className="flex items-center gap-[12px]">
                  <div className="w-[16px] flex justify-center">
                    {selectedId === item.id && (
                      <Check className="w-[16px] h-[16px] text-white" />
                    )}
                  </div>
                  <span className="font-manrope font-light text-[14px] uppercase text-white">
                    {t(`types.${item.id}.label`)}
                  </span>
                </div>
              </DropdownMenuItem>
            ))}
          </div>
        </DropdownMenuContent>
      </DropdownMenu>

      <div className="relative mt-[24px] mb-[28px]">
        <AnimatePresence mode="wait">
          <m.div
            key={selectedData.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="bg-white/3 shadow-[inset_3px_-1px_9px_-1px_rgba(255,255,255,0.12)] will-change-[opacity,transform] transform-gpu"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <TypeCaseShot type={selectedData.id} />
            </div>
            <div className="flex items-start gap-[12px] p-[16px]">
              <span className="mt-[8px] h-[2px] w-[20px] shrink-0 bg-[#ff2b1f]" />
              <p className="font-montserrat font-light text-[14px] leading-[150%] text-white/80">
                {t(`types.${selectedData.id}.description`)}
              </p>
            </div>
          </m.div>
        </AnimatePresence>
      </div>
    </>
  );
};

export default WebsiteSelector;
