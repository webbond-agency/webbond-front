import { COMPANY, SITE_URL, localeUrl } from "@/lib/site";

// Company facts for Google, Bing and AI search. Only what is true and public.
export default function CompanySchema({
  locale,
  description,
}: {
  locale: string;
  description: string;
}) {
  const companyId = `${SITE_URL}/#company`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": companyId,
        name: COMPANY.name,
        legalName: COMPANY.legalName,
        url: localeUrl("da"),
        logo: `${SITE_URL}/apple-icon`,
        image: `${SITE_URL}/Opengraph-n.webp`,
        description,
        email: COMPANY.email,
        telephone: COMPANY.phone,
        identifier: {
          "@type": "PropertyValue",
          propertyID: "CVR",
          value: COMPANY.cvr,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Hammerensgade 1, 2. th",
          postalCode: "1267",
          addressLocality: "København K",
          addressCountry: "DK",
        },
        founder: {
          "@type": "Person",
          name: "Christina Bondarenko",
          sameAs: ["https://www.instagram.com/bondarenko_christina/"],
        },
        brand: {
          "@type": "Brand",
          name: "Moment Business Forum",
          url: "https://www.instagram.com/momentbusinessforum/",
        },
        knowsLanguage: ["da", "en", "uk", "ru"],
        sameAs: [
          "https://www.linkedin.com/company/webbond-digital-agency/",
          "https://www.instagram.com/webbond.agency",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: localeUrl(locale),
        name: COMPANY.name,
        inLanguage: locale,
        publisher: { "@id": companyId },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
