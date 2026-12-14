import Image from "next/image";
import { cn } from "@/lib/utils";

/** Slider control: a semi-transparent Webbond planet with an arrow on top. */
export default function PlanetArrow({
  dir,
  onClick,
  className,
  label,
}: {
  dir: "prev" | "next";
  onClick: () => void;
  className?: string;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label ?? (dir === "prev" ? "Previous" : "Next")}
      className={cn(
        "keep-round group relative flex h-[56px] w-[56px] shrink-0 cursor-pointer items-center justify-center md:h-[72px] md:w-[72px]",
        className,
      )}
    >
      <Image
        src="/webbond-planet-sm.webp"
        alt=""
        fill
        sizes="72px"
        className="object-contain opacity-55 transition-all duration-500 group-hover:rotate-90 group-hover:opacity-90"
      />
      <svg
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        aria-hidden
        className={cn("relative drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]", dir === "prev" && "rotate-180")}
      >
        <path d="M4 11h14M12 5l6 6-6 6" stroke="white" strokeWidth="2" />
      </svg>
    </button>
  );
}
