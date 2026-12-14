"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

const DEPTH = 14;

// Extrusion colours: dark red right under the face, fading to near black.
const shade = (i: number) => {
  const t = (i - 1) / (DEPTH - 1);
  const mix = (a: number, b: number) => Math.round(a + (b - a) * t);
  return `rgb(${mix(150, 25)} ${mix(20, 4)} ${mix(16, 3)})`;
};

/**
 * The WebBond logo in 3D: the logo file is used as a mask on stacked layers
 * that form the depth, with a brushed-silver face on top. Tilts toward the mouse.
 */
export default function Logo3D({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.setProperty("--ry", `${x * 12}deg`);
    ref.current.style.setProperty("--rx", `${20 - y * 12}deg`);
  }

  function onLeave() {
    ref.current?.style.removeProperty("--ry");
    ref.current?.style.removeProperty("--rx");
  }

  return (
    <div
      className={cn("logo3d-stage", className)}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-hidden
    >
      <div ref={ref} className="logo3d">
        {Array.from({ length: DEPTH }, (_, k) => DEPTH - k).map((i) => (
          <span
            key={i}
            className="logo3d-layer"
            style={{ background: shade(i), transform: `translateY(${i * 1.1}%)` }}
          />
        ))}
        <span className="logo3d-layer logo3d-face" />
      </div>
    </div>
  );
}
