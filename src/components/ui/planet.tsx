import Image from "next/image";
import { cn } from "@/lib/utils";

/** The red Webbond planet, slowly turning, with a soft red glow. */
export default function Planet({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <div className={cn("pointer-events-none relative aspect-square select-none", className)} aria-hidden>
      <div className="keep-round absolute inset-[8%] bg-[radial-gradient(closest-side,rgba(255,43,31,0.35),transparent)] blur-2xl" />
      <Image
        src="/webbond-planet.webp"
        alt=""
        fill
        priority={priority}
        sizes="(max-width: 768px) 60vw, 520px"
        className="planet-spin object-contain drop-shadow-[0_0_40px_rgba(255,43,31,0.35)]"
      />
    </div>
  );
}
