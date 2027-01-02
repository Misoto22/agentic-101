import { RiGithubFill, RiGlobalFill } from "@remixicon/react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { author } from "@/lib/site";
import { Mark } from "./header";

const marks = { github: RiGithubFill, website: RiGlobalFill };
export function Footer() {
  const t = useTranslations();
  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto grid max-w-page gap-6 px-4 py-10 text-sm text-muted sm:px-8 md:grid-cols-[1fr_auto]">
        <div className="max-w-measure space-y-2"><p className="flex items-center gap-2 font-medium text-foreground"><Mark className="size-5" />{t("site.tagline")}</p><p className="text-xs">{t("footer.data")}</p>
          <p className="flex items-center gap-1.5 pt-3">{t("footer.by", { name: author.name })}{author.links.map((l) => { const Glyph = marks[l.id]; return <a key={l.id} href={l.url} rel="me noopener" target="_blank" aria-label={t(`footer.${l.id}`)} title={t(`footer.${l.id}`)} className="grid size-9 place-items-center rounded-full text-foreground transition-colors hover:bg-surface-tertiary"><Glyph aria-hidden className="size-5" /></a>; })}</p>
          <p className="flex gap-4">{(["about", "privacy"] as const).map((k) => <Link key={k} href={`/${k}`} className="hover:text-foreground">{t(`footer.${k}`)}</Link>)}</p></div>
        <nav className="grid grid-cols-2 gap-x-14 gap-y-6 sm:grid-cols-3">
          {([["learn", ["learn"]], ["industry", ["paths", "interview", "insights"]], ["library", ["glossary", "tools", "reading", "history", "skills", "agents"]]] as const).map(([g, keys]) => <div key={g}><p className="mb-2 font-medium text-foreground">{t(`nav.groups.${g}`)}</p><ul className="space-y-1.5">{keys.map((k) => <li key={k}><Link href={`/${k}`} className="hover:text-foreground">{t(k === "learn" ? "map.title" : `nav.${k}`)}</Link></li>)}{g === "library" ? <li><a href="/llms.txt" className="font-mono text-xs hover:text-foreground">llms.txt</a></li> : null}</ul></div>)}
        </nav>
      </div>
    </footer>
  );
}
