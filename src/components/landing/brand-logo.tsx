import Image from "next/image";
import { cn } from "@/lib/utils";

/** The WebBond logo (white, for dark backgrounds). */
export default function BrandLogo({ className }: { className?: string }) {
  return (
    <Image
      src="/webbond-logo.png"
      alt="WebBond"
      width={1000}
      height={118}
      priority
      sizes="200px"
      className={cn("h-[22px] w-auto md:h-6", className)}
    />
  );
}
