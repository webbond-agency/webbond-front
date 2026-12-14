import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container, Eyebrow } from "./section-heading";

export default async function Hero() {
  const t = await getTranslations("Hero");
  const stats = ["1", "2", "3"] as const;

  return (
    <section id="top" className="relative isolate pt-36 pb-20 md:pt-48 md:pb-28">
      <div className="grid-lines absolute inset-0 -z-10" aria-hidden />
      <div
        className="glow absolute left-1/2 top-[-10%] -z-10 h-[720px] w-[1100px] -translate-x-1/2"
        aria-hidden
      />

      <Container className="relative">
        <div
          className="pointer-events-none absolute right-[-18%] top-[-40px] -z-10 w-[86%] max-w-[620px] opacity-60 sm:right-[-8%] sm:w-[60%] lg:right-0 lg:top-[-20px] lg:w-[46%] lg:opacity-100 animate-[fade-in_1.4s_0.2s_ease-out_both]"
          aria-hidden
        >
          <div className="absolute inset-[12%] rounded-full bg-brand/30 blur-[90px]" />
          <Image
            src="/webbond-planet.webp"
            alt=""
            width={620}
            height={613}
            priority
            sizes="(min-width: 1024px) 560px, 80vw"
            className="relative w-full animate-[float_9s_ease-in-out_infinite]"
          />
        </div>
        <div className="animate-[fade-up_0.9s_ease-out_both]">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
        </div>
        <h1 className="mt-6 max-w-4xl text-balance text-[44px] font-extrabold leading-[0.98] tracking-[-0.035em] sm:text-7xl lg:text-[92px] animate-[fade-up_0.9s_0.1s_ease-out_both]">
          {t("title1")}{" "}
          <span className="bg-gradient-to-b from-[#ff6a5c] to-brand bg-clip-text text-transparent">
            {t("title2")}
          </span>
        </h1>
        <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-muted md:text-xl animate-[fade-up_0.9s_0.2s_ease-out_both]">
          {t("lead")}
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row animate-[fade-up_0.9s_0.3s_ease-out_both]">
          <a
            href="#contact"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 font-semibold text-white shadow-[0_10px_40px_-10px_rgb(255_43_31/0.7)] transition hover:bg-[#ff4a3f]"
          >
            {t("primary")}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center rounded-full border border-line bg-white/[0.03] px-7 py-4 font-semibold transition hover:border-white/25 hover:bg-white/[0.06]"
          >
            {t("secondary")}
          </a>
        </div>

        <dl className="mt-20 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line backdrop-blur sm:grid-cols-3 animate-[fade-up_0.9s_0.4s_ease-out_both]">
          {stats.map((k) => (
            <div key={k} className="bg-ink/90 px-6 py-6 md:px-8">
              <dt className="sr-only">{t(`stats.${k}.label`)}</dt>
              <dd className="text-2xl font-bold tracking-tight md:text-3xl">
                {t(`stats.${k}.value`)}
              </dd>
              <dd className="mt-1 text-sm text-muted">{t(`stats.${k}.label`)}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
