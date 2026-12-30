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

// A new file name makes Google and social networks fetch a new picture.
const SHARE_IMAGE = {
  url: `${SITE_URL}/webbond-system-2027.jpg`,
  width: 1200,
  height: 630,
};
export const SHARE_IMAGE_URL = SHARE_IMAGE.url;

/** Title, description, addresses and share card of one page in one language. */
export const pageMetadata = ({
  locale,
  page = "",
  title,
  description,
  imageAlt,
}: {
  locale: string;
  page?: string;
  title: string;
  description: string;
  imageAlt: string;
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
    images: [{ ...SHARE_IMAGE, alt: imageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: SHARE_IMAGE.url, alt: imageAlt }],
  },
});
