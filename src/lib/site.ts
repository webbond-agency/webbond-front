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
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
});
