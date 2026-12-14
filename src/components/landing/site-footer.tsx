import { getTranslations } from "next-intl/server";
import { ArrowUp } from "lucide-react";
import BrandLogo from "./brand-logo";
import Wordmark3D from "./wordmark-3d";
import { Container } from "./section-heading";

export default async function SiteFooter() {
  const t = await getTranslations("Footer");
  const nav = await getTranslations("Nav");
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line pt-16">
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <BrandLogo />
            <p className="mt-4 text-sm leading-relaxed text-muted">
              info@webbond.dk · CVR 44894181
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm" aria-label="Footer">
            {(["services", "websites", "process", "about", "faq"] as const).map((id) => (
              <a key={id} href={`#${id}`} className="text-muted transition-colors hover:text-fg">
                {nav(id)}
              </a>
            ))}
          </nav>
          <a
            href="#top"
            className="inline-flex items-center gap-2 self-start rounded-full border border-line px-4 py-2 text-sm text-muted transition hover:border-white/25 hover:text-fg"
          >
            <ArrowUp className="size-4" />
            {t("top")}
          </a>
        </div>
      </Container>

      <Wordmark3D />

      <Container>
        <div className="relative z-10 flex flex-col gap-2 border-t border-line py-6 text-xs text-muted sm:flex-row sm:justify-between">
          <p>© {year} WebBond. {t("rights")}</p>
          <p>København, Danmark</p>
        </div>
      </Container>
    </footer>
  );
}
