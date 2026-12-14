"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLocale, useMessages, useTranslations } from "next-intl";
import { Mic, Search, X } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type Entry = { title: string; text: string; target: string };

const SPEECH_LANG: Record<string, string> = {
  da: "da-DK",
  en: "en-US",
  uk: "uk-UA",
  ru: "ru-RU",
};

// Minimal typing for the Web Speech API, which TypeScript does not ship.
type Recognition = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
};

const getRecognitionCtor = (): (new () => Recognition) | null => {
  if (typeof window === "undefined") return null;
  const w = window as unknown as Record<string, unknown>;
  return (w.SpeechRecognition || w.webkitSpeechRecognition || null) as
    | (new () => Recognition)
    | null;
};

const strip = (s: string) =>
  s.replace(/<logo><\/logo>/g, "WEBBOND").replace(/<\/?[a-z]+>/gi, "");
const norm = (s: string) =>
  strip(s)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "");

/** Builds the search index from the page texts in the current language. */
function useIndex(): Entry[] {
  const m = useMessages() as Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
  return useMemo(() => {
    const out: Entry[] = [];
    const items = m.Services?.items ?? {};
    Object.values(items).forEach((it: any) => // eslint-disable-line @typescript-eslint/no-explicit-any
      out.push({ title: it.title, text: `${it.description} ${it.price}`, target: "#services" }),
    );
    const types = m.ChooseWebsite?.types ?? {};
    Object.values(types).forEach((ty: any) => { // eslint-disable-line @typescript-eslint/no-explicit-any
      const lists = [ty.firstSection, ty.secondSection]
        .flatMap((s: any) => Object.values(s?.items ?? {})) // eslint-disable-line @typescript-eslint/no-explicit-any
        .join(" ");
      out.push({ title: ty.label, text: `${ty.description} ${lists}`, target: "#prices" });
    });
    const q = m.Questions ?? {};
    Object.keys(q)
      .filter((k) => /^q\d+$/.test(k))
      .forEach((k) => out.push({ title: q[k].question, text: q[k].answer, target: "#faq" }));
    if (m.About) {
      out.push({ title: strip(m.About.title), text: strip(m.About.description), target: "#about" });
      [["growthTitle", "growthDesc"], ["visibilityTitle", "visibilityDesc"], ["efficiencyTitle", "efficiencyDesc"]].forEach(
        ([a, b]) => out.push({ title: m.About[a], text: m.About[b], target: "#about" }),
      );
    }
    if (m.FeedbackModal) {
      out.push({
        title: m.Navigation?.book ?? m.FeedbackModal.title,
        text: `${m.FeedbackModal.title} ${m.FeedbackModal.description} info@webbond.dk ${m.Contacts?.city ?? ""}`,
        target: "/contact",
      });
    }
    return out;
  }, [m]);
}

