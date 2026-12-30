"use client";
import { Button } from "@heroui/react";
import { buttonVariants } from "@heroui/styles";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { type CSSProperties, useMemo, useState } from "react";
import { Icon } from "@/components/icons";
import { Steady } from "@/components/player";
import type { Orb, Recipe } from "@/content";
import type { OrbId } from "@/content/orbs";
import { maxPicks, pack, rank, sizes } from "@/lib/orbs";
import { cn } from "@/lib/utils";
import { Picture } from "@/components/picture";
import { orbImage } from "@/lib/picture";
import { useStill } from "@/lib/still";

/** Everything on the stage is measured in hundredths of its width: once for wide screens, once for phones. */
const wide = { middle: [50, 21], big: 8.6, small: 5.4 }, phone = { middle: [50, 73], big: 19.5, small: 15 };
const rest = (side: Orb["side"], i: number) => ({ wide: [side === "can" ? 5 : 95, 9.5 + i * 7], phone: [10 + i * 20, side === "can" ? 17 : 124] });
const at = (w: readonly number[], p: readonly number[], d?: [number, number]) => ({ "--x": w[0], "--y": w[1], "--tx": p[0], "--ty": p[1], ...(d && { "--d": d[0], "--td": d[1] }) }) as CSSProperties;

/** Abilities on one side, passions on the other. Chosen orbs fly to the middle and join; the mix points to a role. */
export function OrbMix({ orbs, recipes }: { orbs: Orb[]; recipes: Recipe[] }) {
  const t = useTranslations("paths"), still = useStill(), [picked, setPicked] = useState<OrbId[]>(() => recipes.find((r) => r.id === "product")!.made.slice(0, 3));
  const label = (id: OrbId) => orbs.find((o) => o.id === id)!.label, full = picked.length === maxPicks, order = rank(picked), best = recipes.find((r) => r.id === order[0]?.id), second = order[1]?.score > 0.4 ? recipes.find((r) => r.id === order[1].id) : undefined;
  const group = useMemo(() => { const n = picked.length, r = sizes.slice(0, n); return { wide: pack(r.map((s) => s * wide.big)), phone: pack(r.map((s) => s * phone.big)) }; }, [picked.length]);
  const toggle = (id: OrbId) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length < maxPicks ? [...p, id] : p));
  const answer = (r: Recipe, near?: Recipe) => { const more = r.made.filter((m) => !picked.includes(m)); return (
    <div className="grid items-center gap-x-10 gap-y-5 md:grid-cols-[1.3fr_1fr_auto]">
      <div><p className="text-sm text-muted">{t("closest")}</p><p className="mt-0.5 flex items-center gap-2.5 text-2xl font-semibold tracking-tight"><Icon name={r.icon} weight="fill" className="size-6 shrink-0 text-accent" />{r.name}</p><p className="mt-1.5 text-muted">{r.why}</p></div>
      <div className="text-sm"><p className="text-muted">{more.length ? t("more") : t("whole")}</p><ul className="mt-1.5 flex min-h-6 flex-wrap gap-x-4 gap-y-1.5 font-medium">{more.map((m) => <li key={m} className="flex items-center gap-1.5"><span aria-hidden className="size-3 rounded-full" style={{ background: `var(--orb-${m})` }} />{label(m)}</li>)}</ul><p className="mt-2 min-h-5 text-muted">{near ? t("also", { name: near.name }) : null}</p></div>
      <a href={`#${r.id}`} className={cn(buttonVariants({ variant: "primary" }), "w-max")}>{t("see")}</a>
    </div>); };
  return (
    <div className="mt-6 overflow-clip rounded-panel border border-(--panel-line)">
      <div className="orb-stage blueprint">
        {(["can", "love"] as const).map((side) => <p key={side} className={cn("absolute inset-x-0 text-center text-sm font-semibold md:inset-x-auto md:top-[7%] md:bottom-auto", side === "can" ? "top-[3%] md:left-[2.6%]" : "bottom-[1.5%] md:right-[2.6%]")}>{t(side)}</p>)}
        {!picked.length ? <p className="at text-center text-muted" style={at(wide.middle, phone.middle, [30, 70])}>{t("empty")}</p> : null}
        {orbs.map((o) => {
          const i = orbs.filter((x) => x.side === o.side).indexOf(o), home = rest(o.side, i), n = picked.indexOf(o.id), on = n >= 0, w = group.wide[n], p = group.phone[n];
          const place = on ? at([wide.middle[0] + w.x, wide.middle[1] + w.y], [phone.middle[0] + p.x, phone.middle[1] + p.y], [w.r * 2, p.r * 2]) : at(home.wide, home.phone, [wide.small, phone.small]);
          return [
            <span key={`${o.id}-home`} aria-hidden className="at aspect-square rounded-full border border-dashed border-muted/50" style={at(home.wide, home.phone, [wide.small, phone.small])} />,
            <span key={`${o.id}-name`} aria-hidden onClick={() => toggle(o.id)} className={cn("at flex cursor-pointer justify-center text-xs font-medium whitespace-nowrap transition-colors md:text-sm", o.side === "can" ? "md:justify-start" : "md:justify-end", (on || full) && "text-muted")} style={at([o.side === "can" ? 14 : 86, home.wide[1]], [home.phone[0], home.phone[1] + 9.5], [12, 20])}>{o.label}</span>,
            <button key={o.id} type="button" aria-label={o.label} aria-pressed={on} disabled={full && !on} onClick={() => toggle(o.id)} className={cn("at orb cursor-pointer outline-offset-4 disabled:cursor-not-allowed disabled:opacity-40", on && "z-10")} style={{ ...place,} as CSSProperties}>
              <Picture {...orbImage(o.id, "10rem")} alt="" draggable={false} className="size-full" />{on ? <motion.span initial={still ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45, duration: 0.4 }} className="absolute bottom-[7%] left-1/2 -translate-x-1/2 rounded-full bg-background/92 px-3 py-1 text-sm leading-tight font-semibold whitespace-nowrap text-foreground shadow-(--sticker-shadow)">{o.label}</motion.span> : null}
            </button>,
          ]; })}
      </div>
      <div className="border-t border-(--panel-line) bg-surface-secondary p-5 sm:p-6" aria-live="polite">
        <Steady className="items-center" all={recipes.map((r) => answer(r, r))}>{best ? <motion.div key={best.id} initial={still ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>{answer(best, second)}</motion.div> : <p className="text-muted">{t("empty")}</p>}</Steady>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-(--panel-line) p-5 sm:px-6"><p className="w-full text-sm text-muted">{t("examples")}</p>
        <ul className="flex flex-1 flex-wrap gap-2">{recipes.map((r) => { const on = r.made.every((m, i) => picked[i] === m); return <li key={r.id}><button type="button" aria-pressed={on} onClick={() => setPicked(r.made)} className={cn("flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors", on ? "border-accent bg-accent/8 text-link" : "border-border hover:border-foreground/40")}><Icon name={r.icon} className="size-4.5" />{r.name}</button></li>; })}</ul>
        <Button size="sm" variant="ghost" isDisabled={!picked.length} onPress={() => setPicked([])}>{t("clear")}</Button>
      </div>
      <p className="px-5 pb-5 text-sm text-muted sm:px-6">{t("note")}</p>
    </div>
  );
}
