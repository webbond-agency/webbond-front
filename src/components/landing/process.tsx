import { getTranslations } from "next-intl/server";
import SectionHeading, { Container } from "./section-heading";

const STEPS = ["1", "2", "3", "4"] as const;

export default async function Process() {
  const t = await getTranslations("Process");

  return (
    <section id="process" className="py-20 md:py-28">
      <Container>
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((k, i) => (
            <li
              key={k}
              data-reveal
              style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
              className="bg-ink p-8"
            >
              <span className="block text-6xl font-extrabold tracking-tight text-transparent [-webkit-text-stroke:1px_rgb(255_43_31/0.7)]">
                0{k}
              </span>
              <h3 className="mt-8 text-xl font-bold">{t(`steps.${k}.title`)}</h3>
              <p className="mt-3 leading-relaxed text-muted">{t(`steps.${k}.text`)}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