function search(index: Entry[], query: string): Entry[] {
  const words = norm(query).split(/\s+/).filter((w) => w.length > 1);
  if (!words.length) return [];
  return index
    .map((e) => {
      const title = norm(e.title);
      const text = norm(e.text);
      let score = 0;
      for (const w of words) {
        if (title.includes(w)) score += 3;
        else if (text.includes(w)) score += 1;
        else if (w.length > 4 && (title + " " + text).includes(w.slice(0, -2))) score += 0.5;
      }
      return { e, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map((r) => r.e);
}

export default function SiteSearch({ className }: { className?: string }) {
  const t = useTranslations("Search");
  const locale = useLocale();
  const router = useRouter();
  const index = useIndex();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [listening, setListening] = useState(false);
  const [voiceError, setVoiceError] = useState(false);
  const recRef = useRef<Recognition | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => search(index, query), [index, query]);

  const stopListening = useCallback(() => {
    recRef.current?.stop();
    setListening(false);
  }, []);

  const startListening = useCallback(() => {
    const Ctor = getRecognitionCtor();
    if (!Ctor) {
      setVoiceError(true);
      return;
    }
    recRef.current?.stop();
    const rec = new Ctor();
    rec.lang = SPEECH_LANG[locale] ?? "da-DK";
    rec.interimResults = true;
    rec.continuous = false;
    rec.onresult = (e) => {
      const text = Array.from(e.results)
        .map((r) => r[0].transcript)
        .join(" ");
      setQuery(text);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    setVoiceError(false);
    setListening(true);
    rec.start();
  }, [locale]);

  const close = useCallback(() => {
    stopListening();
    setOpen(false);
  }, [stopListening]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  const go = (target: string) => {
    close();
    setQuery("");
    if (target.startsWith("#")) {
      const el = document.getElementById(target.slice(1));
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      else router.push(`/${target}`);
    } else {
      router.push(target);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          startListening();
        }}
        aria-label={t("mic")}
        title={t("mic")}
        className={cn(
          "flex h-[36px] w-[36px] shrink-0 cursor-pointer items-center justify-center bg-white/5 text-white shadow-[inset_3px_-1px_9px_-1px_rgba(255,255,255,0.12)] transition-colors hover:bg-white/10",
          className,
        )}
      >
        <Mic className="h-[18px] w-[18px]" />
      </button>

      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[200] flex items-start justify-center bg-black/60 px-[20px] pt-[100px] backdrop-blur-sm md:pt-[140px]"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={t("open")}
          >
            <div
              className="relative w-full max-w-[720px] overflow-hidden bg-[#0b0b0b]/95 p-[20px] shadow-[inset_3px_-1px_9px_-1px_rgba(255,255,255,0.12)] md:p-[28px]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="pointer-events-none absolute -top-[200px] -left-[200px] h-[400px] w-[400px] bg-[radial-gradient(closest-side,rgba(255,43,31,0.35),transparent)]" />
              <div className="relative flex items-center gap-3 border-b border-white/15 pb-4">
                <Search className="h-5 w-5 shrink-0 text-white/60" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={listening ? t("listen") : t("placeholder")}
                  className="min-w-0 flex-1 bg-transparent font-montserrat text-[16px] font-light text-white outline-none placeholder:text-white/50 md:text-[20px]"
                />
                <button
                  type="button"
                  onClick={listening ? stopListening : startListening}
                  aria-label={t("mic")}
                  className={cn(
                    "relative flex h-[44px] w-[44px] shrink-0 cursor-pointer items-center justify-center text-black",
                    "bg-[linear-gradient(180deg,#ffffff_0%,#d9dadc_45%,#a7a9ad_100%)]",
                  )}
                >
                  {listening && (
                    <span className="absolute inset-0 animate-ping bg-[#ff2b1f]/40" />
                  )}
                  <Mic className={cn("relative h-5 w-5", listening && "text-[#ff2b1f]")} />
                </button>
                <button
                  type="button"
                  onClick={close}
                  aria-label={t("close")}
                  className="flex h-[44px] w-[44px] shrink-0 cursor-pointer items-center justify-center text-white/70 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {voiceError && (
                <p className="relative mt-3 font-montserrat text-[12px] text-white/60">{t("noVoice")}</p>
              )}

              {query.trim().length > 1 && (
                <ul className="relative mt-4 flex max-h-[50vh] flex-col gap-2 overflow-y-auto">
                  {results.length === 0 && (
                    <li className="py-3 font-montserrat text-[14px] text-white/60">{t("empty")}</li>
                  )}
                  {results.map((r, i) => (
                    <li key={i}>
                      <button
                        type="button"
                        onClick={() => go(r.target)}
                        className="w-full cursor-pointer bg-white/[0.03] px-4 py-3 text-left shadow-[inset_2px_-1px_5px_-1px_rgba(255,255,255,0.08)] transition-colors hover:bg-white/[0.07]"
                      >
                        <span className="block font-manrope text-[16px] font-light uppercase text-white">
                          {strip(r.title)}
                        </span>
                        <span className="mt-1 block line-clamp-2 font-montserrat text-[12px] font-light text-[#818181]">
                          {strip(r.text)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
