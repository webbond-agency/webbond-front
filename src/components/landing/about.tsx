import { getTranslations } from "next-intl/server";
import { Eye, TrendingUp, Zap } from "lucide-react";
import { Container, Eyebrow } from "./section-heading";

const ITEMS = [
  { key: "1", Icon: Eye },
  { key: "2", Icon: TrendingUp },
  { key: "3", Icon: Zap },
] as const;

export default async function About() {
  const t = await getTranslations("About");

  return (
    <section id="about" className="py-20 md:py-28">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div data-reveal>
            <Eyebrow>{t("eyebrow")}</Eyebrow>
            <h2 className="mt-5 text-balance text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              {t("title")}
            </h2>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted">
              {t("lead")}
            </p>
          </div>
          <ul className="space-y-4">
            {ITEMS.map(({ key, Icon }, i) => (
              <li
                key={key}
                data-reveal
                style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
                className="flex gap-5 rounded-3xl border border-line bg-surface p-6"
              >
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                  <Icon className="size-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold">{t(`items.${key}.title`)}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted">
                    {t(`items.${key}.text`)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
