import { RiGithubFill, RiGlobalFill } from "@remixicon/react";
import { useTranslations } from "next-intl";
import { Icon } from "@/components/icons";
import { Picture } from "@/components/picture";
import { Link } from "@/i18n/navigation";
import { artImage } from "@/lib/picture";
import { looks, menu } from "@/lib/menu";
import { author } from "@/lib/site";
import { Mark } from "./header";

const marks = { github: RiGithubFill, website: RiGlobalFill };
/** One scene: the links stand in the sky, and the road runs on into the last line. Both colours are those of the picture. */
export function Footer() {
  const t = useTranslations(), link = "flex items-start gap-2.5 py-1.5 text-lg leading-snug font-medium underline-offset-4 hover:underline";
  return (
    <footer className="relative isolate mt-24 overflow-hidden bg-[#d9e1cc] text-plate-ink lg:mt-32 dark:brightness-[0.86]">
      <div className="mx-auto grid max-w-page gap-x-16 gap-y-10 px-4 pt-12 sm:px-8 lg:min-h-[32rem] lg:grid-cols-[minmax(15rem,1fr)_auto] lg:gap-x-10 lg:pt-16 xl:gap-x-16">
        <p className="flex items-start gap-3 text-2xl font-semibold text-balance sm:text-3xl"><Mark className="mt-0.5 size-8 shrink-0 sm:size-9" />{t("site.tagline")}</p>
        <nav aria-label={t("footer.nav")} className="grid grid-cols-2 content-start gap-x-8 gap-y-9 sm:grid-cols-3 sm:gap-x-14 lg:gap-x-8 xl:gap-x-14">
          {menu.map((g) => <div key={g.id}><p className="mb-2 text-sm text-plate-ink/75">{t(`nav.groups.${g.id}`)}</p><ul>{g.pages.map((k) => <li key={k}><Link href={`/${k}`} className={link}><Icon name={looks[k].icon} weight="fill" className="mt-0.5 size-5 shrink-0 text-plate-ink/75" />{t(`nav.${k}`)}</Link></li>)}</ul></div>)}
        </nav>
      </div>
      <div className="relative -z-10 lg:absolute lg:inset-x-0 lg:bottom-14">
        <div className="relative w-[185%] max-w-none sm:w-full lg:max-w-[84rem]"><span aria-hidden className="absolute bottom-0 left-0 h-[6.9%] w-screen bg-[#62856f]" /><Picture {...artImage("part-words", "(min-width: 84rem) 84rem, (min-width: 40rem) 100vw, 185vw")} alt="" loading="lazy" decoding="async" className="relative block aspect-[3/1] w-full object-cover [mask-image:linear-gradient(to_left,transparent_50%,#000_62%)] max-sm:[mask-image:none]" /></div>
      </div>
      <div className="-mt-px bg-[#62856f] text-black">
        <div className="mx-auto flex min-h-14 max-w-page flex-wrap items-center justify-between gap-x-8 gap-y-1 px-4 py-2 text-sm sm:px-8"><p>{t("footer.data")}</p>
          <p className="flex gap-4">{(["about", "privacy"] as const).map((k) => <Link key={k} href={`/${k}`} className="py-2 underline-offset-4 hover:underline">{t(`footer.${k}`)}</Link>)}</p>
          <p className="flex items-center gap-1">{t("footer.by", { name: author.name })}{author.links.map((l) => { const Glyph = marks[l.id]; return <a key={l.id} href={l.url} rel="me noopener" target="_blank" aria-label={t(`footer.${l.id}`)} title={t(`footer.${l.id}`)} className="grid size-10 place-items-center rounded-full transition-colors hover:bg-white/25"><Glyph aria-hidden className="size-5" /></a>; })}</p></div>
      </div>
    </footer>
  );
}
