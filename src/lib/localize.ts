import { Converter } from "opencc-js/cn2t";
import type { Locale } from "@/i18n/routing";

/** Text written once per language, side by side. Traditional Chinese is converted from Simplified. */
export type Text = { en: string; zh: string };
export type Localized<T> = T extends Text ? string : T extends readonly (infer U)[] ? Localized<U>[] : T extends object ? { [K in keyof T]: Localized<T[K]> } : T;

const toHant = Converter({ from: "cn", to: "hk" });
const isText = (v: object): v is Text => "en" in v && "zh" in v && Object.keys(v).length === 2;

export function localize<T>(value: T, locale: Locale): Localized<T> {
  const walk = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(walk);
    if (!v || typeof v !== "object") return v;
    if (isText(v)) return locale === "en" ? v.en : locale === "zh" ? v.zh : toHant(v.zh);
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
  };
  return walk(value) as Localized<T>;
}
