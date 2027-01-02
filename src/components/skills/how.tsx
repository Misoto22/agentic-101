import type { LocalSkill } from "@/content";
import { TechIcon } from "@/components/brand";
import { Icon } from "@/components/icons";
import { Source } from "@/components/skills/source";
import { cn } from "@/lib/utils";

type How = LocalSkill["how"];
type Of<K extends How["kind"]> = Extract<How, { kind: K }>;
const label = "text-sm font-medium opacity-75";

/** Everything that the search found, as one square each. Few are opened, and one answer is left. */
function Funnel({ how }: { how: Of<"funnel"> }) {
  const all = how.piles.flatMap((p, n) => Array.from({ length: p.count }, () => n));
  return (
    <div className="grid gap-8 rounded-panel bg-plate-1 p-6 text-plate-ink sm:p-9 lg:grid-cols-[1.15fr_1fr_1fr] lg:gap-12">
      <div><p className="text-5xl font-semibold tabular-nums">{all.length}</p><p className="mt-1 text-lg font-semibold">{how.found}</p>
        <div aria-hidden className="mt-5 flex flex-wrap gap-1.5">{all.map((n, i) => <span key={i} className={cn("size-3.5 rounded-[3px]", i < how.opened.length ? "bg-plate-ink" : n ? "border-2 border-plate-ink/45" : "bg-plate-ink/25")} />)}</div>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">{how.piles.map((p) => <li key={p.name} className="flex items-center gap-2"><TechIcon id={p.brand} label={p.name} className="size-7 rounded-md" />{p.name} {p.count}</li>)}</ul></div>
      <div><p className="text-5xl font-semibold tabular-nums">{how.opened.length}</p><p className="mt-1 text-lg font-semibold">{how.read}</p>
        <ul className="mt-5 divide-y divide-plate-ink/20">{how.opened.map((x) => <li key={x.name} className="py-2.5"><Source url={x.url} name={x.name} /><span className="mt-1 block text-sm">{x.note}</span></li>)}</ul></div>
      <div><p className="text-5xl font-semibold tabular-nums">1</p><p className="mt-1 text-lg font-semibold">{how.one}</p>
        <ul className="mt-5 space-y-2">{how.answers.map((x, i) => <li key={x} className={cn("rounded-xl px-4 py-2.5", i === how.picked ? "bg-plate-ink font-semibold text-plate-1" : "border border-plate-ink/25")}>{x}</li>)}</ul></div>
    </div>
  );
}
/** Four stops on one road. After each the reader may leave it. */
function Road({ how }: { how: Of<"road"> }) {
  return (
    <div className="rounded-panel bg-plate-4 p-6 text-plate-ink sm:p-9">
      <ol className="grid gap-y-9 lg:grid-cols-4">{how.stops.map((x, i) => (
        <li key={x.title} className="relative pl-16 lg:pt-16 lg:pr-8 lg:pl-0">
          {i < how.stops.length - 1 && <span aria-hidden className="absolute border-plate-ink max-lg:top-12 max-lg:-bottom-9 max-lg:left-6 max-lg:border-l-3 max-lg:border-dotted lg:top-6 lg:right-0 lg:left-12 lg:border-t-3 lg:border-dotted" />}
          <span className="absolute top-0 left-0 grid size-12 place-items-center rounded-full bg-plate-ink text-xl font-semibold text-plate-4">{i + 1}</span>
          <h3 className="text-xl font-semibold">{x.title}</h3><p className="mt-1.5">{x.text}</p>
          <p className="mt-4 flex items-start gap-2 text-sm"><Icon name="file" weight="fill" className="mt-0.5 size-4 shrink-0" />{x.leaves}</p></li>))}</ol>
      <p className="mt-9 flex items-center gap-3 border-t border-plate-ink/25 pt-5 text-lg font-semibold"><Icon name="hand" weight="fill" className="size-6 shrink-0" />{how.stop}</p>
    </div>
  );
}
/** Work that runs at the same time, and one fact that every part reads from one place. */
function Waves({ how }: { how: Of<"waves"> }) {
  const tones = ["bg-plate-1", "bg-plate-3", "bg-plate-4", "bg-plate-5"], starts = ["col-start-1", "col-start-2", "col-start-3"], spans = ["", "col-span-1", "col-span-2", "col-span-3"];
  return (
    <div className="grid gap-5 lg:grid-cols-[1.7fr_1fr]">
      <div className="rounded-panel bg-plate-ink p-6 text-white sm:p-9"><ol className="grid grid-cols-3 gap-2">{how.waves.map((w, i) => <li key={w} className="text-sm sm:text-base"><span className="block text-3xl font-semibold tabular-nums">{i + 1}</span>{w}</li>)}</ol>
        <ul className="mt-6 grid grid-cols-3 gap-2">{how.lanes.map((l, i) => <li key={l.name} className={cn("rounded-xl px-3 py-2.5 text-sm font-semibold text-plate-ink sm:px-4 sm:text-base", tones[i % tones.length], starts[l.from], spans[l.long])}>{l.name}</li>)}</ul></div>
      <div className="flex flex-col rounded-panel bg-plate-5 p-6 text-plate-ink sm:p-9"><p className={label}>{how.fact.name}</p><p className="mt-1 text-4xl font-semibold tabular-nums">{how.fact.value}</p>
        <ul className="my-6 space-y-2">{how.fact.uses.map((u) => <li key={u} className="flex items-center gap-3"><Icon name="right" weight="bold" className="size-4 shrink-0" />{u}</li>)}</ul><p className="mt-auto text-lg font-semibold text-balance">{how.fact.rule}</p></div>
    </div>
  );
}
/** The same facts read from each place. What disagrees is crossed. */
function Facts({ how }: { how: Of<"facts"> }) {
  return (
    <div className="rounded-panel bg-plate-2 p-6 text-plate-ink sm:p-9"><p className="max-w-measure text-lg">{how.about}</p>
      <ul className="mt-6 divide-y divide-plate-ink/25 border-t border-plate-ink/25">{how.facts.map((f) => (
        <li key={f.name} className="grid gap-x-8 gap-y-3 py-5 sm:grid-cols-[1fr_2fr] sm:items-center"><div><h3 className="text-xl font-semibold">{f.name}</h3></div>
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5">{f.places.map((p, i) => [i ? <span key="x" aria-label={how.differ} role="img" className="text-3xl font-semibold">≠</span> : null, <div key={p.where} className="rounded-2xl bg-white/55 px-4 py-3"><p className="text-sm">{p.where}</p><p className="text-lg leading-snug font-semibold wrap-anywhere sm:text-xl">{p.value}</p></div>])}</div></li>))}</ul></div>
  );
}
/** What works, what has to be added and what something else can do. */
function Trays({ how }: { how: Of<"trays"> }) {
  const tones = ["bg-plate-3", "bg-plate-5", "bg-plate-1"];
  // Long lists get half the width and two columns. What is left goes below them.
  const long = how.trays.some((x) => x.items.length > 4), wide = (n: number) => long && n === how.trays.length - 1;
  return <div className={cn("grid gap-5", long ? "lg:grid-cols-2" : "lg:grid-cols-3")}>{how.trays.map((x, n) => (
    <div key={x.title} className={cn("rounded-panel p-6 text-plate-ink sm:p-8", tones[n], wide(n) && "lg:col-span-2")}><h3 className="text-2xl font-semibold">{x.title}</h3><p className="mt-1">{x.text}</p>
      <ul className={long ? cn("mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2", wide(n) && "lg:grid-cols-3") : "mt-5 divide-y divide-plate-ink/20"}>{x.items.map((i) => <li key={i.name} className="flex items-center gap-4 py-3">{i.icon ? <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/45"><Icon name={i.icon} weight="fill" className="size-6" /></span> : <TechIcon id={i.brand} label={i.name} className="size-11 rounded-xl" />}<span><span className="block text-lg leading-snug font-semibold">{i.name}</span><span className="block">{i.note}</span></span></li>)}</ul></div>))}</div>;
}
/** The questions that the skill has to answer from the code before it may write. */
function Questions({ how }: { how: Of<"questions"> }) {
  const tones = ["bg-plate-4", "bg-plate-1", "bg-plate-3"];
  return <ol className="grid gap-5 lg:grid-cols-3">{how.items.map((x, n) => <li key={x.title} className={cn("flex flex-col rounded-panel p-6 text-plate-ink sm:p-8", tones[n])}><h3 className="text-2xl leading-snug font-semibold text-balance">{x.title}</h3><p className="mt-3 mb-6">{x.text}</p><p className="mt-auto border-t border-plate-ink/25 pt-4 font-semibold">{x.found}</p></li>)}</ol>;
}
/** How the candidates did, each on the same scale from zero. */
function Scores({ how }: { how: Of<"scores"> }) {
  return (
    <div className="rounded-panel bg-plate-4 p-6 text-plate-ink sm:p-9"><p className={cn(label, "mb-5 text-right")}>{how.unit}</p>
      <ol className="space-y-4">{how.rows.map((x) => <li key={x.name} className={cn("grid items-center gap-x-6 gap-y-1.5 sm:grid-cols-[19rem_1fr]", x.mark === "pick" && "font-semibold")}>{x.url ? <Source url={x.url} name={x.name} className={cn(x.mark !== "pick" && "font-normal")} /> : <span>{x.name}</span>}<span className="flex items-center gap-4"><span aria-hidden className="h-7 flex-1"><span style={{ width: `${(x.score / how.of) * 100}%` }} className={cn("block h-full rounded-lg", x.mark === "pick" ? "bg-plate-ink" : x.mark === "none" ? "border-2 border-plate-ink/60" : "bg-plate-ink/30")} /></span><span className="w-11 text-right text-lg tabular-nums">{x.score.toFixed(1)}</span></span></li>)}</ol>
      <p className="mt-7 max-w-measure border-t border-plate-ink/25 pt-5 text-sm">{how.note}</p></div>
  );
}
/** One picture per skill: what Claude does while it follows it. */
export function HowItWorks({ how }: { how: How }) {
  switch (how.kind) {
    case "funnel": return <Funnel how={how} />;
    case "road": return <Road how={how} />;
    case "waves": return <Waves how={how} />;
    case "facts": return <Facts how={how} />;
    case "trays": return <Trays how={how} />;
    case "scores": return <Scores how={how} />;
    case "questions": return <Questions how={how} />;
  }
}
