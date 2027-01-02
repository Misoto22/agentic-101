import type { LocalSkill } from "@/content";
import { Icon } from "@/components/icons";

/** The folder of the skill, file by file, in plain words. */
export function Inside({ inside, slug }: { inside: LocalSkill["inside"]; slug: string }) {
  return (
    <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[1.4fr_1fr]">
      <div className="panel overflow-hidden"><p className="flex items-center gap-2.5 border-b border-border px-5 py-3 font-mono text-sm"><Icon name="folder" weight="fill" className="size-5 text-data" />{slug}/</p>
        <ul>{inside.files.map((f) => <li key={f.name} className="grid gap-x-6 gap-y-1 px-5 py-4 not-first:border-t not-first:border-border sm:grid-cols-[16rem_1fr]"><code className="text-sm leading-7 font-medium wrap-anywhere">{f.name}</code><span className="text-muted">{f.text}</span></li>)}</ul></div>
      <figure className="self-center"><blockquote className="text-2xl leading-snug font-semibold text-balance sm:text-3xl">{inside.rule}</blockquote><figcaption className="mt-4 text-muted">{inside.why}</figcaption></figure>
    </div>
  );
}
