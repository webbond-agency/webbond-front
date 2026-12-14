import { getTranslations } from "next-intl/server";
import {
  Clapperboard,
  Calculator,
  Megaphone,
  MonitorSmartphone,
  PenTool,
  Search,
  Share2,
} from "lucide-react";
import SectionHeading, { Container } from "./section-heading";

const ITEMS = [
  { key: "1", Icon: MonitorSmartphone },
  { key: "2", Icon: Search },
  { key: "3", Icon: PenTool },
  { key: "4", Icon: Megaphone },
  { key: "5", Icon: Share2 },
  { key: "6", Icon: Clapperboard },
  { key: "7", Icon: Calculator },
] as const;

export default async function Services() {
  const t = await getTranslations("Services");

  return (
    <section id="services" className="py-20 md:py-28">
      <Container>
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map(({ key, Icon }, i) => (
            <li
              key={key}
              data-reveal
              style={{ "--reveal-delay": `${(i % 3) * 80}ms` } as React.CSSProperties}
              className={
                "group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface p-7 transition-colors hover:border-brand/40 " +
                (key === "1" ? "sm:col-span-2" : "") +
                (key === "7" ? " lg:col-span-2" : "")
              }
            >
              <div
                className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-brand/0 blur-3xl transition-colors duration-500 group-hover:bg-brand/20"
                aria-hidden
              />
              <span className="inline-flex size-12 items-center justify-center rounded-2xl border border-line bg-white/[0.03] text-brand">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-8 text-2xl font-bold tracking-tight">
                {t(`items.${key}.title`)}
              </h3>
              <p className="mt-3 text-pretty leading-relaxed text-muted">
                {t(`items.${key}.description`)}
              </p>
              <p className="mt-auto pt-8 text-sm font-semibold text-fg">
                {t(`items.${key}.price`)}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
