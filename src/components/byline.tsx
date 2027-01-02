import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { datesOf } from "@/lib/dates";
import { author } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Who made a page and when its content last changed: the same facts as in its structured data. */
export function Byline({ path, className }: { path: string; className?: string }) {
  const t = useTranslations("learn"), locale = useLocale(), dates = datesOf(path);
  return (
    <p className={cn("flex flex-wrap gap-x-2 text-sm text-muted", className)}>
      <Link href="/about" className="hover:text-link">{t("by", { name: author.name })}</Link>
      {dates ? <><span aria-hidden>·</span><time dateTime={dates.modified}>{t("updated", { date: new Intl.DateTimeFormat(locale === "en" ? "en-AU" : locale, { dateStyle: "long", timeZone: "UTC" }).format(new Date(dates.modified)) })}</time></> : null}
    </p>
  );
}
