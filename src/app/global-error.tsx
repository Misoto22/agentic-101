"use client";
import { useEffect, useState } from "react";
import { ErrorPage } from "@/components/error-page";
import { crash } from "@/messages/crash";
import "./globals.css";

/** The last resort: the layout itself failed, so this page brings its own html, theme and words. */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const [locale, setLocale] = useState<keyof typeof crash>("en"), t = crash[locale], look = "cursor-pointer rounded-full px-6 py-3 font-medium";
  useEffect(() => { console.error(error); const id = location.pathname.split("/")[1]; if (id in crash) setLocale(id as keyof typeof crash); if (matchMedia("(prefers-color-scheme: dark)").matches) document.documentElement.classList.add("dark"); }, [error]);
  return <html data-look="capsule" lang={locale === "zh" ? "zh-Hans" : locale}><body><title>{t.title}</title><ErrorPage model="broken" code={error.digest ? `500 · ${error.digest}` : "500"} title={t.title} text={t.text}><button type="button" onClick={reset} className={`${look} bg-accent text-accent-foreground`}>{t.retry}</button><a href={`/${locale}`} className={`${look} bg-surface-tertiary`}>{t.home}</a></ErrorPage></body></html>;
}
