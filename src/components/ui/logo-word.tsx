import Image from "next/image";

/** The WEBBOND wordmark from the logo, sized to sit inside a line of heading text. */
export default function LogoWord({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/webbond-logo.png"
      alt="WEBBOND"
      width={1000}
      height={118}
      className={`inline-block h-[0.74em] w-auto align-baseline translate-y-[0.02em] ${className}`}
    />
  );
}
