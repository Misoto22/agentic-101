import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { Term } from "@/components/glossary/term";
/** Inline `code`, **bold**, [links](url) and [[id|glossary terms]] inside lesson text. */
export function Inline({ text }: { text: string }): ReactNode {
  return text.split(/(\[\[[^\]]+\]\]|`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((s, i) => {
    if (s.startsWith("[[")) { const [id, word] = s.slice(2, -2).split("|"); return <Term key={i} id={id}>{word}</Term>; }
    if (s.startsWith("`")) return <code key={i} className="prose-code">{s.slice(1, -1)}</code>;
    if (s.startsWith("**")) return <strong key={i} className="font-semibold text-foreground">{s.slice(2, -2)}</strong>;
    const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(s);
    if (m) return m[2].startsWith("/") ? <Link key={i} href={m[2]} className="prose-link">{m[1]}</Link> : <a key={i} href={m[2]} className="prose-link">{m[1]}</a>;
    return s;
  });
}
