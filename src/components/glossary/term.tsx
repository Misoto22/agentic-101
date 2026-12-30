"use client";
import { Popover } from "@heroui/react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import type { GlossaryEntry } from "@/content";
import { Link } from "@/i18n/navigation";
import { Inline } from "@/components/lesson/inline";
import { Picture } from "@/components/picture";
import { termImage } from "@/lib/picture";

const store = new Map<string, Promise<Record<string, GlossaryEntry>>>();
/** The explanations are fetched once, the first time a reader shows interest in a word. */
const load = (locale: string) => { let p = store.get(locale); if (!p) { p = fetch(`/api/glossary/${locale}.json`).then((r) => { if (!r.ok) throw new Error(`glossary ${r.status}`); return r.json(); }); p.catch(() => store.delete(locale)); store.set(locale, p); } return p; };

/** A word in running text that explains itself: a picture, the plain meaning, and the way to its lesson. */
export function Term({ id, children }: { id: string; children: string }) {
  const locale = useLocale(), t = useTranslations("glossary"), ref = useRef<HTMLButtonElement>(null), [open, setOpen] = useState(false), [entry, setEntry] = useState<GlossaryEntry | null>(null), [failed, setFailed] = useState(false);
  useEffect(() => { if (!open || entry) return; let on = true; load(locale).then((all) => { if (on) setEntry(all[id]); }, () => { if (on) setFailed(true); }); return () => { on = false; }; }, [open, entry, locale, id]);
  return (
    <>
      <button ref={ref} type="button" aria-expanded={open} onPointerEnter={() => void load(locale).catch(() => {})} onClick={() => { setFailed(false); setOpen(!open); }} className="term">{children}</button>
      <Popover.Content triggerRef={ref} isOpen={open} onOpenChange={setOpen} placement="bottom" offset={8} className="popover w-[min(22rem,calc(100vw-2rem))] overflow-y-auto overscroll-contain rounded-3xl border border-border bg-background p-0 shadow-(--menu-shadow)">
        <Popover.Dialog aria-label={children} className="p-0 outline-none">{entry ? <TermCard entry={entry} onLeave={() => setOpen(false)} /> : <p className="grid h-40 place-items-center px-6 text-center text-sm text-muted" role="status">{failed ? t("failed") : t("loading")}</p>}</Popover.Dialog>
      </Popover.Content>
    </>
  );
}
function TermCard({ entry: e, onLeave }: { entry: GlossaryEntry; onLeave: () => void }) {
  const t = useTranslations("glossary");
  return (
    <div><Picture {...termImage(e.id, "20rem")} alt="" className="aspect-[16/10] w-full object-cover" />
      <div className="p-5"><p className="text-xl font-semibold">{e.term}{e.also ? <span lang="en" className="ml-2 text-sm font-normal text-muted">{e.also}</span> : null}</p><p className="mt-1.5 leading-relaxed"><Inline text={e.text} /></p>
        {e.was ? <p className="mt-3 border-l-2 border-harness/60 pl-3 text-sm text-muted"><span className="font-medium text-harness">{t("was")}</span> {e.was}</p> : null}
        <p className="mt-4 text-sm"><Link href={`/learn/${e.lesson.slug}`} onClick={onLeave} className="prose-link">{t("lesson", { no: e.lesson.no, title: e.lesson.title })}</Link></p></div>
    </div>
  );
}
