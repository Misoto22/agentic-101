import type { LessonMeta, Text } from "./types";
import type { IconName } from "@/components/icons";

/** Part 0 is optional: readers who already write code start at part 1. */
export const parts: { id: string; icon: IconName; title: Text; text: Text }[] = [
  { id: "basics", icon: "books", title: { en: "Software basics", zh: "软件基础" }, text: { en: "New to code? Four short lessons on how software is put together. Skip them if you already write code.", zh: "适合没有编程经验的读者：用四节短课了解软件的基本构成。会写代码的读者可以跳过。" } },
  { id: "words", icon: "idea", title: { en: "Core concepts", zh: "核心概念" }, text: { en: "What is the model, what is the harness, and what each one can do.", zh: "了解什么是模型、什么是 harness，以及它们各自能做什么。" } },
  { id: "inside", icon: "harness", title: { en: "Inside the harness", zh: "Harness 的内部结构" }, text: { en: "The loop, tools, context, memory, compaction and permissions, one part at a time.", zh: "循环、工具、上下文、记忆、压缩和权限，每课讲解一个部件。" } },
  { id: "extend", icon: "puzzle", title: { en: "Extend the harness", zh: "扩展 harness" }, text: { en: "Ways to give an agent more reach without rewriting it.", zh: "不必重写 agent，也能扩展它的能力。" } },
  { id: "trust", icon: "shield", title: { en: "Evaluate, improve, release", zh: "评测、改进与上线" }, text: { en: "Measure results, trace each step, improve what falls short and control cost, so that an agent runs steadily.", zh: "衡量效果、追踪过程、改进不足、控制成本，让 agent 稳定运行。" } },
  { id: "real", icon: "hammer", title: { en: "Real tools and projects", zh: "真实工具与实践" }, text: { en: "Take a real product apart, choose a model and tools, then build your own.", zh: "分析一个真实产品，学习如何选择模型和工具，再构建自己的 agent。" } },
];

