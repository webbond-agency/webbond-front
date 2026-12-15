"use client";

import { useEffect, useState } from "react";
import { CASES, TYPE_CASES } from "./cases-data.mjs";
import { cn } from "@/lib/utils";

type TypeId = keyof typeof TYPE_CASES;

/** Real case screenshots for a website type; cycles through them when there are several. */
export default function TypeCaseShot({
  type,
  offset = 0,
  className,
}: {
  type: TypeId;
  offset?: number;
  className?: string;
}) {
  const list = TYPE_CASES[type].map((slug) => CASES.find((c) => c.slug === slug)!).filter(Boolean);
  const [i, setI] = useState(0);

  useEffect(() => {
    if (list.length < 2) return;
    const id = setInterval(() => setI((n) => n + 1), 3500);
    return () => clearInterval(id);
  }, [list.length]);

  const c = list[(i + offset) % list.length];
  if (!c) return null;

  return (
    <a
      href={c.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("group absolute inset-0 block overflow-hidden bg-[#141010]", className)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={c.slug}
        src={`/cases/${c.slug}.webp?v=7`}
                  srcSet={`/cases/${c.slug}-720.webp?v=7 720w, /cases/${c.slug}.webp?v=7 1440w`}
                  sizes="(max-width: 768px) 100vw, 60vw"
                  decoding="async"
        alt={c.name}
        loading="lazy"
        className="h-full w-full object-cover object-top text-transparent transition-transform duration-700 group-hover:scale-[1.03] animate-[fadeIn_.6s_ease]"
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.55)_0%,transparent_35%,transparent_60%,rgba(0,0,0,0.85)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-[16px]">
        <div>
          <p className="font-manrope text-[18px] xl:text-[22px] font-light uppercase leading-[110%] text-white">{c.name}</p>
          <p className="font-montserrat text-[11px] xl:text-[12px] font-light text-white/70">{c.domain}</p>
        </div>
        {list.length > 1 && (
          <div className="flex gap-[5px] pb-[4px]">
            {list.map((x, k) => (
              <span key={x.slug} className={cn("h-[3px] w-[14px]", k === (i + offset) % list.length ? "bg-[#ff2b1f]" : "bg-white/40")} />
            ))}
          </div>
        )}
      </div>
    </a>
  );
}
