import dynamic from "next/dynamic";
import HeroContainer from "@/components/hero/hero-container";
import { setRequestLocale } from "next-intl/server";
import Container from "@/components/ui/container";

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

import { getLocale } from "next-intl/server";

export async function generateMetadata() {
  const locale = await getLocale();
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const canonical = `${baseUrl}/${locale}`;
  return {
    title: "WebBond — Business management systems, automation and traffic from Google & AI",
    description:
      "Business management systems, process automation and customers from Google and AI search without ad spend. Websites and webshops on custom code. Founder: Christina Bondarenko.",
    alternates: {
      canonical,
    },
    openGraph: {
      title: "WebBond — High-Performance Digital Solutions",
      description:
        "Custom web development, SEO, and professional branding for businesses that want to grow. See our cases and start your journey.",
      url: baseUrl,
      images: [
        {
          url: `${baseUrl}/Opengraph-n.webp`,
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

  return (
    <Container className="pt-[60px] sm:pt-[80px] md:pt-[110px] overflow-y-clip">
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
