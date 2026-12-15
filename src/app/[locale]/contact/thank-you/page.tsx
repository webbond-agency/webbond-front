import { getTranslations, setRequestLocale } from "next-intl/server";
import ContactShell from "@/components/contact-page/contact-shell";
import ThankYouCard from "@/components/contact-page/thank-you-card";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "SuccessModal" });
  return { title: t("title"), robots: { index: false } };
}

export default async function ThankYouPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <ContactShell>
      <ThankYouCard />
    </ContactShell>
  );
}
