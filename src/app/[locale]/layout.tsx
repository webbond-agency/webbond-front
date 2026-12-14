import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { routing } from "@/i18n/routing";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import SiteHeader from "@/components/landing/site-header";
import SiteFooter from "@/components/landing/site-footer";
import Reveal from "@/components/landing/reveal";
import DeferredGTM from "@/components/deferred-gtm";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const GTM_ID = "GTM-54GZR7KH";
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export const viewport: Viewport = {
  themeColor: "#07070a",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  const path = locale === routing.defaultLocale ? "/" : `/${locale}`;

  return {
    metadataBase: baseUrl ? new URL(baseUrl) : undefined,
    title: t("title"),
    description: t("description"),
    applicationName: "WebBond",
    alternates: {
      canonical: path,
      languages: { da: "/", en: "/en" },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: path,
      siteName: "WebBond",
      type: "website",
      images: [
        {
          url: "/Opengraph-n.webp",
          width: 1200,
          height: 630,
          alt: "WebBond",
        },
      ],
    },
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    },
    icons: {
      apple: "/apple-icon",
      icon: "/icon",
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      className={manrope.variable}
      suppressHydrationWarning
    >
      <head>
        {/* Marks JS as available before first paint so reveal animations never flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body>
        <DeferredGTM gtmId={GTM_ID} />
        <NextIntlClientProvider>
          <Reveal />
          <SiteHeader />
          <main className="overflow-x-clip">{children}</main>
          <SiteFooter />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
