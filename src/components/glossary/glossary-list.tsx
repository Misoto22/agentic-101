"use client";
import { useTranslations } from "next-intl";
import { useDeferredValue, useState } from "react";
import type { GlossaryGroup } from "@/content";
import { Link } from "@/i18n/navigation";
import { partTone } from "@/components/art";
import { Icon } from "@/components/icons";
import { Inline } from "@/components/lesson/inline";
import { cn } from "@/lib/utils";
import { Picture } from "@/components/picture";
import { termImage } from "@/lib/picture";

/** Every term of the course on one page. Typing narrows the list; each term leads to the lesson that explains it. */
export function GlossaryList({ groups }: { groups: GlossaryGroup[] }) {
  const t = useTranslations("glossary"), [query, setQuery] = useState(""), q = useDeferredValue(query.trim().toLowerCase());
  const shown = groups.map((g, no) => ({ ...g, no, terms: g.terms.filter((x) => !q || `${x.term} ${x.also} ${x.text}`.toLowerCase().includes(q)) })).filter((g) => g.terms.length), count = shown.reduce((n, g) => n + g.terms.length, 0);
  return (
    <>
      <div className="under-header under-header-fade sticky top-header z-20 mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 bg-background py-3 md:pt-6">
        <label className="flex w-full max-w-sm items-center gap-2.5 rounded-full border border-border px-4 py-2.5 focus-within:border-accent"><Icon name="search" weight="bold" className="size-4.5 text-muted" /><span className="sr-only">{t("search")}</span><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("search")} className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted" /></label>
        <p className="text-sm text-muted tabular-nums" aria-live="polite">{t("count", { n: count })}</p>
      </div>
      {count ? <div className="mt-8 space-y-14">{shown.map((g) => (
        <section key={g.id} aria-labelledby={`g-${g.id}`}><h2 id={`g-${g.id}`} className="flex items-center gap-3 text-2xl"><span className={cn("icon-tile size-9", partTone[g.no])}><Icon name={g.icon} weight="fill" className="size-5.5" /></span>{g.title}</h2>
          <ul className="mt-5 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">{g.terms.map((x) => <li key={x.id} id={x.id} className="scroll-mt-32"><Picture {...termImage(x.id, "(min-width: 64rem) 25rem, (min-width: 40rem) 48vw, 100vw")} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-panel object-cover" /><h3 className="mt-3.5 text-xl font-semibold">{x.term}{x.also ? <span lang="en" className="ml-2 text-sm font-normal text-muted">{x.also}</span> : null}</h3><p className="mt-1"><Inline text={x.text} /></p>{x.was ? <p className="mt-2 border-l-2 border-harness/60 pl-3 text-sm text-muted"><span className="font-medium text-harness">{t("was")}</span> {x.was}</p> : null}<Link href={`/learn/${x.lesson.slug}`} className="prose-link mt-2 inline-block text-sm">{t("lesson", { no: x.lesson.no, title: x.lesson.title })}</Link></li>)}</ul>
        </section>))}</div> : <p className="mt-16 text-center text-lg text-muted">{t("none")}</p>}
    </>
  );
}
