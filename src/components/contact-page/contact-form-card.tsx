"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import FeedbackFormContent from "@/components/feedback-form-content";
import LogoWord from "@/components/ui/logo-word";
import { useRouter } from "@/i18n/navigation";

const GLASS =
  "border border-white/10 bg-white/[0.03] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),inset_0_0_40px_rgba(255,255,255,0.02)] backdrop-blur-[18px]";

type T = ReturnType<typeof useTranslations>;

/** Full contact page: intro + founder on the left, the form on the right (stacked on mobile). */
export default function ContactFormCard() {
  const router = useRouter();
  const t = useTranslations("ContactPage");
  const tc = useTranslations("Contacts");
  const ta = useTranslations("About");
  const email = "info@webbond.dk";

  return (
    <div className="grid w-full grid-cols-1 gap-[28px] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-[40px] xl:gap-[64px]">
      {/* Intro */}
      <div className="flex flex-col">
        <span className="mb-[14px] inline-flex items-center gap-[10px] font-montserrat text-[12px] uppercase tracking-[0.18em] text-white/60">
          <span className="h-[6px] w-[6px] bg-[#ff2b1f]" />
          {t("eyebrow")}
        </span>
        <h1 className="font-manrope text-[34px] font-light uppercase leading-[110%] text-white md:text-[48px] xl:text-[60px]">
          {t("title")}
        </h1>
        <p className="mt-[16px] max-w-[520px] font-montserrat text-[15px] font-light leading-[150%] text-white/80 md:text-[16px]">
          {t("description")}
        </p>

        {/* Founder + steps: below the form on mobile, beside it on desktop */}
        <div className="mt-[28px] hidden flex-col gap-[16px] lg:flex">
          <FounderCard t={t} ta={ta} />
          <Steps t={t} />
          <ContactLine tc={tc} email={email} />
        </div>
      </div>

      {/* Form */}
      <div className={`${GLASS} p-[18px] md:p-[32px] xl:p-[40px]`}>
        <FeedbackFormContent
          variant="page"
          onSuccess={() => router.push("/contact/thank-you")}
        />
      </div>

      <div className="flex flex-col gap-[16px] lg:hidden">
        <FounderCard t={t} ta={ta} />
        <Steps t={t} />
        <ContactLine tc={tc} email={email} />
      </div>
    </div>
  );

}

function FounderCard({
  t,
  ta,
}: {
  t: T;
  ta: T;
}) {
  return (
    <div className={`${GLASS} flex items-stretch gap-[16px] p-[12px]`}>
      <div className="relative aspect-[4/5] w-[112px] shrink-0 overflow-hidden md:w-[136px]">
        <Image
          src="/christina-stage-v3.jpg"
          alt="Christina Bondarenko"
          fill
          sizes="136px"
          quality={90}
          className="object-cover object-[72%_center]"
        />
      </div>
      <div className="flex flex-col justify-center gap-[6px] pr-[8px]">
        <span className="font-manrope text-[18px] font-light text-white md:text-[20px]">
          {ta("founderName")}
        </span>
        <span className="font-montserrat text-[13px] font-light text-white/70">
          {ta.rich("founderRole", { logo: () => <LogoWord /> })}
        </span>
        <span className="mt-[6px] font-montserrat text-[13px] font-light leading-[140%] text-white/85">
          {t("founder")}
        </span>
      </div>
    </div>
  );
}

function Steps({ t }: { t: T }) {
  return (
    <div className={`${GLASS} p-[18px] md:p-[22px]`}>
      <span className="mb-[14px] block font-montserrat text-[12px] uppercase tracking-[0.12em] text-white/60">
        {t("stepsTitle")}
      </span>
      <ol className="flex flex-col gap-[12px]">
        {(["s1", "s2", "s3"] as const).map((k, i) => (
          <li key={k} className="flex items-center gap-[14px]">
            <span className="flex h-[32px] w-[32px] shrink-0 items-center justify-center bg-[linear-gradient(180deg,#FF2B1F_0%,#680C0C_100%)] font-manrope text-[14px] text-white">
              {i + 1}
            </span>
            <span className="font-montserrat text-[14px] font-light leading-[140%] text-white">
              {t(`steps.${k}`)}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ContactLine({
  tc,
  email,
}: {
  tc: T;
  email: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-[22px] gap-y-[8px] font-montserrat text-[14px] font-light text-white/75">
      <a
        href={`mailto:${email}`}
        className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
      >
        {email}
      </a>
      <span>{tc("city")}</span>
      <span>{tc("cvr")}</span>
    </div>
  );
}

