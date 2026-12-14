"use client";

import SuccessContent from "@/components/success-content";
import { useRouter } from "@/i18n/navigation";

export default function ThankYouCard() {
  const router = useRouter();
  return (
    <div className="relative w-full max-w-[600px] overflow-hidden rounded-[12px] bg-[#0b0b0b]/90 p-[30px] shadow-[inset_3px_-1px_9px_-1px_rgba(255,255,255,0.12)] backdrop-blur-[24px] xl:p-[40px] safari-blur-fix">
      <SuccessContent onClose={() => router.push("/")} />
    </div>
  );
}
