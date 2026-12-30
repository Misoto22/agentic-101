"use client";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";

/** A frame does not know the fonts of the page around it, so it gets a copy of the rules for our text font. */
function lendFont(doc: Document) {
  if (doc.getElementById("font")) return;
  const name = getComputedStyle(document.documentElement).getPropertyValue("--font-text") || getComputedStyle(document.body).getPropertyValue("--font-text"), first = name.split(",")[0].replace(/["']/g, "").trim(), faces: string[] = []; if (!first) return;
  for (const sheet of document.styleSheets) try { for (const r of sheet.cssRules) if (r instanceof CSSFontFaceRule && r.style.getPropertyValue("font-family").replace(/["']/g, "") === first) faces.push(r.cssText.replace(/url\("?([^")]+)"?\)/g, (_, u) => `url("${new URL(u, sheet.href ?? location.href)}")`)); } catch { /* a sheet from elsewhere */ }
  const style = doc.createElement("style"); style.id = "font"; style.textContent = `${faces.join("")}:root{--say:"${first}","PingFang SC","PingFang TC","Microsoft YaHei",system-ui,sans-serif}`; doc.head.append(style);
}
/** The page that the skill made, in a frame that is as tall as its content and follows the theme of the site. */
export function Made({ html, title }: { html: string; title: string }) {
  const ref = useRef<HTMLIFrameElement>(null), { resolvedTheme } = useTheme(), [tall, setTall] = useState(900), [ready, setReady] = useState(0);
  useEffect(() => {
    const doc = ref.current?.contentDocument; if (!doc?.body) return;
    lendFont(doc); doc.documentElement.style.colorScheme = resolvedTheme === "dark" ? "dark" : "light";
    const fit = () => setTall(Math.ceil(doc.body.getBoundingClientRect().height)), watch = new ResizeObserver(fit); watch.observe(doc.body); fit(); return () => watch.disconnect();
  }, [resolvedTheme, ready]);
  return <iframe ref={ref} srcDoc={html} title={title} onLoad={() => setReady((n) => n + 1)} style={{ height: tall }} className="block w-full" />;
}
