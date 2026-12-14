"use client";

import FeedbackFormContent from "@/components/feedback-form-content";
import { useRouter } from "@/i18n/navigation";

export default function ContactFormCard() {
  const router = useRouter();
  return (
    <div className="relative w-full max-w-[779px] overflow-hidden rounded-[12px] bg-[#0b0b0b]/90 px-[20px] py-10 shadow-[inset_3px_-1px_9px_-1px_rgba(255,255,255,0.12)] backdrop-blur-[24px] md:p-[30px] lg:p-[40px] safari-blur-fix">
      <FeedbackFormContent onSuccess={() => router.push("/contact/thank-you")} />
    </div>
  );
}
