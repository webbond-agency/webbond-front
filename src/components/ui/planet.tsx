"use client";

import { useEffect, useRef } from "react";
import NextImage from "next/image";
import { cn } from "@/lib/utils";

const SIZE = 440; // internal canvas resolution

/**
 * The red Webbond planet: a globe that turns around its own axis.
 * Uses her own planet image and turns it to and fro around its vertical axis.
 */
export default function Planet({
  className,
  silk = false,
}: {
  className?: string;
  priority?: boolean;
  /** Wrap the planet in her red silk, like in the closing block above the footer. */
  silk?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let raf = 0;
    let visible = true;
    let stopped = false;
    const img = new Image();
    img.src = "/webbond-planet.webp";

    img.onload = () => {
      if (stopped) return;
      // Her planet image, drawn at canvas size. The sphere sits at (308.5, 307) r=303 in the 620x613 source.
      const sc = SIZE / 620;
      const sctx = document.createElement("canvas").getContext("2d")!;
      sctx.canvas.width = SIZE;
      sctx.canvas.height = SIZE;
      sctx.drawImage(img, 0, 0, SIZE, (613 * SIZE) / 620);
      const src = sctx.getImageData(0, 0, SIZE, SIZE).data;
      const cx = 308.5 * sc;
      const cy = 307 * sc;
      const r = 301 * sc;
      const SWING = 0.42; // radians each way

      const out = ctx.createImageData(SIZE, SIZE);
      const px = out.data;
      px.set(src); // pixels outside the sphere stay exactly as in her image

      const idx: number[] = [];
      const lat: number[] = [];
      const lon: number[] = [];
      const keep: number[] = [];
      for (let y = 0; y < SIZE; y++) {
        for (let x = 0; x < SIZE; x++) {
          const dx = (x + 0.5 - cx) / r;
          const dy = (y + 0.5 - cy) / r;
          const d2 = dx * dx + dy * dy;
          if (d2 >= 1) continue;
          const z = Math.sqrt(1 - d2);
          const la = Math.asin(-dy);
          idx.push((y * SIZE + x) * 4);
          lat.push(la);
          lon.push(Math.atan2(dx, z));
          // near the rim keep her original pixels (glow and outline stay put)
          const t = Math.min(1, Math.max(0, (0.42 - z) / 0.3));
          keep.push(t * t * (3 - 2 * t));
        }
      }
      const n = idx.length;

      const t0 = performance.now();
      const draw = (now: number) => {
        const angle = SWING * Math.sin(((now - t0) / 9000) * 2 * Math.PI);
        for (let i = 0; i < n; i++) {
          const a = lon[i] + angle;
          const sl = Math.max(-1.53, Math.min(1.53, a));
          const la = lat[i];
          const sx = (cx + r * Math.cos(la) * Math.sin(sl)) | 0;
          const sy = (cy - r * Math.sin(la)) | 0;
          const s = (Math.min(SIZE - 1, Math.max(0, sy)) * SIZE + Math.min(SIZE - 1, Math.max(0, sx))) * 4;
          const o = idx[i];
          const w = keep[i];
          px[o] = src[s] * (1 - w) + src[o] * w;
          px[o + 1] = src[s + 1] * (1 - w) + src[o + 1] * w;
          px[o + 2] = src[s + 2] * (1 - w) + src[o + 2] * w;
          px[o + 3] = 255;
        }
        ctx.putImageData(out, 0, 0);
        if (visible && !stopped && !reduce) raf = requestAnimationFrame(draw);
      };

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        cancelAnimationFrame(raf);
        if (visible && !stopped) {
          raf = requestAnimationFrame(draw);
        }
      });
      io.observe(canvas);
      raf = requestAnimationFrame(draw);
      cleanup = () => io.disconnect();
    };

    let cleanup = () => {};
    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      cleanup();
    };
  }, []);

  return (
    <div className={cn("pointer-events-none relative isolate aspect-square select-none", className)} aria-hidden>
      {silk && (
        <NextImage
          src="/busines-desktop-decor.webp"
          alt=""
          width={1600}
          height={1600}
          sizes="(max-width: 768px) 160vw, 1100px"
          quality={90}
          className="absolute left-1/2 top-1/2 -z-10 w-[210%] max-w-none -translate-x-[46%] -translate-y-[56%] contrast-110 saturate-170"
        />
      )}
      <canvas
        ref={ref}
        width={SIZE}
        height={SIZE}
        className={cn("relative h-full w-full", silk && "opacity-[0.88]")}
      />
    </div>
  );
}
