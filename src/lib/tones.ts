import type { Tone } from "@/content/types";
/** The CSS variable behind each meaning colour. */
export const toneVar: Record<Tone, string> = { model: "var(--model)", harness: "var(--harness)", tool: "var(--tool)", human: "var(--human)", data: "var(--data)", neutral: "var(--neutral)" };
export const tint = (tone: Tone, pct: number) => `color-mix(in oklab, ${toneVar[tone]} ${pct}%, var(--surface))`;
