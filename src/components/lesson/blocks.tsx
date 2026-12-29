import { useTranslations } from "next-intl";
import { getLocale } from "next-intl/server";
import type { Block } from "@/content/types";
import benchmarks from "@/data/benchmarks.json";
import type { Locale } from "@/i18n/routing";
import { type Localized, localize } from "@/lib/localize";
import { highlight } from "@/lib/highlight";
import { Icon } from "@/components/icons";
import { CopyButton } from "@/components/copy-button";
import { cn } from "@/lib/utils";
import { Inline } from "./inline";
import { ScenePlayer } from "./scene";
import { Reread } from "./reread";
import { Story } from "./story";
import { Trials } from "./trials";
import { Benchmarks, ContextMeter, PartsMap, Sorter, TokenPicker, VectorMap } from "./widgets";

function CodeFrame({ title, code, html }: { title: string; code: string; html: string }) {
  const t = useTranslations("learn");
  return <figure className="panel overflow-hidden bg-code-bg"><figcaption className="flex items-center justify-between border-b border-border py-1 pr-1.5 pl-4 text-xs text-muted">{title}<CopyButton iconOnly text={code} label={t("copy")} done={t("copied")} /></figcaption><div dangerouslySetInnerHTML={{ __html: html }} /></figure>;
}
const note = { key: ["idea", "border-model/45 bg-model/8", "text-model"], warn: ["warning", "border-data/50 bg-data/10", "text-data"], example: ["flask", "border-tool/45 bg-tool/8", "text-tool"] } as const;

export async function BlockView({ block: b }: { block: Localized<Block> }) {
  switch (b.type) {
    case "p": return <p className="max-w-measure text-lg/8"><Inline text={b.text} /></p>;
    case "list": { const L = b.ordered ? "ol" : "ul"; return <L className={cn("max-w-measure space-y-2 pl-5 text-lg/8 marker:text-muted", b.ordered ? "list-decimal" : "list-disc")}>{b.items.map((x, i) => <li key={i} className="pl-1"><Inline text={x} /></li>)}</L>; }
    case "code": return <CodeFrame title={b.title} code={b.code} html={await highlight(b.code, b.lang)} />;
    case "note": { const [icon, box, ink] = note[b.tone]; return <aside className={cn("flex gap-3.5 rounded-panel border p-4", box)}><Icon name={icon} className={cn("mt-0.5 size-6 shrink-0", ink)} /><div><p className="font-semibold">{b.title}</p><p className="text-sm sm:text-base"><Inline text={b.text} /></p></div></aside>; }
    case "table": return <div className="panel overflow-x-auto"><table className="w-full min-w-lg text-left text-sm"><thead><tr className="border-b border-border">{b.head.map((h, i) => <th key={i} scope="col" className="px-4 py-2.5 font-medium text-muted">{h}</th>)}</tr></thead><tbody className="divide-y divide-border">{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className={cn("px-4 py-3 align-top", j === 0 && "font-medium")}><Inline text={c} /></td>)}</tr>)}</tbody></table></div>;
    case "terms": return <dl className={cn("grid gap-3", b.items.length > 1 && "sm:grid-cols-2")}>{b.items.map((x, i) => <div key={i} className="panel p-4"><dt className="flex items-center gap-2.5 font-semibold">{x.icon ? <Icon name={x.icon} className={cn("size-6", x.icon === "harness" ? "text-harness" : "text-model")} /> : null}{x.term}</dt><dd className="mt-1.5 text-sm text-muted"><Inline text={x.text} /></dd></div>)}</dl>;
    case "scene": return <ScenePlayer scene={b.scene} />;
    case "sorter": return <Sorter data={b.data} />;
    case "tokens": return <TokenPicker data={b.data} />;
    case "context": return <ContextMeter data={b.data} />;
    case "parts": return <PartsMap data={b.data} />;
    case "story": return <Story data={b.data} />;
    case "vectors": return <VectorMap data={b.data} />;
    case "reread": return <Reread data={b.data} />;
    case "trials": return <Trials data={b.data} />;
    case "fold": return <details className="group panel overflow-hidden"><summary className="flex cursor-pointer list-none items-center gap-2.5 px-5 py-4 font-medium [&::-webkit-details-marker]:hidden"><Icon name="right" weight="bold" className="size-4 text-muted transition-transform group-open:rotate-90" />{b.title}</summary><div className="space-y-5 border-t border-border p-4 sm:p-5">{b.blocks.map((x, i) => <BlockView key={i} block={x} />)}</div></details>;
    case "benchmarks": return <Benchmarks data={localize(benchmarks, (await getLocale()) as Locale)} />;
  }
}
