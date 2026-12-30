import { asChoices, letter } from "@/lib/quiz";
import type { Block, LessonBody, Scene } from "./types";
import type { Localized } from "@/lib/localize";
import type { getLesson } from "./index";

const cell = (s: string) => s.replaceAll("|", "\\|").replaceAll("\n", " ");
const card = (c: NonNullable<Localized<Scene>["steps"][number]["card"]>) => [`   ${c.title}`, ...(c.chat ?? []).map((x) => `   > ${x.text}`), ...(c.rows ?? []).map((x) => `   - ${x.name}: ${x.value}`), ...(c.bars ?? []).map((x) => `   - ${x.name}: ${x.shown}`), ...(c.table ? [`   - ${c.table.head.join(" | ")}`, ...c.table.rows.map((r) => `   - ${r.cells.join(" | ")}`)] : []), ...(c.verdict ? [`   - ${c.verdict.text}`] : [])].join("\n");
/** The same content without pictures: animations become numbered steps with their data. */
export function block(b: Localized<Block>): string {
  switch (b.type) {
    case "p": return b.text;
    case "list": return b.items.map((x, i) => `${b.ordered ? `${i + 1}.` : "-"} ${x}`).join("\n");
    case "code": return `${b.title}\n\n\`\`\`${b.lang}\n${b.code}\n\`\`\``;
    case "note": return `> **${b.title}** ${b.text}`;
    case "table": return [`| ${b.head.map(cell).join(" | ")} |`, `|${b.head.map(() => " --- |").join("")}`, ...b.rows.map((r) => `| ${r.map(cell).join(" | ")} |`)].join("\n");
    case "terms": return b.items.map((x) => `- **${x.term}**: ${x.text}`).join("\n");
    case "scene": return `**${b.scene.title}**\n\n${b.scene.steps.map((s, i) => `${i + 1}. **${s.title}** ${s.text}${s.panel ? `\n\n   ${s.panel.title}\n\n   \`\`\`\n${s.panel.code.split("\n").map((l) => `   ${l}`).join("\n")}\n   \`\`\`` : ""}${s.card ? `\n\n${card(s.card)}` : ""}`).join("\n")}`;
    case "sorter": return `${b.data.prompt}\n\n${b.data.items.map((x) => `- ${x.label} → **${b.data.bins.find((y) => y.id === x.bin)?.label}**. ${x.why}`).join("\n")}`;
    case "parts": return b.data.parts.map((x) => `- **${x.label}**: ${x.does} / ${x.without}`).join("\n");
    case "tokens": return b.data.prompts.map((x) => `- "${x.text}" → ${x.options.map((o) => o.token).join(", ")}`).join("\n");
    case "context": return b.data.segments.map((x) => `- ${x.label}: ${x.base}k + ${x.perTurn}k / turn`).join("\n");
    case "story": return b.data.steps.map((x, i) => `${i + 1}. **${x.title}** ${x.text}${x.log ? ` (\`${x.log}\`)` : ""}`).join("\n");
    case "reread": return `**${b.data.title}**\n\n${b.data.steps.map((s, i) => `${i + 1}. **${s.title}** ${s.text}`).join("\n")}\n\n${b.data.pieces.map((x) => `- ${x.label}: ${x.k}k`).join("\n")}`;
    case "trials": return `**${b.data.title}**\n\n${b.data.steps.map((s, i) => `${i + 1}. **${s.title}** ${s.text}`).join("\n")}\n\n${b.data.tasks.map((x) => `- ${x.who} (${x.fact}): ${x.ask} ${[...x.runs].filter((r) => r === "1").length}/${x.runs.length}`).join("\n")}`;
    case "chart": return `**${b.data.title}**\n\n${b.data.steps.map((s, i) => `${i + 1}. **${s.title}** ${s.text}\n${s.axis}\n${s.bars.flatMap((x, k) => (x ? [`   - ${b.data.rows[k].label}: ${x.shown}`] : [])).join("\n")}`).join("\n")}`;
    case "gate": return `**${b.data.prompt}**\n\n${b.data.task}\n\n${b.data.tools.map((x) => `- \`${x.id}\`: ${x.label}`).join("\n")}\n\n${b.data.calls.map((x, i) => `${i + 1}. ${x.asks} (\`${x.tool}\`): ${x.ran} / ${x.stopped}`).join("\n")}\n\n${Object.values(b.data.ends).map((x) => `- **${x.title}** ${x.text}`).join("\n")}`;
    case "fold": return `**${b.title}**\n\n${b.blocks.map(block).join("\n\n")}`;
    case "vectors": return b.data.docs.map((x) => `- ${x.label}`).join("\n");
    case "benchmarks": return "Data: /api/benchmarks.json";
  }
}
export function lessonMarkdown(l: NonNullable<ReturnType<typeof getLesson>>): string {
  const head = `# ${l.no} ${l.meta.title}\n\n${l.meta.question}`, b = l.body as Localized<LessonBody> | null;
  if (!b) return head;
  return [head, `**${b.essence}**`, ...(l.origin ? [`> **${l.origin.word}** ${l.origin.was} → ${l.origin.now}`] : []), ...b.sections.map((s) => `## ${s.title}\n\n${s.blocks.map(block).join("\n\n")}`), `## Tools\n\n${b.tools.map((t) => `- [${t.name}](${t.url}): ${t.text}`).join("\n")}`, `## Quiz\n\n${b.quiz.map((q, i) => { const { options, right } = asChoices(q, ["True", "False"]); return `${i + 1}. ${q.q}\n${options.map((o, k) => `   - ${letter(k)}. ${o}`).join("\n")}\n   Answer: ${right.map(letter).join(", ")}. ${q.why}`; }).join("\n")}`, `## Sources\n\n${b.sources.map((s) => `- [${s.label}](${s.url})`).join("\n")}`].join("\n\n") + "\n";
}
