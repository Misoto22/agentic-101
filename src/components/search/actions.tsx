"use client";
import { useLocale, useTranslations } from "next-intl";
import { useCallback, useMemo, useRef, useState } from "react";
import type { Plan } from "@/content";
import { usePathname, useRouter } from "@/i18n/navigation";
import { type Locale, localeNames, locales } from "@/i18n/routing";
import type { SearchItem } from "@/lib/search";
import { languageChanged, smooth } from "@/lib/transition";
import { useProgress } from "@/components/lesson/progress";
import { saveChoice, useChoice, useRoute } from "@/components/lesson/route";
import { useThemeSwitch } from "@/components/theme";

/** What Command K can do besides going somewhere. Everything runs in this browser and costs nothing. */
export function useActions(plan: Plan, items: SearchItem[] | null) {
  const t = useTranslations("command"), locale = useLocale() as Locale, path = usePathname(), router = useRouter(), route = useRoute(plan), { now, aim } = useChoice(plan), { done, toggle } = useProgress(), switchTheme = useThemeSwitch(), [said, setSaid] = useState(""), timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const theme = useRef(switchTheme); theme.current = switchTheme;
  const slug = path.match(/^\/learn\/([^/]+)/)?.[1], finished = done.join(" ");
  const copy = useCallback(async (get: () => string | Promise<string>) => { let word = t("copied"); try { await navigator.clipboard.writeText(await get()); } catch { word = t("blocked"); } clearTimeout(timer.current); setSaid(word); timer.current = setTimeout(() => setSaid(""), 1800); }, [t]);
  const lesson = useCallback(async () => { const r = await fetch(`/api/lesson/${locale}/${slug}`); if (!r.ok) throw new Error(`lesson ${r.status}`); return r.text(); }, [locale, slug]);
  const act = (id: string, icon: string, title: string, text: string, run: () => void, find = ""): SearchItem => ({ kind: "action", id, icon, title, text, href: "", run, find });
  const fixed = useMemo(() => {
    const lessons = route ? route.lessons.map((l) => ({ slug: l.slug, title: l.title })) : (items ?? []).filter((x) => x.kind === "lesson").map((x) => ({ slug: x.id, title: x.title })), have = new Set(finished.split(" ")), next = lessons.find((l) => !have.has(l.slug) && l.slug !== slug), terms = (items ?? []).filter((x) => x.kind === "term");
    return [
      ...(next ? [act("continue", "right", t("continue"), t("continueNote", { title: next.title }), () => router.push(`/learn/${next.slug}`), "next resume 继续 下一课")] : []),
      ...(slug ? [act("done", "check", have.has(slug) ? t("undone") : t("done"), t("doneNote"), () => toggle(slug), "finish complete 完成"), act("copy-lesson", "file", t("copyLesson"), t("copyLessonNote"), () => void copy(lesson), "markdown agent")] : []),
      act("theme", "idea", t("theme"), "", () => theme.current(), "dark light mode theme 深色 浅色 夜间 主题"),
      ...(terms.length ? [act("random", "sparkle", t("random"), t("randomNote"), () => router.push(terms[Math.floor(Math.random() * terms.length)].href), "word glossary 术语")] : []),
      act("copy-link", "globe", t("copyLink"), "", () => void copy(() => location.href), "url share 分享"),
      ...locales.filter((l) => l !== locale).map((l) => act(`lang-${l}`, "globe", t("language", { name: localeNames[l] }), "", () => smooth(() => { router.replace(path, { locale: l, scroll: false }); return languageChanged(); }, "fade"), "language english chinese 中文 英文 语言 切换")),
      ...(route ? [act("route-all", "map", t("routeAll"), "", () => saveChoice({}), "route 路线")] : []),
      ...plan.aims.filter((x) => x.id !== aim).map((x) => act(`aim-${x.id}`, x.icon, t("aim", { name: x.short }), t("routeNote"), () => saveChoice({ now, aim: x.id }), "route role direction 路线 岗位 方向")),
      ...plan.now.filter((x) => x.id !== now).map((x) => act(`now-${x.id}`, x.icon, t("now", { name: x.short }), t("routeNote"), () => saveChoice({ now: x.id, aim }), "route background level 路线 背景 基础")),
    ];
  }, [route, plan, now, aim, items, finished, slug, locale, path, t, copy, lesson, router, toggle]);
  /** A question goes to the reader's own assistant, together with where they are. */
  const ask = useCallback((q: string) => { const prompt = t("prompt", { url: `${location.origin}${location.pathname}`, q }); return [
    act("ask", "chats", t("ask", { q }), t("askNote"), () => void window.open(`https://claude.ai/new?q=${encodeURIComponent(prompt)}`, "_blank", "noopener")),
    act("copy-ask", "message", t("copyAsk"), t("copyAskNote"), () => void copy(async () => (slug ? `${prompt}\n\n${await lesson()}` : prompt))),
  ]; }, [t, copy, lesson, slug]);
  return useMemo(() => ({ fixed, ask, said }), [fixed, ask, said]);
}
