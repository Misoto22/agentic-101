/** Runs a page change inside a view transition, or straight away where the browser or the reader's settings rule that out. */
export function smooth(change: () => void | Promise<void>, kind: "theme" | "fade", from?: DOMRect) {
  const root = document.documentElement;
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) { void change(); return; }
  if (from) { const x = from.x + from.width / 2, y = from.y + from.height / 2; root.style.setProperty("--from-x", `${x}px`); root.style.setProperty("--from-y", `${y}px`); root.style.setProperty("--reach", `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`); }
  root.dataset.change = kind;
  void document.startViewTransition(change).finished.finally(() => { delete root.dataset.change; });
}
/** Resolves once the page's language has changed, or after a short limit. */
export const languageChanged = () => new Promise<void>((done) => { const mo = new MutationObserver(() => stop()), stop = () => { mo.disconnect(); clearTimeout(limit); done(); }, limit = setTimeout(stop, 1500); mo.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }); });
