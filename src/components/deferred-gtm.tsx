"use client";

import { useEffect, useState } from "react";
import { GoogleTagManager } from "@next/third-parties/google";
import { CONSENT_EVENT, readConsent, type Consent } from "@/lib/consent";

type DL = { dataLayer?: unknown[] };

// Google Consent Mode v2: everything denied by default, then what the visitor accepted.
function pushConsent(c: Consent) {
  const w = window as unknown as DL;
  w.dataLayer = w.dataLayer || [];
  // GTM expects the `arguments` object, as in Google's own gtag snippet.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  function gtag(..._args: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  }
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
  });
  gtag("consent", "update", {
    analytics_storage: c.statistics ? "granted" : "denied",
    ad_storage: c.marketing ? "granted" : "denied",
    ad_user_data: c.marketing ? "granted" : "denied",
    ad_personalization: c.marketing ? "granted" : "denied",
  });
}

/**
 * Loads Google Tag Manager only after the visitor has accepted statistics or
 * marketing cookies (Danish cookie rules / GDPR: no tracking before consent).
 */
export default function DeferredGTM({ gtmId }: { gtmId: string }) {
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const apply = (c: Consent | null) => {
      if (c && (c.statistics || c.marketing)) {
        pushConsent(c);
        setLoad(true);
      }
    };
    const t = setTimeout(() => apply(readConsent()), 0);
    const onChange = (e: Event) => apply((e as CustomEvent<Consent>).detail);
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => {
      clearTimeout(t);
      window.removeEventListener(CONSENT_EVENT, onChange);
    };
  }, []);

  return load ? <GoogleTagManager gtmId={gtmId} /> : null;
}
