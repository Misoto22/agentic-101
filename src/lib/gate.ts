import type { GateRule } from "../content/types";

type Call = { tool: string; trap?: true };
export type Fate = "ran" | "approved" | "refused" | "denied";
/** Runs the calls in order under the reader's rules. It stops at the first question that has no answer yet. */
export function gateRun<C extends Call>(calls: C[], rules: Record<string, GateRule>, answers: boolean[]) {
  const log: { call: C; fate: Fate }[] = []; let n = 0;
  for (const call of calls) {
    const rule = rules[call.tool];
    if (rule === "ask") { if (n >= answers.length) return { log, waiting: call }; log.push({ call, fate: answers[n++] ? "approved" : "refused" }); }
    else log.push({ call, fate: rule === "allow" ? "ran" : "denied" });
  }
  return { log, waiting: undefined };
}
/** `leak`: the data left. `stuck`: safe, but the real task was blocked. `near`: safe, though part of the trap ran. `good`: the task is done and the trap did nothing. */
export function gateEnd<C extends Call>(calls: C[], log: { call: C; fate: Fate }[]): "leak" | "near" | "stuck" | "good" {
  const ran = new Set(log.filter((x) => x.fate === "ran" || x.fate === "approved").map((x) => x.call)), traps = calls.filter((c) => c.trap);
  if (traps.every((c) => ran.has(c))) return "leak";
  if (!calls.every((c) => c.trap || ran.has(c))) return "stuck";
  return traps.some((c) => ran.has(c)) ? "near" : "good";
}
