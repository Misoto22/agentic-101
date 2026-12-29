/** A route answers two separate questions: what a reader knows now, and what they want to become. Either may be left open. */
export type Choice = { now?: string; aim?: string };
export type Stop = { slug: string; no: string; title: string; minutes: number };
type Now = { id: string; lessons: string[]; basics: string[]; known: string[] };
type Aim = { id: string; learn: string[]; more: string[] };
/** `lessons` is every lesson, in course order. */
export type PlanOf<N extends Now = Now, A extends Aim = Aim> = { now: N[]; aims: A[]; lessons: Stop[] };

/** The stored form is the chosen ids with a space between, so a link or an older single id still works. */
export function readChoice(plan: PlanOf, text: string | null): Choice { const ids = (text ?? "").split(" "), pick = (l: { id: string }[]) => l.find((x) => ids.includes(x.id))?.id; return { now: pick(plan.now), aim: pick(plan.aims) }; }
export const writeChoice = (c: Choice) => [c.now, c.aim].filter(Boolean).join(" ");

/** With an aim: the aim's lessons, plus the basics this reader still lacks, less what they know. Without one: a first tour for this reader. */
export function compose<N extends Now, A extends Aim>(plan: PlanOf<N, A>, choice: Choice) {
  const now = plan.now.find((x) => x.id === choice.now), aim = plan.aims.find((x) => x.id === choice.aim);
  if (!now && !aim) return undefined;
  const want = new Set(aim ? [...(now?.basics ?? []), ...aim.learn].filter((s) => !now?.known.includes(s)) : []), bySlug = new Map(plan.lessons.map((l) => [l.slug, l]));
  return { id: writeChoice(choice), now, aim, lessons: aim ? plan.lessons.filter((l) => want.has(l.slug)) : now!.lessons.map((s) => bySlug.get(s)!), more: plan.lessons.filter((l) => aim?.more.includes(l.slug)) };
}
