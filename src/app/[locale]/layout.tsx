import type { Metadata } from "next";
import { Montserrat, Manrope } from "next/font/google";
import "./globals.css";
import { routing } from "@/i18n/routing";
import { COMPANY, SITE_URL } from "@/lib/site";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { FramerMotionProvider } from "@/components/ui/framer-motion-provider";
import Header from "@/components/header/header";
import Footer from "@/components/footer/footer";
import ScrollProvider from "@/utils/scrollProvider";
import CookieBanner from "@/components/cookie-banner";
import DeferredGTM from "@/components/deferred-gtm";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const GTM_ID = "GTM-54GZR7KH";

// Shared by every page. Titles, texts and share texts: pageMetadata in lib/site.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: COMPANY.name, template: "%s | WebBond" },
  applicationName: COMPANY.name,
  referrer: "origin-when-cross-origin",
  authors: [{ name: COMPANY.name, url: SITE_URL }],
  creator: COMPANY.name,
  publisher: COMPANY.name,
  formatDetection: { email: false, address: false, telephone: false },
  icons: { apple: "/apple-icon", icon: "/icon" },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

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
    <html lang={locale} suppressHydrationWarning={true}>
      <head>
        <link rel="preconnect" href="https://cdn.sanity.io" />
        <link rel="dns-prefetch" href="https://cdn.sanity.io" />
        <link rel="preconnect" href="https://prod.spline.design" />
        <link rel="dns-prefetch" href="https://prod.spline.design" />
      </head>
      <body
        className={`${montserrat.variable} ${manrope.variable} antialiased`}
      >
        <ScrollProvider />
        <DeferredGTM gtmId={GTM_ID} />
        <NextIntlClientProvider>
          <FramerMotionProvider>
            <div className="overflow-y-hidden">
              {" "}
              <Header />
              <main className="overflow-x-clip">{children}</main>
              <Footer />
              <CookieBanner />
            </div>
          </FramerMotionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
