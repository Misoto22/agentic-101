import { TechIcon } from "@/components/brand";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/utils";

const marks: Record<string, string> = { "github.com": "github", "www.youtube.com": "youtube", "apps.apple.com": "app-store" };
/** A link to where a project lives, with the mark of that site. Hosts without a mark get a globe. */
export function Source({ url, name, className }: { url: string; name: string; className?: string }) {
  const host = new URL(url).hostname, mark = marks[host];
  return (
    <a href={url} target="_blank" rel="noopener" aria-label={`${name}, ${host.replace("www.", "")}`} className={cn("group/source inline-flex max-w-full items-center gap-2.5 font-semibold", className)}>
      {mark ? <TechIcon id={mark} label={host} className="size-8 rounded-lg" /> : <Icon name="globe" className="size-6 shrink-0" />}
      <span className="min-w-0 underline decoration-current/35 underline-offset-4 wrap-anywhere group-hover/source:decoration-current">{name}</span>
    </a>
  );
}
