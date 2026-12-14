"use client";

import { useRef } from "react";

/**
 * Huge extruded "WEBBOND" in the footer. The depth comes from stacked text
 * shadows; it tilts gently toward the pointer on devices that have one.
 */
export default function Wordmark3D() {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.setProperty("--ry", `${x * 14}deg`);
    ref.current.style.setProperty("--rx", `${24 - y * 14}deg`);
  }

  function onLeave() {
    ref.current?.style.removeProperty("--ry");
    ref.current?.style.removeProperty("--rx");
  }

  return (
    <div
      className="wordmark-stage relative mt-16 select-none px-2 pb-6 md:mt-24 md:pb-10"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-hidden
    >
      <div ref={ref} className="wordmark-3d text-[18.5vw] xl:text-[250px]">
        <span className="wm-depth">WEBBOND</span>
        <span className="wm-face">WEBBOND</span>
      </div>
      <div className="wordmark-floor mx-auto -mt-2 h-24 w-[80%] blur-2xl" />
    </div>
  );
}
