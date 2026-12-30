"use client";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr";
import { useLocale, useTranslations } from "next-intl";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "@/i18n/navigation";
import type { Plan } from "@/content";
import { find, type SearchItem } from "@/lib/search";
import { Icon, type IconName } from "@/components/icons";
import { Inline } from "@/components/lesson/inline";
import { cn } from "@/lib/utils";
import { useActions } from "./actions";
import { Picture } from "@/components/picture";
import { termImage } from "@/lib/picture";
import { called, hatch } from "@/lib/eggs";

const badge = { page: ["compass", "text-harness"], lesson: ["books", "text-model"], section: ["text", "text-muted"], question: ["chats", "text-tool"], term: ["idea", "text-data"], action: ["sparkle", "text-human"] } as const satisfies Record<SearchItem["kind"], readonly [IconName, string]>;
const store = new Map<string, Promise<SearchItem[]>>();
const load = (locale: string) => { let p = store.get(locale); if (!p) { p = fetch(`/api/search/${locale}.json`).then((r) => { if (!r.ok) throw new Error(`search ${r.status}`); return r.json(); }); p.catch(() => store.delete(locale)); store.set(locale, p); } return p; };

/** Search over the whole site, opened with Command K, Control K or "/". A glossary word explains itself on the spot. */
export function CommandSearch({ className, plan }: { className?: string; plan: Plan }) {
  const t = useTranslations("search"), egg = useTranslations("eggs"), locale = useLocale(), router = useRouter(), box = useRef<HTMLDialogElement>(null), list = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false), [items, setItems] = useState<SearchItem[] | null>(null), [failed, setFailed] = useState(false), [query, setQuery] = useState(""), [at, setAt] = useState(0), [mac, setMac] = useState(true), q = useDeferredValue(query.trim());
  const actions = useActions(plan, items);
  const found = useMemo(() => {
    if (!items) return []; if (q) return [...called(q).map((r): SearchItem => ({ kind: "action", id: `ride-${r}`, icon: "sparkle", title: egg(`rides.${r}`), text: egg("callNote"), href: "", run: () => hatch(r) })), ...find([...items, ...actions.fixed], q), ...actions.ask(q)];
    return [...actions.fixed.filter((x) => x.id !== "language" && !x.id.startsWith("route-") && !x.id.startsWith("lang-")), ...items.filter((x) => x.kind === "page"), ...items.filter((x) => x.kind === "term" && ["harness", "agent", "token", "orchestrator"].includes(x.id))];
  }, [items, q, actions, egg]);
  // Matches stay in order of relevance, but one kind is never split in two.
  const groups = useMemo(() => [...new Set(found.map((x) => x.kind))].map((k) => ({ kind: k, rows: found.filter((x) => x.kind === k) })), [found]), rows = groups.flatMap((g) => g.rows), now = rows[Math.min(at, rows.length - 1)];
  const show = () => { setOpen(true); setFailed(false); setQuery(""); setAt(0); load(locale).then(setItems, () => setFailed(true)); };
  const go = (x: SearchItem) => { setOpen(false); if (x.run) x.run(); else router.push(x.href); };
  useEffect(() => { setMac(/Mac|iPhone|iPad/.test(navigator.platform)); }, []);
  useEffect(() => { setItems(null); }, [locale]);
  useEffect(() => { const d = box.current; if (!d) return; if (open && !d.open) d.showModal(); if (!open && d.open) d.close(); }, [open]);
  useEffect(() => { const f = (e: KeyboardEvent) => { const el = e.target as HTMLElement, typing = el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName); if ((e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey)) { e.preventDefault(); if (box.current?.open) setOpen(false); else show(); } }; addEventListener("keydown", f); return () => removeEventListener("keydown", f); });
  useEffect(() => { list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" }); }, [at, q]);
  const move = (by: number) => { if (rows.length) setAt((Math.min(at, rows.length - 1) + by + rows.length) % rows.length); };
  return (
    <>
      <button type="button" onClick={show} onPointerEnter={() => void load(locale).catch(() => {})} aria-label={t("open")} aria-haspopup="dialog" className={cn("flex h-9 cursor-pointer items-center gap-2 rounded-full px-2.5 text-sm text-muted transition-colors hover:text-foreground xl:border xl:border-border xl:pr-2 xl:pl-3 xl:hover:bg-surface-secondary", className)}><MagnifyingGlassIcon aria-hidden weight="bold" className="size-4.5" /><span className="max-xl:hidden">{t("label")}</span><kbd className="rounded-md bg-surface-tertiary px-1.5 py-0.5 font-sans text-xs max-xl:hidden">{mac ? "⌘K" : "Ctrl K"}</kbd></button>
      <dialog ref={box} aria-label={t("open")} onClose={() => setOpen(false)} onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }} className="command m-auto mt-[18dvh] w-[min(52rem,calc(100vw-1.5rem))] overflow-hidden rounded-3xl border border-border bg-background p-0 text-foreground shadow-(--menu-shadow)">
        {open ? <div className="flex max-h-[min(36rem,68dvh)] flex-col">
          <label className="flex shrink-0 items-center gap-3 border-b border-border px-5"><MagnifyingGlassIcon aria-hidden weight="bold" className="size-5 text-muted" /><input autoFocus value={query} onChange={(e) => { setQuery(e.target.value); setAt(0); }} role="combobox" aria-expanded aria-controls="command-list" aria-activedescendant={now ? `cmd-${now.kind}-${now.id}` : undefined} aria-label={t("open")} placeholder={t("placeholder")} autoComplete="off" spellCheck={false} className="h-14 min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-muted"
            onKeyDown={(e) => { if (e.nativeEvent.isComposing) return; if (e.key === "ArrowDown") { e.preventDefault(); move(1); } else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); } else if (e.key === "Enter" && now) { e.preventDefault(); go(now); } }} /><button type="button" onClick={() => setOpen(false)} className="cursor-pointer rounded-md bg-surface-tertiary px-2 py-1 text-xs text-muted">{t("close")}</button></label>
          <div className="grid min-h-0 flex-1 md:grid-cols-[1fr_19rem]">
            <ul ref={list} id="command-list" role="listbox" aria-label={t("results")} className="min-h-72 overflow-y-auto overscroll-contain p-2">
              {groups.map((g) => <li key={g.kind} role="presentation"><p className="px-3 pt-3 pb-1 text-xs font-medium text-muted">{t(`kinds.${g.kind}`)}</p><ul role="presentation">{g.rows.map((x) => { const on = x === now; return <li key={x.id} id={`cmd-${x.kind}-${x.id}`} role="option" aria-selected={on} onPointerMove={() => { const i = rows.indexOf(x); if (i !== at) setAt(i); }} onClick={() => go(x)} className={cn("flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5", on && "bg-surface-tertiary")}><Icon name={(x.icon as IconName | undefined) ?? badge[x.kind][0]} weight="fill" className={cn("size-5 shrink-0", badge[x.kind][1])} /><span className="min-w-0 flex-1"><span className="block truncate font-medium">{x.title}{x.also ? <span lang="en" className="ml-2 text-sm font-normal text-muted">{x.also}</span> : null}</span><span className="block truncate text-sm text-muted">{x.text.replaceAll("`", "")}</span></span></li>; })}</ul></li>)}
              {rows.length ? null : <li role="presentation" className="grid h-60 place-items-center px-6 text-center text-muted">{failed ? t("failed") : items ? t("none") : t("loading")}</li>}
            </ul>
            <aside className="overflow-y-auto border-l border-border p-4 max-md:hidden">{now ? <>{now.kind === "term" ? <Picture key={now.id} {...termImage(now.id, "20rem")} alt="" className="mb-4 aspect-[4/3] w-full rounded-2xl object-cover" /> : null}<p className="text-lg leading-snug font-semibold">{now.title}</p><p className="mt-1.5 text-sm leading-relaxed text-muted"><Inline text={now.text} /></p>{now.was ? <p className="mt-3 border-l-2 border-harness/60 pl-3 text-sm text-muted">{now.was}</p> : null}</> : null}</aside>
          </div>
          <p className="flex shrink-0 gap-5 border-t border-border px-5 py-2.5 text-xs text-muted max-md:hidden"><span>↑ ↓ {t("move")}</span><span>↵ {t("enter")}</span><span>esc {t("close")}</span></p>
        </div> : null}
      </dialog>
      <p role="status" className={cn("pointer-events-none fixed bottom-8 left-1/2 z-50 -translate-x-1/2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background shadow-(--menu-shadow) transition-[opacity,transform] duration-300", !actions.said && "translate-y-2 opacity-0")}>{actions.said}</p>
    </>
  );
}
