"use client";

import { useState, useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, CheckCircle2, Mail, MapPin, Building2 } from "lucide-react";
import { submitLead } from "@/app/actions/lead-action";
import { Container, Eyebrow } from "./section-heading";

const SERVICES = ["website", "seo", "logo", "ads", "other"] as const;
type Service = (typeof SERVICES)[number];

const field =
  "w-full rounded-2xl border border-line bg-white/[0.03] px-5 py-4 text-fg placeholder:text-muted/70 outline-none transition focus:border-brand/60 focus:bg-white/[0.05]";

export default function Contact() {
  const t = useTranslations("Contact");
  const locale = useLocale() as "da" | "en";
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<"idle" | "ok" | "invalid" | "failed">("idle");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const form = e.currentTarget;
    startTransition(async () => {
      const res = await submitLead({
        name: String(fd.get("name") ?? ""),
        email: String(fd.get("email") ?? ""),
        phone: String(fd.get("phone") ?? ""),
        service: String(fd.get("service") ?? "website") as Service,
        message: String(fd.get("message") ?? ""),
        website: String(fd.get("website") ?? ""),
        locale,
      });
      if (res.ok) {
        setStatus("ok");
        form.reset();
      } else {
        setStatus(res.error);
      }
    });
  }

  return (
    <section id="contact" className="relative isolate py-20 md:py-28">
      <div
        className="glow absolute bottom-0 left-1/2 -z-10 h-[600px] w-[1000px] -translate-x-1/2"
        aria-hidden
      />
      <Container>
        <div className="grid gap-12 rounded-[32px] border border-line bg-surface/80 p-6 backdrop-blur md:p-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:p-16">
          <div data-reveal>
            <Eyebrow>{t("eyebrow")}</Eyebrow>
            <h2 className="mt-5 text-balance text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl">
              {t("title")}
            </h2>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted">{t("lead")}</p>

            <ul className="mt-10 space-y-4 text-[15px]">
              <li className="flex items-center gap-3">
                <Mail className="size-4 text-brand" />
                <span className="text-muted">{t("emailLabel")}:</span>
                <a href="mailto:info@webbond.dk" className="font-semibold hover:text-brand">
                  info@webbond.dk
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="size-4 text-brand" />
                <span className="text-muted">{t("cityLabel")}:</span>
                <span className="font-semibold">{t("city")}</span>
              </li>
              <li className="flex items-center gap-3">
                <Building2 className="size-4 text-brand" />
                <span className="text-muted">{t("cvrLabel")}:</span>
                <span className="font-semibold">44894181</span>
              </li>
            </ul>
          </div>

          {status === "ok" ? (
            <div className="flex flex-col items-start justify-center gap-4 rounded-3xl border border-line bg-ink/60 p-10" role="status">
              <CheckCircle2 className="size-10 text-brand" />
              <p className="text-xl font-semibold leading-snug">{t("success")}</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-4" noValidate={false}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="sr-only" htmlFor="c-name">{t("name")}</label>
                <input id="c-name" name="name" required minLength={2} maxLength={100} autoComplete="name" placeholder={t("name")} className={field} />
                <label className="sr-only" htmlFor="c-email">{t("email")}</label>
                <input id="c-email" name="email" type="email" required maxLength={200} autoComplete="email" placeholder={t("email")} className={field} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="sr-only" htmlFor="c-phone">{t("phone")}</label>
                <input id="c-phone" name="phone" type="tel" maxLength={40} autoComplete="tel" placeholder={t("phone")} className={field} />
                <label className="sr-only" htmlFor="c-service">{t("service")}</label>
                <select id="c-service" name="service" defaultValue="website" className={field + " appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23a3a3ad%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:14px] bg-[right_1.25rem_center] bg-no-repeat"}>
                  {SERVICES.map((s) => (
                    <option key={s} value={s} className="bg-surface">
                      {t(`services.${s}`)}
                    </option>
                  ))}
                </select>
              </div>
              <label className="sr-only" htmlFor="c-message">{t("message")}</label>
              <textarea id="c-message" name="message" rows={5} maxLength={3000} placeholder={t("message")} className={field + " resize-none"} />
              {/* Honeypot field, hidden from people */}
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

              {(status === "invalid" || status === "failed") && (
                <p className="text-sm text-[#ff7a70]" role="alert">
                  {status === "invalid" ? t("invalid") : t("error")}
                </p>
              )}

              <button
                type="submit"
                disabled={pending}
                className="group mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 font-semibold text-white shadow-[0_10px_40px_-10px_rgb(255_43_31/0.7)] transition hover:bg-[#ff4a3f] disabled:opacity-60"
              >
                {pending ? t("sending") : t("submit")}
                {!pending && <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />}
              </button>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
