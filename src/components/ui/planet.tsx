"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const SIZE = 360; // internal canvas resolution
const TILT = (-14 * Math.PI) / 180; // axis tilt
const GRID = (15 * Math.PI) / 180;

/**
 * The red Webbond planet: a globe that turns around its own axis.
 * Left half shows the earth texture, right half the red grid, as in the brand image.
 */
export default function Planet({ className }: { className?: string; priority?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let raf = 0;
    let visible = true;
    let stopped = false;
    const img = new Image();
    img.src = "/globe-map.jpg";

    img.onload = () => {
      if (stopped) return;
      const tw = img.naturalWidth;
      const th = img.naturalHeight;
      const tc = document.createElement("canvas");
      tc.width = tw;
      tc.height = th;
      const tctx = tc.getContext("2d")!;
      tctx.drawImage(img, 0, 0);
      const tex = tctx.getImageData(0, 0, tw, th).data;

      const r = SIZE / 2 - 2;
      const out = ctx.createImageData(SIZE, SIZE);
      const px = out.data;

      // Precompute sphere geometry per pixel.
      const idx: number[] = [];
      const lat: number[] = [];
      const lon0: number[] = [];
      const shade: number[] = [];
      const rim: number[] = [];
      const right: number[] = [];
      const edge: number[] = [];
      const cosT = Math.cos(TILT);
      const sinT = Math.sin(TILT);
      for (let y = 0; y < SIZE; y++) {
        for (let x = 0; x < SIZE; x++) {
          const dx = (x + 0.5 - SIZE / 2) / r;
          const dy = (y + 0.5 - SIZE / 2) / r;
          const d2 = dx * dx + dy * dy;
          if (d2 > 1) continue;
          const z = Math.sqrt(1 - d2);
          // rotate screen point by the axis tilt
          const rx = dx * cosT - dy * sinT;
          const ry = dx * sinT + dy * cosT;
          idx.push((y * SIZE + x) * 4);
          lat.push(Math.asin(-ry));
          lon0.push(Math.atan2(rx, z));
          shade.push(0.22 + 0.78 * Math.pow(z, 0.55));
          rim.push(Math.pow(1 - z, 2.4));
          right.push(dx > 0 ? 1 : 0);
          edge.push(Math.max(0, 1 - Math.abs(dx) / 0.012)); // bright seam between the halves
        }
      }
      const n = idx.length;

      let offset = 0;
      let last = performance.now();
      const draw = (now: number) => {
        const dt = Math.min(64, now - last);
        last = now;
        offset += dt * 0.00018; // radians per ms
        for (let i = 0; i < n; i++) {
          const la = lat[i];
          const lo = lon0[i] + offset;
          let u = (lo / (2 * Math.PI)) % 1;
          if (u < 0) u += 1;
          const tx = Math.min(tw - 1, (u * tw) | 0);
          const ty = Math.min(th - 1, ((0.5 - la / Math.PI) * th) | 0);
          const t = (ty * tw + tx) * 4;
          const s = shade[i];
          let R = Math.min(255, tex[t] * s * 1.3);
          let G = Math.min(255, tex[t + 1] * s * 1.3);
          let B = Math.min(255, tex[t + 2] * s * 1.3);
          if (right[i]) {
            // red grid half
            R = 70 * s + R * 0.25;
            G = 8 * s + G * 0.15;
            B = 8 * s + B * 0.15;
            const gm = Math.abs(((lo % GRID) + GRID) % GRID - GRID / 2) - GRID / 2;
            const gp = Math.abs(((la % GRID) + GRID) % GRID - GRID / 2) - GRID / 2;
            const wm = 0.035 / Math.max(0.25, Math.cos(la));
            const line = Math.max(
              Math.max(0, 1 - Math.abs(gm) / wm),
              Math.max(0, 1 - Math.abs(gp) / 0.035),
            );
            if (line > 0) {
              const k = line * (0.55 + 0.45 * s);
              R += (255 - R) * k;
              G += (95 - G) * k;
              B += (85 - B) * k;
            }
          }
          const e = edge[i];
          if (e > 0) {
            R += (255 - R) * e;
            G += (120 - G) * e;
            B += (110 - B) * e;
          }
          const q = rim[i];
          R += (255 - R) * q * 0.85;
          G = G * (1 - q * 0.5) + 30 * q;
          B = B * (1 - q * 0.5) + 25 * q;
          const o = idx[i];
          px[o] = R;
          px[o + 1] = G;
          px[o + 2] = B;
          px[o + 3] = 255;
        }
        // soft antialiased edge
        ctx.putImageData(out, 0, 0);
        if (visible && !stopped && !reduce) raf = requestAnimationFrame(draw);
      };

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        cancelAnimationFrame(raf);
        if (visible && !stopped) {
          last = performance.now();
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
    <div className={cn("pointer-events-none relative aspect-square select-none", className)} aria-hidden>
      <div className="keep-round absolute inset-[6%] bg-[radial-gradient(closest-side,rgba(255,43,31,0.35),transparent)] blur-2xl" />
      <canvas
        ref={ref}
        width={SIZE}
        height={SIZE}
        className="keep-round relative h-full w-full rounded-full drop-shadow-[0_0_40px_rgba(255,43,31,0.35)]"
      />
    </div>
  );
}
