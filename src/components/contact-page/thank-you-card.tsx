"use client";

import SuccessContent from "@/components/success-content";
import { useRouter } from "@/i18n/navigation";

export default function ThankYouCard() {
  const router = useRouter();
  return (
    <div className="relative w-full max-w-[600px] overflow-hidden mt-[6vh] border border-white/10 bg-white/[0.03] p-[24px] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-[24px] xl:p-[40px] safari-blur-fix">
      <SuccessContent onClose={() => router.push("/")} />
    </div>
  );
}
