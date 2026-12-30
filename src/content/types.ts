import type { IconName } from "@/components/icons";
import type { Localized, Text } from "@/lib/localize";
export type { Text };

/** Colour carries meaning everywhere: model, harness, tool (outside world), human, data. */
export type Tone = "model" | "harness" | "tool" | "human" | "data" | "neutral";

/** One moving picture. Nodes sit on a grid (max 5 columns by 3 rows; on phones it is turned sideways). */
export type Scene = {
  title: Text;
  cols: number;
  rows: number;
  nodes: { id: string; label: Text; icon: IconName; tone: Tone; col: number; row: number }[];
  edges: [string, string][];
  steps: {
    title: Text;
    text: Text;
    /** Nodes lit in this step. */
    on: string[];
    /** Things that travel along an edge in this step. */
    flow?: Flow[];
    /** What the data really looks like at this moment. */
    panel?: { title: Text; code: Text | string };
    /** The same as a picture: a chat, a filled-in form or a reply. Prefer it to `panel` where the exact format is not the point. */
    card?: SceneCard;
  }[];
};
/** Things travel one after another. `together` starts one at the same moment as the one before it; `bad` marks a failure. */
export type Flow = { from: string; to: string; label: Text; together?: true; bad?: true };
export type SceneCard = { title: Text; by: Tone; chat?: { by: "human" | "model"; /** Named where it is not simply the reader and the model. */ who?: Text; text: Text }[]; rows?: { name: Text; value: Text; mark?: "bad" | "good" }[]; verdict?: { good: boolean; text: Text }; table?: { head: Text[]; rows: { cells: Text[]; mark?: "bad" | "good" }[] }; bars?: { name: Text; value: number; shown: Text; mark?: "bad" | "good" }[] };
/** Every call reads the whole pile again. `k` is thousands of tokens; `mine` marks the reader's own words. */
export type RereadData = { title: Text; pieces: { label: Text; k: number; tone: Tone; call: number; mine?: true }[]; steps: { title: Text; text: Text; call: number; find?: true }[] };
/** One task per customer, tried many times. `runs` has 1 for a trial that ended as it should and 0 for one that did not. */
export type TrialsData = { title: Text; tasks: { who: Text; ask: Text; fact: Text; refund: boolean; runs: string }[]; steps: { title: Text; text: Text; shown: number; rates?: true }[] };
/** Bars on one scale. Each step gives every row a bar, or null where there is nothing yet. A bar with a `from` is a stretch of time. */
export type ChartData = { title: Text; note?: Text; rows: { label: Text; sub?: Text; tone: Tone }[]; steps: { title: Text; text: Text; axis: Text; max: number; bars: ({ from?: number; to: number; shown: Text; mark?: "bad" | "good" } | null)[]; limit?: { at: number; label: Text } }[] };
export type SorterData = { prompt: Text; bins: { id: string; label: Text; tone: Tone }[]; items: { label: Text; bin: string; why: Text; brand?: string; icon?: IconName }[] };
export type TokenData = { prompts: { text: Text; options: { token: Text; weight: number }[] }[] };
export type ContextData = { limit: number; segments: { id: string; label: Text; tone: Tone; base: number; perTurn: number; compactTo?: number }[] };
export type PartsData = { center: Text; parts: { id: string; icon: IconName; label: Text; does: Text; without: Text }[] };
export type VectorData = { docs: { label: Text; x: number; y: number }[]; queries: { label: Text; x: number; y: number }[] };

export type GateRule = "allow" | "ask" | "deny";
/** The reader sets a rule for each tool; then a fooled agent makes these calls in order. `trap` marks what the hidden order wants: the data has left once every trap call ran. */
export type GateData = {
  prompt: Text; task: Text; tools: { id: string; label: Text; icon: IconName }[];
  calls: { tool: string; asks: Text; /** Shown with the question, when the rule is to ask. */ detail: Text; ran: Text; stopped: Text; trap?: true }[];
  ends: Record<"leak" | "near" | "stuck" | "good", { title: Text; text: Text }>;
};

export type StoryPlace = "hall" | "door" | "kitchen" | "stove" | "store";
/** One order in a restaurant, next to the same order in an app. */
export type StoryData = {
  item: Text; stock: { name: Text; left: number }[]; rooms: { id: "hall" | "kitchen" | "store"; label: Text; means: Text }[];
  steps: { chip: Text; title: Text; text: Text; room: "hall" | "kitchen" | "store"; waiter: StoryPlace; cook: StoryPlace; carry?: { by: "waiter" | "cook"; model: string }; say?: { by: "guest" | "waiter" | "cook"; text: Text }; served?: boolean; page: "ready" | "waiting" | "done"; log?: Text; left: number }[];
};

/** `bash` is commands to run. `console` is a terminal with `$ ` before each command and output below it. `text` has no language: a prompt, a log, a folder tree. */
export type CodeLang = "python" | "typescript" | "json" | "bash" | "markdown" | "console" | "text";
export type Block =
  | { type: "p"; text: Text }
  | { type: "list"; ordered?: boolean; items: Text[] }
  | { type: "code"; lang: CodeLang; title: Text; code: string }
  | { type: "note"; tone: "key" | "warn" | "example"; title: Text; text: Text }
  | { type: "table"; head: Text[]; rows: Text[][] }
  | { type: "terms"; items: { term: Text; icon?: IconName; text: Text }[] }
  | { type: "scene"; scene: Scene }
  | { type: "sorter"; data: SorterData }
  | { type: "tokens"; data: TokenData }
  | { type: "context"; data: ContextData }
  | { type: "parts"; data: PartsData }
  | { type: "vectors"; data: VectorData }
  | { type: "story"; data: StoryData }
  | { type: "reread"; data: RereadData }
  | { type: "trials"; data: TrialsData }
  | { type: "chart"; data: ChartData }
  | { type: "gate"; data: GateData }
  /** Closed until the reader opens it: code that only some readers want. */
  | { type: "fold"; title: Text; blocks: Block[] }
  | { type: "benchmarks" };

/** Section kinds fix the reading order: idea, how it works, example, practice, tools. */
export type SectionKind = "idea" | "mechanism" | "example" | "practice" | "tools";
export type Section = { id: string; kind: SectionKind; title: Text; blocks: Block[]; /** A first-time reader may skip it. */ advanced?: true };
/** `answer` decides the kind of question: an index is one choice, a list of indexes is several, and a boolean is true or false (no options). */
/** `miss` tells a reader why the wrong option they picked does not hold, without giving the answer away. Every wrong option has one. */
export type QuizItem = { q: Text; options: Text[]; answer: number | number[]; miss: Record<number, Text>; why: Text } | { q: Text; answer: boolean; why: Text };
export type LessonBody = {
  /** The one sentence to remember. */
  essence: Text;
  sections: Section[];
  /** What to build it with, once the idea is clear. `brand` is an id in icon-ids.json when there is one. */
  tools: { name: string; brand?: string; url: string; text: Text }[];
  quiz: QuizItem[];
  sources: { label: string; url: string }[];
};
export type LessonMeta = { slug: string; part: string; icon: IconName; minutes: number; title: Text; question: Text; concept?: string; /** Basics lessons this one leans on. */ needs?: string[]; /** A first-time reader may skip the whole lesson. */ advanced?: true };
export type LocalLesson = Localized<LessonMeta & LessonBody>;