export const course: LessonMeta[] = [
  { slug: "frontend-backend", part: "basics", icon: "desktop", minutes: 8, title: { en: "Frontend, backend, database", zh: "前端、后端、数据库" }, question: { en: "What are the parts of an app?", zh: "一个应用由哪几部分组成？" } },
  { slug: "command-line", part: "basics", icon: "terminal", minutes: 8, title: { en: "The command line", zh: "命令行与 CLI" }, question: { en: "Why do agents often work in a command line?", zh: "为什么 agent 常在命令行里工作？" } },
  { slug: "api-and-sdk", part: "basics", icon: "plug", minutes: 9, title: { en: "API and SDK", zh: "API 与 SDK" }, question: { en: "How do two programs talk to each other?", zh: "两个程序如何通信？" } },
  { slug: "code-to-production", part: "basics", icon: "rocket", minutes: 9, title: { en: "Repositories, tests, going live", zh: "代码仓库、测试与上线" }, question: { en: "How does a change reach real users?", zh: "一处改动如何到达用户？" } },
  { slug: "model-vs-harness", part: "words", icon: "harness", minutes: 6, title: { en: "Model and harness", zh: "模型与 harness" }, question: { en: "Is Claude Code an AI model?", zh: "Claude Code 是 AI 模型吗？" } },
  { slug: "how-a-model-works", part: "words", icon: "brain", minutes: 8, title: { en: "What a model does", zh: "模型的工作原理" }, question: { en: "How does text come out of a model?", zh: "模型是怎样写出一段话的？" } },
  { slug: "model-capabilities", part: "words", icon: "gauge", minutes: 8, title: { en: "What a model can do", zh: "模型的能力维度" }, question: { en: "How do you compare two models?", zh: "如何比较两个模型？" } },
  { slug: "anatomy-of-a-harness", part: "inside", icon: "puzzle", minutes: 8, title: { en: "Anatomy of a harness", zh: "Harness 的组成" }, question: { en: "Which parts turn a model into an agent?", zh: "哪些部件让模型变成 agent？" } },
  { slug: "prompting", part: "inside", icon: "message", minutes: 9, title: { en: "Instructions and prompts", zh: "指令与提示词" }, question: { en: "What should you tell the model before it starts?", zh: "任务开始前，需要向模型说明什么？" }, concept: "prompting" },
  { slug: "agent-loop", part: "inside", icon: "loop", minutes: 11, title: { en: "The agent loop", zh: "Agent 循环" }, question: { en: "What keeps an agent going, and what stops it?", zh: "Agent 为什么能持续工作，又在何时停止？" }, concept: "orchestration" },
  { slug: "tool-calling", part: "inside", icon: "tool", minutes: 10, title: { en: "Tool calling", zh: "工具调用" }, question: { en: "How can text make something happen?", zh: "只会输出文字的模型，如何执行操作？" }, concept: "tool-calling", needs: ["api-and-sdk"] },
  { slug: "context-window", part: "inside", icon: "stack", minutes: 9, title: { en: "The context window", zh: "上下文窗口" }, question: { en: "What does the model see on each call?", zh: "每次调用时，模型能看到什么？" }, concept: "context" },
  { slug: "memory", part: "inside", icon: "memory", minutes: 12, title: { en: "Memory", zh: "记忆" }, question: { en: "How does an agent remember earlier work?", zh: "Agent 如何记住之前的工作？" }, concept: "context" },
  { slug: "forgetting", part: "inside", icon: "scissors", minutes: 12, title: { en: "Compaction and forgetting", zh: "压缩与遗忘" }, question: { en: "How does an agent make room, and drop what is out of date?", zh: "Agent 如何腾出空间，又如何清理过时的记忆？" }, concept: "context" },
  { slug: "permissions", part: "inside", icon: "shield", minutes: 11, title: { en: "Permissions and guardrails", zh: "权限与护栏" }, question: { en: "Who decides whether an action may run?", zh: "一个操作能否执行，由谁决定？" }, concept: "guardrails", needs: ["command-line"] },
  { slug: "mcp", part: "extend", icon: "plug", minutes: 9, title: { en: "MCP", zh: "MCP" }, question: { en: "Why do tools need a shared plug?", zh: "工具为什么需要统一的接口？" }, concept: "mcp", needs: ["api-and-sdk"] },
  { slug: "skills", part: "extend", icon: "notebook", minutes: 8, title: { en: "Skills", zh: "Skills" }, question: { en: "How do you teach an agent a way of working?", zh: "如何让 agent 掌握一套工作方法？" } },
  { slug: "rag", part: "extend", icon: "search", minutes: 10, title: { en: "Retrieval (RAG)", zh: "检索增强（RAG）" }, question: { en: "How does an agent answer from your documents?", zh: "Agent 如何依据你的文档回答问题？" }, concept: "rag", needs: ["frontend-backend"] },
  { slug: "browser-and-computer-use", part: "extend", icon: "desktop", minutes: 9, title: { en: "Browser and computer use", zh: "操作浏览器与电脑" }, question: { en: "What can an agent do when there is no API?", zh: "没有 API 时，agent 怎么办？" }, needs: ["api-and-sdk"] },
  { slug: "subagents", part: "extend", icon: "tree", minutes: 9, title: { en: "Subagents", zh: "子 agent 与编排" }, question: { en: "When is one agent not enough?", zh: "什么情况下需要多个 agent？" }, concept: "orchestration", advanced: true },
  { slug: "delegate-and-verify", part: "trust", icon: "checklist", minutes: 10, title: { en: "Delegate and verify", zh: "委托与验收" }, question: { en: "An agent says it is done. How do you know?", zh: "Agent 说做好了，怎样确认？" } },
  { slug: "evals", part: "trust", icon: "flask", minutes: 12, title: { en: "Evals", zh: "评测" }, question: { en: "How do you know a change made it better?", zh: "如何判断一次改动是否有效？" }, concept: "evals", needs: ["code-to-production"] },
  { slug: "observability", part: "trust", icon: "eye", minutes: 8, title: { en: "Observability", zh: "可观测性" }, question: { en: "When a task fails, how do you find the step?", zh: "任务失败时，如何找到出错的步骤？" }, concept: "observability", advanced: true },
  { slug: "fine-tuning", part: "trust", icon: "sliders", minutes: 9, title: { en: "Fine-tuning", zh: "微调" }, question: { en: "When should you change the model itself?", zh: "什么情况下应该调整模型本身？" }, concept: "fine-tuning", advanced: true },
  { slug: "cost-and-latency", part: "trust", icon: "money", minutes: 8, title: { en: "Cost and latency", zh: "成本与延迟" }, question: { en: "Why does a longer task cost so much more?", zh: "任务变长时，为什么费用增长得更快？" }, concept: "cost-latency", advanced: true },
  { slug: "long-running", part: "trust", icon: "hourglass", minutes: 10, title: { en: "Long jobs in production", zh: "长任务与上线" }, question: { en: "What if the job takes hours and the server restarts?", zh: "任务要运行几小时，中途服务器重启了怎么办？" }, concept: "delivery", needs: ["frontend-backend", "code-to-production"], advanced: true },
  { slug: "claude-code-dissected", part: "real", icon: "terminal", minutes: 10, title: { en: "Claude Code, taken apart", zh: "拆解 Claude Code" }, question: { en: "Where is each harness part in a real product?", zh: "这些部件在真实产品中如何体现？" }, concept: "ai-coding", needs: ["command-line"] },
  { slug: "cloud-and-local", part: "real", icon: "cloud", minutes: 9, title: { en: "Cloud and local models", zh: "云端模型与本地模型" }, question: { en: "Where does the model run, and does it matter?", zh: "模型在哪里运行，有什么区别？" }, needs: ["api-and-sdk"] },
  { slug: "choosing-tools", part: "real", icon: "compass", minutes: 8, title: { en: "Choosing tools", zh: "如何选择工具" }, question: { en: "Framework, product, or your own loop?", zh: "使用框架、现成产品，还是自己编写循环？" } },
  { slug: "build-your-own", part: "real", icon: "hammer", minutes: 15, title: { en: "Build your own harness", zh: "编写自己的 harness" }, question: { en: "Can you build all of this in 100 lines?", zh: "能否用 100 行代码实现这些部件？" }, needs: ["command-line", "api-and-sdk"] },
];
