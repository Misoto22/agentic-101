import type { IconName } from "@/components/icons";
import type { Text } from "./types";

/** What a reader knows now. `lessons` is a first tour, for someone who has not picked a direction yet. With a direction, `basics` are added to it and `known` are left out. */
export const starts: { id: string; icon: IconName; who: Text; /** For menus. */ short: Text; know: Text; advice: Text; lessons: string[]; basics: string[]; known: string[]; /** Can this reader write code? */ codes: boolean }[] = [
  {
    id: "new", icon: "idea", short: { en: "New to code", zh: "没写过代码" }, who: { en: "I have never written code", zh: "我没有编程经验" }, know: { en: "Frontend, API and CLI are just words to me", zh: "听说过前端、API、CLI 等词，但不熟悉" },
    advice: { en: "Take the four basics first, then the ideas behind agents. You can use an agent well long before you can read all the code it writes.", zh: "先通过四节基础课了解软件的构成，再学习 agent 的原理。即使看不懂每一行代码，也可以用好 agent。" },
    lessons: ["frontend-backend", "command-line", "api-and-sdk", "code-to-production", "model-vs-harness", "how-a-model-works", "prompting", "permissions", "delegate-and-verify"],
    basics: ["frontend-backend", "command-line", "api-and-sdk", "code-to-production"], known: [], codes: false,
  },
  {
    id: "around", icon: "user", short: { en: "Work with engineers", zh: "和工程师共事" }, who: { en: "I work with engineers, but do not write code", zh: "我与工程师共事，但不写代码" }, know: { en: "Product, design, operations, testing", zh: "比如产品、设计、运营、测试" },
    advice: { en: "You know what an app is made of. Fill in the two gaps that agents touch most, then learn to describe work and check it.", zh: "你已大致了解应用的构成。先补上 agent 最常碰到的两块知识，再学怎样把任务说清楚、怎样检查结果。" },
    lessons: ["command-line", "api-and-sdk", "model-vs-harness", "prompting", "agent-loop", "permissions", "skills", "delegate-and-verify", "evals"],
    basics: ["command-line", "api-and-sdk", "code-to-production"], known: [], codes: false,
  },
  {
    id: "coder", icon: "code", short: { en: "Write code", zh: "会写代码" }, who: { en: "I write code, but have not built an agent", zh: "我会写代码，但没做过 agent" }, know: { en: "Frontend, backend, data or other engineering", zh: "前端、后端、数据或其他工程岗位" },
    advice: { en: "Skip the basics. Begin with the split between model and harness, then build the loop yourself. It is less code than you expect.", zh: "可以跳过基础课，从模型与 harness 的分工开始，再亲自编写 agent 循环，所需的代码并不多。" },
    lessons: ["model-vs-harness", "anatomy-of-a-harness", "agent-loop", "tool-calling", "context-window", "mcp", "evals", "build-your-own"],
    basics: [], known: [], codes: true,
  },
  {
    id: "builder", icon: "hammer", short: { en: "Build agents", zh: "在做 agent" }, who: { en: "I already use or build agents", zh: "我已经在用或在做 agent" }, know: { en: "Claude Code is open every day, or I have called a model API", zh: "日常使用 Claude Code，或调用过模型 API" },
    advice: { en: "Go straight to what separates a demo from a product: context, evaluation, visibility, cost and long jobs.", zh: "直接学怎样把演示变成真正的产品：上下文、评测、可观测性、成本和长任务。" },
    lessons: ["context-window", "forgetting", "subagents", "evals", "observability", "cost-and-latency", "long-running", "claude-code-dissected"],
    basics: [], known: ["model-vs-harness"], codes: true,
  },
];
