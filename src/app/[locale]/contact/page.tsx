import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/site";
import ContactShell from "@/components/contact-page/contact-shell";
import ContactFormCard from "@/components/contact-page/contact-form-card";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ContactPage" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });
  return pageMetadata({
    locale,
    page: "contact",
    title: `${t("eyebrow")} | WebBond`,
    description: t("description"),
    imageAlt: tMeta("imageAlt"),
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <ContactShell>
      <ContactFormCard />
    </ContactShell>
  );
}
