import Image from "next/image";

/** Full-page frame for the contact pages, with the red silk decor of the site. */
export default function ContactShell({ children }: { children: React.ReactNode }) {
  return (
    <section className="relative isolate flex min-h-[100svh] items-start justify-center overflow-hidden px-5 pt-[96px] pb-[56px] md:px-8 md:pt-[130px] md:pb-[90px] xl:px-[56px] 2xl:px-[80px]">
      <Image
        src="/about-desktop-left-decor.webp"
        alt=""
        width={700}
        height={700}
        sizes="620px"
        className="pointer-events-none absolute -left-[180px] top-[60px] -z-10 hidden w-[620px] opacity-70 md:block lg:-left-[120px]"
      />
      <Image
        src="/about-desktop-right-decor.webp"
        alt=""
        width={700}
        height={700}
        sizes="620px"
        className="pointer-events-none absolute -right-[200px] bottom-[-40px] -z-10 hidden w-[620px] opacity-70 md:block lg:-right-[120px]"
      />
      {children}
    </section>
  );
}
