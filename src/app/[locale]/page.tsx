import dynamic from "next/dynamic";
import HeroContainer from "@/components/hero/hero-container";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Container from "@/components/ui/container";
import CompanySchema from "@/components/company-schema";
import { COMPANY, SITE_URL, languageAlternates, localeUrl } from "@/lib/site";

// Heavy containers/sections loaded dynamically
const ServicesWrapper = dynamic(
  () => import("@/components/services/services-wrapper"),
  { ssr: true },
);
const ChooseWrapper = dynamic(
  () => import("@/components/choose-website/choose-wrapper"),
  { ssr: true },
);
const AboutWrapper = dynamic(() => import("@/components/about/about-wrapper"), {
  ssr: true,
});
const CasesSection = dynamic(() => import("@/components/cases/cases-section"), {
  ssr: true,
});
const ResultsSection = dynamic(() => import("@/components/results/results-section"), {
  ssr: true,
});
const NumbersSection = dynamic(() => import("@/components/numbers/numbers-section"), {
  ssr: true,
});
const ProductsSection = dynamic(() => import("@/components/products/products-section"), {
  ssr: true,
});
const Faq = dynamic(() => import("@/components/questions-and-answers/faq"), {
  ssr: true,
});
const BusinessWrapper = dynamic(
  () => import("@/components/business/business-wrapper"),
  { ssr: true },
);
const ContactsContainer = dynamic(
  () => import("@/components/contacts/contacts-container"),
  { ssr: true },
);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  const title = t("title");
  const description = t("description");
  return {
    title,
    description,
    alternates: {
      canonical: localeUrl(locale),
      languages: languageAlternates(),
    },
    openGraph: {
      title,
      description,
      url: localeUrl(locale),
      locale,
      siteName: COMPANY.name,
      images: [
        {
          url: `${SITE_URL}/Opengraph-n.webp`,
          width: 1200,
          height: 630,
          alt: "WebBond — Digital Agency",
        },
      ],
      type: "website",
    },
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Meta" });

  return (
    <Container className="pt-[60px] sm:pt-[80px] md:pt-[110px] overflow-y-clip">
      <CompanySchema locale={locale} description={t("description")} />
      <div id="hero">
        <HeroContainer />
      </div>
      <div id="services">
        <ServicesWrapper />
      </div>
      <div id="prices">
        <ChooseWrapper />
      </div>
      <div id="cases">
        <CasesSection />
      </div>
      <div id="results">
        <ResultsSection />
      </div>
      <div id="numbers">
        <NumbersSection />
      </div>
      <div id="about">
        <AboutWrapper />
      </div>
      <div id="products">
        <ProductsSection />
      </div>
      <div id="faq">
        <Faq />
      </div>
      <BusinessWrapper />
      <ContactsContainer />
    </Container>
  );
}
