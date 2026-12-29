type Item = { options: string[]; answer: number | number[] } | { answer: boolean };
export const letter = (i: number) => String.fromCharCode(65 + i);
/** Every question as a list of choices and the right ones. True-or-false takes its two words from the caller. */
export function asChoices(q: Item, [yes, no]: [string, string]) {
  if (typeof q.answer === "boolean") return { kind: "kindTrue" as const, options: [yes, no], right: [q.answer ? 0 : 1] };
  const { options, answer } = q as Extract<Item, { options: string[] }>;
  return Array.isArray(answer) ? { kind: "kindMany" as const, options, right: answer } : { kind: "kindOne" as const, options, right: [answer] };
}
