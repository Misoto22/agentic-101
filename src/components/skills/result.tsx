"use client";
import { ToggleButton, ToggleButtonGroup } from "@heroui/react";
import { useInView, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** A frame does not know the fonts of the page around it, so it gets a copy of the rules for our text font. */
function lendFont(doc: Document) {
  if (doc.getElementById("font")) return;
  const name = getComputedStyle(document.documentElement).getPropertyValue("--font-text") || getComputedStyle(document.body).getPropertyValue("--font-text"), first = name.split(",")[0].replace(/["']/g, "").trim(), faces: string[] = []; if (!first) return;
  for (const sheet of document.styleSheets) try { for (const r of sheet.cssRules) if (r instanceof CSSFontFaceRule && r.style.getPropertyValue("font-family").replace(/["']/g, "") === first) faces.push(r.cssText.replace(/url\("?([^")]+)"?\)/g, (_, u) => `url("${new URL(u, sheet.href ?? location.href)}")`)); } catch { /* a sheet from elsewhere */ }
  const style = doc.createElement("style"); style.id = "font"; style.textContent = `${faces.join("")}:root{--say:"${first}","PingFang SC","PingFang TC","Microsoft YaHei",system-ui,sans-serif}`; doc.head.append(style);
}
/** The page that the skill made, in a frame that is as tall as its content and follows the theme of the site. */
function Made({ html, title }: { html: string; title: string }) {
  const ref = useRef<HTMLIFrameElement>(null), { resolvedTheme } = useTheme(), [tall, setTall] = useState(900), [ready, setReady] = useState(0);
  useEffect(() => {
    const doc = ref.current?.contentDocument; if (!doc?.body) return;
    lendFont(doc); doc.documentElement.style.colorScheme = resolvedTheme === "dark" ? "dark" : "light";
    const fit = () => setTall(Math.ceil(doc.body.getBoundingClientRect().height)), watch = new ResizeObserver(fit); watch.observe(doc.body); fit(); return () => watch.disconnect();
  }, [resolvedTheme, ready]);
  return <iframe ref={ref} srcDoc={html} title={title} onLoad={() => setReady((n) => n + 1)} style={{ height: tall }} className="block w-full" />;
}
/** One question, and what comes back without and with the skill. It changes over by itself once, unless the reader chose already. */
export function Result({ question, on, plain, html, title }: { question: string; on: { name: string; url?: string }; plain: { text: string; note: string }; html: string; title: string }) {
  const t = useTranslations("skills"), ref = useRef<HTMLElement>(null), seen = useInView(ref, { once: true, amount: 0.15 }), less = useReducedMotion() ?? false, [side, setSide] = useState<"plain" | "made">("plain"), chosen = useRef(false);
  useEffect(() => { if (!seen || chosen.current) return; const id = setTimeout(() => { if (!chosen.current) setSide("made"); }, less ? 0 : 3200); return () => clearTimeout(id); }, [seen, less]);
  return (
    <figure ref={ref} className="panel overflow-hidden" aria-label={t("stage")}>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5 border-b border-border p-5 sm:p-7">
        <div className="min-w-0 flex-1 basis-80"><p className="text-sm text-muted">{on.url ? <a href={on.url} target="_blank" rel="noopener" className="prose-link">{t("on", { name: on.name })}</a> : t("on", { name: on.name })}</p><p className="mt-1.5 text-xl leading-snug font-semibold sm:text-2xl">{question}</p></div>
        <ToggleButtonGroup aria-label={t("stage")} selectionMode="single" disallowEmptySelection selectedKeys={[side]} onSelectionChange={(k) => { const v = [...k][0]; if (v) { chosen.current = true; setSide(v as "plain" | "made"); } }}><ToggleButton id="plain">{t("without")}</ToggleButton><ToggleButton id="made"><ToggleButtonGroup.Separator />{t("with")}</ToggleButton></ToggleButtonGroup>
      </div>
      {side === "plain" ? <div className="p-5 sm:p-8"><p className="max-w-measure text-base/7 whitespace-pre-line text-muted">{plain.text}</p><p className="mt-5 border-t border-border pt-4 text-sm text-muted">{plain.note}</p></div>
        : null}
      <div className={cn(side === "plain" && "hidden")}><Made html={html} title={title} /></div>
    </figure>
  );
}
