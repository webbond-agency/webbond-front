import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

// The address visitors end up on: webbond.dk redirects to www.
export const SITE_URL = "https://www.webbond.dk";

export const COMPANY = {
  name: "WebBond",
  legalName: "Webbond Digital Agency",
  cvr: "44894181",
  email: "info@webbond.dk",
  phone: "+4555212353",
  phoneLabel: "+45 55 21 23 53",
};

// Shown when a link to the site is shared. A new picture needs a new file name:
// Google and social networks keep the old one by its address.
const SHARE_IMAGE_ALT: Record<string, string> = {
  da: "N-byg, tømrerfirma på Bornholm: 75 % flere besøg fra Google-søgning",
  en: "N-byg, carpentry firm on Bornholm: 75% more visits from Google Search",
  uk: "N-byg, теслярська фірма, Борнхольм: на 75% більше відвідувань із пошуку Google",
  ru: "N-byg, плотницкая фирма, Борнхольм: на 75% больше посещений из поиска Google",
};

const shareImage = (locale: string) => ({
  url: `${SITE_URL}/webbond-n-byg-bornholm.jpg`,
  width: 1200,
  height: 630,
  alt: SHARE_IMAGE_ALT[locale] ?? SHARE_IMAGE_ALT[routing.defaultLocale],
});

// Danish is served without a prefix: /da redirects to /.
export const localeUrl = (locale: string, page = "") => {
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  const path = `${prefix}${page ? `/${page}` : ""}`;
  return `${SITE_URL}${path || "/"}`;
};

export const languageAlternates = (page = "") => ({
  ...Object.fromEntries(
    routing.locales.map((locale) => [locale, localeUrl(locale, page)]),
  ),
  "x-default": localeUrl(routing.defaultLocale, page),
});

/** Title, description, addresses and share text of one page in one language. */
export const pageMetadata = ({
  locale,
  page = "",
  title,
  description,
}: {
  locale: string;
  page?: string;
  title: string;
  description: string;
}): Metadata => ({
  title: { absolute: title },
  description,
  alternates: {
    canonical: localeUrl(locale, page),
    languages: languageAlternates(page),
  },
  openGraph: {
    title,
    description,
    url: localeUrl(locale, page),
    locale,
    siteName: COMPANY.name,
    type: "website",
    images: [shareImage(locale)],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [shareImage(locale)],
  },
});
