import { Fragment } from "react";
import type { LocalSkill } from "@/content";
import { cn } from "@/lib/utils";

/** What matters in a quote stands between two asterisks. */
export const Marked = ({ text }: { text: string }) => text.split("**").map((x, i) => i % 2 ? <mark key={i} className="rounded-sm bg-plate-1 box-decoration-clone px-1 py-0.5 text-plate-ink">{x}</mark> : <Fragment key={i}>{x}</Fragment>);

/** Two real answers to one question, point by point, so that the eye can move across instead of reading both to the end. */
export function Compare({ rows, plain, made }: { rows: LocalSkill["example"]["rows"]; plain: string; made: string }) {
  const tag = "text-sm font-medium";
  return (
    <div className="overflow-hidden rounded-panel border border-border">
      <div aria-hidden className="hidden grid-cols-[11rem_1fr_1fr] lg:grid"><span className="border-b border-border" /><span className={cn(tag, "border-b border-l border-border px-7 py-4 text-muted")}>{plain}</span><span className={cn(tag, "bg-plate-3 px-7 py-4 text-plate-ink")}>{made}</span></div>
      <dl>{rows.map((r) => (
        <div key={r.label} className="grid not-first:border-t not-first:border-border lg:grid-cols-[11rem_1fr_1fr]">
          <dt className="px-5 pt-6 pb-1 text-lg font-semibold text-balance lg:px-6 lg:py-7">{r.label}</dt>
          <dd className="px-5 py-4 text-muted lg:border-l lg:border-border lg:px-7 lg:py-7"><span className={cn(tag, "mb-1.5 block lg:sr-only")}>{plain}</span><Marked text={r.plain} /></dd>
          <dd className="bg-plate-3/12 px-5 py-4 lg:px-7 lg:py-7"><span className={cn(tag, "mb-1.5 block text-tool lg:sr-only")}>{made}</span><Marked text={r.made} /></dd>
        </div>))}</dl>
    </div>
  );
}
