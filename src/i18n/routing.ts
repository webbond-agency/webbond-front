import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["da", "en", "uk", "ru"],
  defaultLocale: "da",
  localePrefix: "as-needed",
  localeDetection: false,
});
