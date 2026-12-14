import { getTranslations } from "next-intl/server";
import { Check } from "lucide-react";
import SectionHeading, { Container } from "./section-heading";

const TYPES = ["landingpage", "hjemmeside", "webshop"] as const;
const IDX = ["0", "1", "2"] as const;

export default async function Websites() {
  const t = await getTranslations("Websites");

  return (
    <section id="websites" className="py-20 md:py-28">
      <Container>
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {TYPES.map((type, i) => {
            const featured = type === "hjemmeside";
            return (
              <article
                key={type}
                data-reveal
                style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties}
                className={
                  "relative flex flex-col rounded-3xl border p-8 " +
                  (featured
                    ? "border-brand/50 bg-gradient-to-b from-brand/[0.14] to-surface"
                    : "border-line bg-surface")
                }
              >
                <p className="text-xs font-bold tracking-[0.22em] text-brand">
                  0{i + 1}
                </p>
                <h3 className="mt-4 text-3xl font-extrabold tracking-tight">
                  {t(`types.${type}.label`)}
                </h3>
                <p className="mt-4 text-pretty leading-relaxed text-muted">
                  {t(`types.${type}.description`)}
                </p>

                {(["firstSection", "secondSection"] as const).map((s) => (
                  <div key={s} className="mt-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                      {t(`types.${type}.${s}.title`)}
                    </p>
                    <ul className="mt-4 space-y-3">
                      {IDX.map((n) => (
                        <li key={n} className="flex gap-3 text-[15px] leading-snug">
                          <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                          {t(`types.${type}.${s}.items.${n}`)}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                <a
                  href="#contact"
                  className={
                    "mt-10 inline-flex justify-center rounded-full px-6 py-3.5 text-sm font-semibold transition " +
                    (featured
                      ? "bg-brand text-white hover:bg-[#ff4a3f]"
                      : "border border-line hover:border-white/25 hover:bg-white/[0.05]")
                  }
                >
                  {t("cta")}
                </a>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
