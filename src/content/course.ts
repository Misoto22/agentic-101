import type { LessonMeta, Text } from "./types";
import type { IconName } from "@/components/icons";

/** Part 0 is optional: readers who already write code start at part 1. */
export const parts: { id: string; icon: IconName; title: Text; text: Text }[] = [
  { id: "basics", icon: "books", title: { en: "Basics first", zh: "先补基础" }, text: { en: "New to code? Four short lessons on how software is put together. Skip them if you already write code.", zh: "没写过代码？先用四节短课弄清软件是怎么搭起来的。会写代码可以直接跳过。" } },
  { id: "words", icon: "idea", title: { en: "Get the words right", zh: "先把概念分清" }, text: { en: "What is the model, what is the harness, and what each one can do.", zh: "什么是模型，什么是 harness，它们各自能做什么。" } },
  { id: "inside", icon: "harness", title: { en: "Inside the harness", zh: "拆开 harness" }, text: { en: "The loop, tools, context, memory, forgetting and permissions, one part at a time.", zh: "循环、工具、上下文、记忆、遗忘、权限，一次拆一个部件。" } },
  { id: "extend", icon: "puzzle", title: { en: "Extend the harness", zh: "扩展 harness" }, text: { en: "Ways to give an agent more reach without rewriting it.", zh: "不重写 agent，也能让它会得更多。" } },
  { id: "trust", icon: "shield", title: { en: "Make it dependable", zh: "让它靠得住" }, text: { en: "Measure it, watch it, and keep the bill under control.", zh: "测得出、看得见、花得起。" } },
  { id: "real", icon: "hammer", title: { en: "Real tools, real builds", zh: "真实工具与动手" }, text: { en: "Take a real product apart, choose tools, then build your own.", zh: "拆一个真实产品，学会选工具，再自己做一个。" } },
];

