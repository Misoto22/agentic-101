import { execFileSync } from "node:child_process";
import { blockLines } from "./block-lines";
import { data } from "./jobs";

/** The files that hold what a page says. Pages made of interface text alone have no date. */
const sources: Record<string, string[]> = {
  "/learn": ["src/content/course.ts"],
  "/paths": ["src/content/paths.ts", "src/content/orbs.ts", "src/data/paths.json"],
  "/interview": ["src/content/interview.ts"],
  "/history": ["src/content/history.ts", "src/content/division.ts"],
  "/tools": ["src/content/tool-map.ts"],
  "/reading": ["src/data/reading.json"],
  "/skills": ["src/content/skills.ts"],
  "/glossary": ["src/content/glossary.ts"],
};
/** Files that hold every interview question. Each question has the dates of its own lines in them. */
const questionFiles = ["src/content/interview.ts", "src/content/interview-cases.ts"];
type Dates = { published: string; modified: string };
const day = (iso: string) => new Date(iso).toISOString().slice(0, 10);
const git = (...args: string[]) => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 1 << 26 });
let known: Map<string, Dates> | undefined;
const questions = new Map<string, Dates | undefined>();
/** First and last commit of every content file. Empty when Git or its full history is missing: no date is better than a wrong one. */
function history() {
  if (known) return known;
  known = new Map();
  try {
    if (git("rev-parse", "--is-shallow-repository").trim() !== "false") return known;
    let date = "";
    // Newest first, so the first date seen for a file is its last change.
    for (const line of git("log", "--format=@%cI", "--name-only", "--", "src/content", "src/data").split("\n")) {
      if (line.startsWith("@")) date = day(line.slice(1));
      else if (line) known.set(line, { published: date, modified: known.get(line)?.modified ?? date });
    }
  } catch { known.clear(); }
  return known;
}
/** First and last commit of the lines that hold one question. The lines are those of the last commit, because Git counts from there. */
function questionDates(slug: string): Dates | undefined {
  if (!history().size) return undefined;
  if (!questions.has(slug)) {
    const days = questionFiles.flatMap((f) => { const lines = blockLines(git("show", `HEAD:./${f}`), slug); return lines ? git("log", "-s", "--format=%cI", `-L${lines.join(",")}:${f}`).trim().split("\n").map(day) : []; }).sort();
    questions.set(slug, days.length ? { published: days[0], modified: days.at(-1)! } : undefined);
  }
  return questions.get(slug);
}
/** When the content of a page first appeared and last changed, as YYYY-MM-DD. */
export function datesOf(path: string): Dates | undefined {
  if (path.startsWith("/insights")) return { published: data.collected, modified: data.collected };
  const question = path.match(/^\/interview\/(.+)$/)?.[1];
  if (question) return questionDates(question);
  const lesson = path.match(/^\/learn\/(.+)$/)?.[1], found = (lesson ? [`src/content/lessons/${lesson}.ts`] : sources[path.replace(/^\/skills\/.+/, "/skills")] ?? []).flatMap((f) => history().get(f) ?? []);
  return found.length ? { published: found.map((d) => d.published).sort()[0], modified: found.map((d) => d.modified).sort().at(-1)! } : undefined;
}
