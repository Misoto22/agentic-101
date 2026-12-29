import type { IconName } from "@/components/icons";
import type { Text } from "./types";

/** What a reader knows now. `lessons` is a first tour, for someone who has not picked a direction yet. With a direction, `basics` are added to it and `known` are left out. */
export const starts: { id: string; icon: IconName; who: Text; /** For menus. */ short: Text; know: Text; advice: Text; lessons: string[]; basics: string[]; known: string[]; /** Can this reader write code? */ codes: boolean }[] = [
  {
    id: "new", icon: "idea", short: { en: "New to code", zh: "没写过代码" }, who: { en: "I have never written code", zh: "我没写过代码" }, know: { en: "Frontend, API and CLI are just words to me", zh: "前端、API、CLI 这些词只是听过" },
    advice: { en: "Take the four basics first, then the ideas behind agents. You can use an agent well long before you can read all the code it writes.", zh: "先用四节基础课认清软件的零件，再学 agent 的原理。就算看不懂它写的每一行，你也能把 agent 用好。" },
    lessons: ["frontend-backend", "command-line", "api-and-sdk", "code-to-production", "model-vs-harness", "how-a-model-works", "prompting", "permissions"],
    basics: ["frontend-backend", "command-line", "api-and-sdk", "code-to-production"], known: [], codes: false,
  },
  {
    id: "around", icon: "user", short: { en: "Work with engineers", zh: "和工程师共事" }, who: { en: "I work with engineers, but don't code", zh: "我和工程师共事，自己不写代码" }, know: { en: "Product, design, operations, testing", zh: "比如产品、设计、运营、测试" },
    advice: { en: "You know what an app is made of. Fill in the two gaps that agents touch most, then learn to describe work and check it.", zh: "应用由什么组成你大致清楚。先补上 agent 最常碰到的两块，再学怎么交代任务、怎么验收。" },
    lessons: ["command-line", "api-and-sdk", "model-vs-harness", "prompting", "agent-loop", "permissions", "skills", "evals"],
    basics: ["command-line", "api-and-sdk", "code-to-production"], known: [], codes: false,
  },
  {
    id: "coder", icon: "code", short: { en: "Write code", zh: "会写代码" }, who: { en: "I write code, but have not built an agent", zh: "我会写代码，但没做过 agent" }, know: { en: "Frontend, backend, data or other engineering", zh: "前端、后端、数据或其他工程岗位" },
    advice: { en: "Skip the basics. Begin with the split between model and harness, then build the loop yourself. It is less code than you expect.", zh: "跳过基础课，从模型和 harness 的分工开始，然后亲手写出那个循环。代码比你想的少。" },
    lessons: ["model-vs-harness", "anatomy-of-a-harness", "agent-loop", "tool-calling", "context-window", "mcp", "evals", "build-your-own"],
    basics: [], known: [], codes: true,
  },
  {
    id: "builder", icon: "hammer", short: { en: "Build agents", zh: "在做 agent" }, who: { en: "I already use or build agents", zh: "我已经在用或在做 agent" }, know: { en: "Claude Code is open every day, or I have called a model API", zh: "天天开着 Claude Code，或者调过模型的 API" },
    advice: { en: "Go straight to what separates a demo from a product: context, evaluation, visibility, cost and long jobs.", zh: "直接看演示和产品之间差的那几样：上下文、评测、可观测、成本和长任务。" },
    lessons: ["context-window", "forgetting", "subagents", "evals", "observability", "cost-and-latency", "long-running", "claude-code-dissected"],
    basics: [], known: ["model-vs-harness"], codes: true,
  },
];
