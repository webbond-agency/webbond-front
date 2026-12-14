import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/landing/hero";
import Services from "@/components/landing/services";
import Websites from "@/components/landing/websites";
import Process from "@/components/landing/process";
import About from "@/components/landing/about";
import Faq from "@/components/landing/faq";
import Contact from "@/components/landing/contact";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <Services />
      <Websites />
      <Process />
      <About />
      <Faq />
      <Contact />
    </>
  );
}
