import { getTranslations } from "next-intl/server";
import { Plus } from "lucide-react";
import { Container, Eyebrow } from "./section-heading";

const COUNT = 13;

export default async function Faq() {
  const t = await getTranslations("Faq");
  const items = Array.from({ length: COUNT }, (_, i) => `q${i + 1}`);

  return (
    <section id="faq" className="py-20 md:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div data-reveal className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>{t("eyebrow")}</Eyebrow>
            <h2 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              {t("title")}
            </h2>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {items.map((q) => (
              <details key={q} className="group py-2">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {t(`items.${q}.question`)}
                  <Plus className="size-5 shrink-0 text-brand transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="pb-5 pr-10 leading-relaxed text-muted">
                  {t(`items.${q}.answer`)}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
