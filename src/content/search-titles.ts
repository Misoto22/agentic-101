import type { Text } from "./types";

/**
 * What a page is called in a browser tab and in search results, where nobody sees the page around it: the words a reader would search for.
 * The heading on the page and its share card keep the shorter title. A page that is not listed here uses that title too.
 * The site's name is added at the end. {lessons}, {terms} and {year} are filled in by lib/seo.tsx.
 */
export const searchTitles: Record<string, Text> = {
  "/learn": { en: "AI agent course: {lessons} illustrated lessons", zh: "AI agent 课程：{lessons} 节图解短课" },
  "/paths": { en: "AI career paths and what to learn first", zh: "转型 AI 岗位的学习路径" },
  "/history": { en: "A history of AI agents, from Transformers on", zh: "AI agent 发展史：从 Transformer 到今天" },
  "/insights": { en: "AI agent jobs: trends and skills in demand", zh: "AI agent 岗位趋势与能力要求" },
  "/insights/au": { en: "AI job skills in Australia ({year})", zh: "澳大利亚 AI 岗位能力要求（{year}）" },
  "/insights/cn": { en: "AI job skills in mainland China ({year})", zh: "中国大陆 AI 岗位能力要求（{year}）" },
  "/insights/hk": { en: "AI job skills in Hong Kong ({year})", zh: "中国香港 AI 岗位能力要求（{year}）" },
  "/tools": { en: "AI agent tools, layer by layer", zh: "AI agent 工具地图：每个产品属于哪一层" },
  "/reading": { en: "Recommended articles on AI agents", zh: "AI agent 推荐阅读" },
  "/glossary": { en: "AI agent glossary: {terms} terms in plain words", zh: "AI agent 词汇表：{terms} 个术语的通俗解释" },
  "/skills": { en: "Claude Code skills for your own AI projects", zh: "Claude Code skills：看懂和改进 AI 项目" },
  "/skills/explain-project": { en: "Skill: see how any AI project works", zh: "Skill：看懂一个 AI 项目怎么工作" },
  "/skills/stress-test": { en: "Skill: find where your AI agent fails", zh: "Skill：找出 agent 会在哪里出错" },
  "/agents": { en: "An MCP server and Markdown for AI agents", zh: "给 agent 用的 MCP 服务和 Markdown" },

  "/learn/frontend-backend": { en: "Frontend, backend and database explained", zh: "前端、后端、数据库分别是什么？" },
  "/learn/command-line": { en: "What is the command line, and why agents use it", zh: "命令行是什么？为什么 agent 常用 CLI" },
  "/learn/api-and-sdk": { en: "API vs SDK: how programs talk to each other", zh: "API 和 SDK 是什么？有什么区别" },
  "/learn/code-to-production": { en: "Git, tests and deployment for beginners", zh: "代码如何上线：代码仓库、测试与部署" },
  "/learn/model-vs-harness": { en: "What is an agent harness? Model vs harness", zh: "Harness 是什么？模型与 harness 的区别" },
  "/learn/how-a-model-works": { en: "How a large language model works", zh: "大模型的工作原理：怎样写出一段话" },
  "/learn/model-capabilities": { en: "How to compare AI models", zh: "如何比较大模型？能力维度与基准测试" },
  "/learn/anatomy-of-a-harness": { en: "The parts of an AI agent harness", zh: "Agent harness 由哪些部件组成？" },
  "/learn/prompting": { en: "System prompts and instructions for AI agents", zh: "提示词怎么写？系统提示词与指令" },
  "/learn/agent-loop": { en: "The agent loop: how AI agents keep working", zh: "Agent 循环（agent loop）是什么？" },
  "/learn/tool-calling": { en: "Tool calling: how a model uses tools", zh: "工具调用（tool calling）的原理" },
  "/learn/context-window": { en: "What is a context window?", zh: "上下文窗口是什么？模型每次能看到什么" },
  "/learn/memory": { en: "AI agent memory: how agents remember", zh: "Agent 记忆：如何记住之前的工作" },
  "/learn/forgetting": { en: "Context compaction and forgetting in agents", zh: "上下文压缩与记忆遗忘" },
  "/learn/permissions": { en: "AI agent permissions and guardrails", zh: "Agent 权限与护栏：谁决定能否执行" },
  "/learn/mcp": { en: "What is MCP (Model Context Protocol)?", zh: "MCP 是什么？AI 工具的统一接口" },
  "/learn/skills": { en: "What are agent skills?", zh: "Agent Skills 是什么？" },
  "/learn/rag": { en: "What is RAG (retrieval-augmented generation)?", zh: "RAG（检索增强生成）是什么？" },
  "/learn/browser-and-computer-use": { en: "Browser use and computer use for AI agents", zh: "AI agent 如何操作浏览器和电脑" },
  "/learn/subagents": { en: "Subagents: when one AI agent is not enough", zh: "子 agent 与多 agent 编排" },
  "/learn/delegate-and-verify": { en: "How to check work an AI agent did for you", zh: "如何把任务交给 AI agent 并验收结果" },
  "/learn/evals": { en: "AI agent evals: how to measure a change", zh: "Agent 评测（evals）怎么做？" },
  "/learn/observability": { en: "AI agent observability: find the failed step", zh: "Agent 可观测性：如何找到出错的步骤" },
  "/learn/fine-tuning": { en: "What is fine-tuning, and when to use it", zh: "微调（fine-tuning）是什么？何时需要" },
  "/learn/cost-and-latency": { en: "AI agent cost and latency explained", zh: "Agent 的成本与延迟：费用为什么增长更快" },
  "/learn/long-running": { en: "Long-running AI agents in production", zh: "长时间运行的 agent 如何上线" },
  "/learn/claude-code-dissected": { en: "How Claude Code works, part by part", zh: "Claude Code 的工作原理拆解" },
  "/learn/cloud-and-local": { en: "Cloud vs local AI models", zh: "云端模型与本地模型有什么区别？" },
  "/learn/choosing-tools": { en: "How to choose an AI agent framework or tool", zh: "如何选择 agent 框架和工具" },
  "/learn/build-your-own": { en: "Build an AI agent harness in 100 lines", zh: "用 100 行代码编写自己的 agent harness" },
};
