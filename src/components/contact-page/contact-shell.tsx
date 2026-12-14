import Image from "next/image";

/** Full-page frame for the contact pages, with the red silk decor of the site. */
export default function ContactShell({ children }: { children: React.ReactNode }) {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden px-[20px] pt-[110px] pb-[60px] md:pt-[150px] md:pb-[100px]">
      <Image
        src="/about-desktop-left-decor.webp"
        alt=""
        width={700}
        height={700}
        priority
        className="pointer-events-none absolute -left-[180px] top-[60px] -z-10 w-[420px] opacity-90 md:w-[620px] lg:-left-[120px]"
      />
      <Image
        src="/about-desktop-right-decor.webp"
        alt=""
        width={700}
        height={700}
        priority
        className="pointer-events-none absolute -right-[200px] bottom-[-40px] -z-10 w-[420px] opacity-90 md:w-[620px] lg:-right-[120px]"
      />
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(60%_50%_at_50%_45%,rgba(104,12,12,0.45)_0%,rgba(10,7,4,0)_70%)]" />
      {children}
    </section>
  );
}
