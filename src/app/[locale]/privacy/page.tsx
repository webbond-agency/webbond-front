import { setRequestLocale } from "next-intl/server";
import LegalPage from "@/components/legal/legal-page";
import { privacy } from "@/lib/legal-content";

type L = keyof typeof privacy;
const pick = (l: string) => privacy[(l in privacy ? l : "da") as L];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const doc = pick(locale);
  return { title: `${doc.title} – Webbond`, description: doc.intro.slice(0, 155) };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <LegalPage doc={pick(locale)} />;
}
