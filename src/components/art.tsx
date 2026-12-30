import { Fragment } from "react";
import art from "@/data/art.json";
import { Icon, type IconName } from "@/components/icons";
import { Picture } from "@/components/picture";
import { artImage } from "@/lib/picture";
import { cn } from "@/lib/utils";
type Side = "left" | "right";
const known = art as Record<string, Record<Side, { calm: number; color: string; dark: boolean }>>;
export const plates = ["bg-plate-1", "bg-plate-2", "bg-plate-3", "bg-plate-4", "bg-plate-5"];
/** `id` when it has been drawn, otherwise a picture that also fits. */
export const pick = (id: string, other: string) => (known[id] ? id : other);
export const hasArt = (id?: string) => Boolean(id && known[id]);
/** A picture and its title share a surface only where the picture is mostly one colour. */
const calm = 0.5;
/** The quieter side of a picture. That is where its title goes. */
export const quiet = (id: string): Side => { const k = known[id]; return k ? (k.right.calm > k.left.calm ? "right" : "left") : "left"; };
/** One of our own illustrations. `id` is a lesson slug or a page name. */
export function Art({ id, className, eager }: { id: string; className?: string; eager?: boolean }) {
  return known[id] ? <Picture {...artImage(id)} alt="" fetchPriority={eager ? "high" : undefined} loading={eager ? "eager" : "lazy"} decoding={eager ? "sync" : "async"} className={cn("block size-full object-cover", className)} /> : <span aria-hidden className={cn("block size-full bg-plate-4", className)} />;
}
/**
 * A title that lives inside its illustration. The panel takes the colour found along one edge of the
 * picture, and the picture fades into it there, so words and scene share one surface.
 */
export function ArtHero({ art: id, side = "left", children, className, eager = true, icon = "map", plate = 3, whole }: { /** Shows the picture uncut, for a subject that fills it from top to bottom. */ whole?: boolean; art: string; side?: Side; children: React.ReactNode; className?: string; eager?: boolean; icon?: IconName; plate?: number }) {
  // No picture yet: the same panel in the part's colour, with the lesson's own symbol cropped large.
  if (!known[id]) return <div className={cn("relative isolate overflow-hidden rounded-panel text-plate-ink", plates[plate % plates.length], className)}><Icon name={icon} weight="fill" className={cn("absolute -z-10 opacity-15 max-md:-right-10 max-md:-bottom-10 max-md:size-56", side === "right" ? "md:-bottom-20 md:-left-16 md:size-112" : "md:-right-16 md:-bottom-20 md:size-112")} />{children}</div>;
  const edge = known[id][side], split = edge.calm < calm;
  return (
    <div style={{ background: edge.color }} className={cn("relative isolate overflow-hidden rounded-panel", edge.dark ? "text-white" : "text-plate-ink", className)}>
      <div className={cn("-z-10", whole ? "aspect-[3/2] max-lg:relative lg:absolute lg:inset-y-0 lg:h-full lg:max-w-[52%]" : "max-md:relative max-md:aspect-2/1 md:absolute md:inset-y-0", !split && (whole ? "art-fade art-fade-late" : "art-fade"), whole ? "" : split ? "md:w-[53%]" : "md:w-[60%]", whole ? (side === "left" ? "lg:right-0" : "lg:left-0") : side === "left" ? "md:right-0" : "md:left-0")} data-side={side}><Art id={id} eager={eager} /></div>
      {children}
    </div>
  );
}
/** One colour per part of the course, used for its icon tiles everywhere. */
export const partTone = ["text-data", "text-model", "text-harness", "text-tool", "text-human", "text-data"];
/** The top of a section page. */
export function Banner({ art, title, text, side = "left", whole, children }: { art: string; whole?: boolean; title: React.ReactNode; text: string; side?: Side; children?: React.ReactNode }) {
  return (
    <header><ArtHero art={art} side={side} whole={whole} className={cn("flex flex-col-reverse", whole ? "lg:flex-col lg:justify-center" : "md:flex-col md:justify-center")}>
      <div className={cn("p-6 sm:p-9", whole ? "xl:p-12 lg:min-h-[clamp(15rem,31vw,29rem)] lg:w-[45%] lg:content-center" : "md:min-h-72 md:w-[45%] md:content-center lg:min-h-80 lg:p-12", side === "right" && (whole ? "lg:ml-auto" : "md:ml-auto"))}><h1 className={cn("text-3xl sm:text-4xl", whole ? "xl:text-5xl" : "lg:text-5xl")}>{title}</h1><p className={cn("mt-4 max-w-xl text-lg", whole && "lg:max-xl:text-base")}>{text}</p>{children}</div>
    </ArtHero></header>
  );
}
/** A wide picture drawn for one part of the course. Its empty side is where the title goes. */
export function PartBanner({ id, title, text, no, side, plate, icon, eager }: { id: string; title: React.ReactNode; text: string; no: number; side: "left" | "right"; plate: number; icon: IconName; eager?: boolean }) {
  const art = `part-${id}`, edge = known[art]?.[side];
  return (
    <div style={edge && { background: edge.color }} className={cn("relative isolate overflow-hidden rounded-panel text-plate-ink", edge ? edge.dark && "text-white" : plates[plate % plates.length])}>
      {edge ? <Picture {...artImage(art, "(min-width: 94rem) 90rem, 100vw")} alt="" loading={eager ? "eager" : "lazy"} className={cn("-z-10 block w-full object-cover max-md:aspect-[8/5] md:aspect-[3/1]", side === "left" ? "object-right" : "object-left")} /> : <Icon name={icon} weight="fill" className={cn("absolute -bottom-16 -z-10 size-80 opacity-15", side === "left" ? "-right-6" : "-left-6")} />}
      <div className={cn("p-6 sm:p-8 md:flex md:w-1/2 md:flex-col md:justify-center lg:p-12", edge ? "md:absolute md:inset-y-0" : "md:min-h-72", side === "left" ? "md:left-0" : "md:right-0", side === "right" && !edge && "md:ml-auto")}><h2 id={`h-${id}`} className="flex items-baseline gap-4 text-3xl sm:text-4xl"><span className="tabular-nums opacity-60">{no}</span>{title}</h2><p className="mt-3 max-w-md text-lg">{text}</p></div>
    </div>
  );
}
/** Chinese has no spaces. This marks where a title may break, so a line never ends inside a word such as 项目. */
export const Words = ({ text }: { text: string }) => !/\p{Script=Han}/u.test(text) ? text : <span className="keep-words">{[...new Intl.Segmenter("zh", { granularity: "word" }).segment(text)].map((x, i) => <Fragment key={i}>{i && x.isWordLike && !/^[了着过的地得吗呢吧错]$/.test(x.segment) ? <wbr /> : null}{x.segment}</Fragment>)}</span>;
/** A title that may break after a comma or a list mark, never inside a word such as 后端. */
export const Phrases = ({ text }: { text: string }) => text.split(/(?<=[、，：,] ?)(?=\S)|(?=（)/).map((x, i) => <span key={i} className="inline-block whitespace-pre-wrap">{x}</span>);
