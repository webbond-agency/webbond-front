// Cookie consent stored in the browser. Nothing optional runs before a choice.
export type Consent = { statistics: boolean; marketing: boolean; ts: number; v: 1 };

const KEY = "wb-consent";
const MAX_AGE = 365 * 24 * 60 * 60 * 1000; // ask again after 12 months
export const CONSENT_EVENT = "wb-consent-change";
export const OPEN_SETTINGS_EVENT = "wb-consent-open";

export function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const c = JSON.parse(raw) as Consent;
    if (c.v !== 1 || Date.now() - c.ts > MAX_AGE) return null;
    return c;
  } catch {
    return null;
  }
}

export function saveConsent(statistics: boolean, marketing: boolean) {
  const prev = readConsent();
  const c: Consent = { statistics, marketing, ts: Date.now(), v: 1 };
  localStorage.setItem(KEY, JSON.stringify(c));
  // Withdrawing a consent: reload so scripts that already run are gone.
  if (prev && ((prev.statistics && !statistics) || (prev.marketing && !marketing))) {
    window.location.reload();
    return;
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: c }));
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}