export const course: LessonMeta[] = [
  { slug: "frontend-backend", part: "basics", icon: "desktop", minutes: 8, title: { en: "Frontend, backend, database", zh: "前端、后端、数据库" }, question: { en: "What are the parts of an app?", zh: "一个应用由哪几部分组成？" } },
  { slug: "command-line", part: "basics", icon: "terminal", minutes: 8, title: { en: "The command line", zh: "命令行与 CLI" }, question: { en: "Why do agents work in a black window?", zh: "Agent 为什么总在一个黑色窗口里干活？" } },
  { slug: "api-and-sdk", part: "basics", icon: "plug", minutes: 9, title: { en: "API and SDK", zh: "API 与 SDK" }, question: { en: "How do two programs talk to each other?", zh: "两个程序怎么互相说话？" } },
  { slug: "code-to-production", part: "basics", icon: "rocket", minutes: 9, title: { en: "Repositories, tests, going live", zh: "代码仓库、测试与上线" }, question: { en: "How does a change reach real users?", zh: "一处改动怎么到用户手里？" } },
  { slug: "model-vs-harness", part: "words", icon: "harness", minutes: 6, title: { en: "Model and harness", zh: "模型与 harness" }, question: { en: "Is Claude Code an AI model?", zh: "Claude Code 是 AI 模型吗？" } },
  { slug: "how-a-model-works", part: "words", icon: "brain", minutes: 8, title: { en: "What a model does", zh: "模型到底在做什么" }, question: { en: "How does text come out of a model?", zh: "模型是怎样写出一段话的？" } },
  { slug: "model-capabilities", part: "words", icon: "gauge", minutes: 8, title: { en: "What a model can do", zh: "模型的能力维度" }, question: { en: "How do you compare two models?", zh: "两个模型该怎么比？" } },
  { slug: "cloud-and-local", part: "words", icon: "cloud", minutes: 9, title: { en: "Cloud and local models", zh: "云端模型与本地模型" }, question: { en: "Where does the model run, and does it matter?", zh: "模型跑在哪里，有什么区别？" }, needs: ["api-and-sdk"] },
  { slug: "anatomy-of-a-harness", part: "inside", icon: "puzzle", minutes: 8, title: { en: "Anatomy of a harness", zh: "harness 的组成" }, question: { en: "Which parts turn a model into an agent?", zh: "哪些部件让模型变成 agent？" } },
  { slug: "prompting", part: "inside", icon: "message", minutes: 9, title: { en: "Instructions and prompts", zh: "指令与提示词" }, question: { en: "What should you tell the model before it starts?", zh: "开工之前，该跟模型说清楚什么？" }, concept: "prompting" },
  { slug: "agent-loop", part: "inside", icon: "loop", minutes: 8, title: { en: "The agent loop", zh: "Agent 循环" }, question: { en: "What keeps an agent going, and what stops it?", zh: "是什么让 agent 一直做下去，又怎么停？" }, concept: "orchestration" },
  { slug: "tool-calling", part: "inside", icon: "tool", minutes: 10, title: { en: "Tool calling", zh: "工具调用" }, question: { en: "How can text make something happen?", zh: "只会输出文字的模型，怎么真的去做事？" }, concept: "tool-calling", needs: ["api-and-sdk"] },
  { slug: "context-window", part: "inside", icon: "stack", minutes: 9, title: { en: "The context window", zh: "上下文窗口" }, question: { en: "What does the model see on each call?", zh: "每次调用，模型究竟看到了什么？" }, concept: "context" },
  { slug: "memory", part: "inside", icon: "memory", minutes: 9, title: { en: "Memory", zh: "记忆" }, question: { en: "How does an agent remember yesterday?", zh: "Agent 怎么记得昨天的事？" }, concept: "context" },
  { slug: "forgetting", part: "inside", icon: "scissors", minutes: 8, title: { en: "Forgetting", zh: "遗忘" }, question: { en: "Why must a good agent forget?", zh: "为什么好的 agent 必须会忘？" }, concept: "context" },
  { slug: "permissions", part: "inside", icon: "shield", minutes: 9, title: { en: "Permissions and guardrails", zh: "权限与护栏" }, question: { en: "Who decides whether an action may run?", zh: "一个动作能不能执行，由谁决定？" }, concept: "guardrails", needs: ["command-line"] },
  { slug: "mcp", part: "extend", icon: "plug", minutes: 9, title: { en: "MCP", zh: "MCP" }, question: { en: "Why do tools need a shared plug?", zh: "工具为什么需要统一的接口？" }, concept: "mcp", needs: ["api-and-sdk"] },
  { slug: "skills", part: "extend", icon: "notebook", minutes: 8, title: { en: "Skills", zh: "Skills" }, question: { en: "How do you teach an agent a way of working?", zh: "怎样教 agent 一套做事方法？" } },
  { slug: "rag", part: "extend", icon: "search", minutes: 10, title: { en: "Retrieval (RAG)", zh: "检索增强（RAG）" }, question: { en: "How does an agent answer from your documents?", zh: "Agent 怎么依据你的文档回答？" }, concept: "rag", needs: ["frontend-backend"] },
  { slug: "subagents", part: "extend", icon: "tree", minutes: 9, title: { en: "Subagents", zh: "子 agent 与编排" }, question: { en: "When is one agent not enough?", zh: "什么时候一个 agent 不够用？" }, concept: "orchestration" },
  { slug: "fine-tuning", part: "extend", icon: "sliders", minutes: 9, title: { en: "Fine-tuning", zh: "微调" }, question: { en: "When should you change the model itself?", zh: "什么时候才该改动模型本身？" }, concept: "fine-tuning" },
  { slug: "evals", part: "trust", icon: "flask", minutes: 9, title: { en: "Evals", zh: "评测" }, question: { en: "How do you know a change made it better?", zh: "怎么知道改动真的变好了？" }, concept: "evals", needs: ["code-to-production"] },
  { slug: "observability", part: "trust", icon: "eye", minutes: 8, title: { en: "Observability", zh: "可观测性" }, question: { en: "It failed. At which step?", zh: "它失败了，是哪一步的问题？" }, concept: "observability" },
  { slug: "cost-and-latency", part: "trust", icon: "money", minutes: 8, title: { en: "Cost and latency", zh: "成本与延迟" }, question: { en: "Why does a longer task cost so much more?", zh: "任务变长，为什么费用涨得更快？" }, concept: "cost-latency" },
  { slug: "long-running", part: "trust", icon: "hourglass", minutes: 10, title: { en: "Long jobs in production", zh: "长任务与上线" }, question: { en: "What if the job takes hours and the server restarts?", zh: "任务要跑几小时，中途服务器重启了怎么办？" }, concept: "delivery", needs: ["frontend-backend", "code-to-production"] },
  { slug: "claude-code-dissected", part: "real", icon: "terminal", minutes: 10, title: { en: "Claude Code, taken apart", zh: "拆解 Claude Code" }, question: { en: "Where is each harness part in a real product?", zh: "这些部件在真实产品里长什么样？" }, concept: "ai-coding", needs: ["command-line"] },
  { slug: "choosing-tools", part: "real", icon: "compass", minutes: 8, title: { en: "Choosing tools", zh: "怎么选工具" }, question: { en: "Framework, product, or your own loop?", zh: "用框架、用产品，还是自己写循环？" } },
  { slug: "build-your-own", part: "real", icon: "hammer", minutes: 15, title: { en: "Build your own harness", zh: "自己写一个 harness" }, question: { en: "Can you build all of this in 100 lines?", zh: "100 行代码能写出这一切吗？" }, needs: ["command-line", "api-and-sdk"] },
];
