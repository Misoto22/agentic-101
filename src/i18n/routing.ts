import { defineRouting } from "next-intl/routing";
export const locales = ["en", "zh", "zh-Hant"] as const;
export type Locale = (typeof locales)[number];
export const localeNames: Record<Locale, string> = { en: "English", zh: "简体中文", "zh-Hant": "繁體中文" };
export const routing = defineRouting({ locales, defaultLocale: "en", localePrefix: "always", /* Each page names its other languages itself (lib/site.ts). */ alternateLinks: false });
