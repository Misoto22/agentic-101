import type { Text } from "./types";

/**
 * What a page says about itself in search results: what a reader finds there, in one or two sentences.
 * The lead on the page and its share card stay as they are. A page that is not listed here uses its lead, or the summary its page builds from data.
 * {lessons} and {terms} are filled in by lib/seo.tsx.
 */
export const searchSummaries: Record<string, Text> = {
  "/learn": { en: "{lessons} short lessons on AI agents: the agent loop, tool calling, context, memory, MCP, RAG, evals and more. Each has animated scenes, practice and a quiz.", zh: "{lessons} 节短课讲清 AI agent：agent 循环、工具调用、上下文、记忆、MCP、RAG、评测等。每课都有动画、练习和测验。" },
  "/paths": { en: "Find an AI role that suits the skills you have now, whether you write code or not, and see which lessons to take first for it.", zh: "根据你现在的能力，找到适合的 AI 岗位方向，不会写代码也有对应的路径，并列出应该先学哪些课。" },
  "/interview": { en: "Practise AI agent interview questions on RAG, evals, prompt injection, cost and more. Each has a strong answer, a common weak one and a scoring guide.", zh: "AI agent 面试题练习，涵盖 RAG、评测、提示词注入、成本等。每题都有参考回答、常见的弱回答和评分标准。" },
  "/history": { en: "A timeline of AI agents, from the Transformer paper to agents that take on a whole task, and how models and harnesses grew together.", zh: "AI agent 发展时间线：从 Transformer 论文到能完成整项任务的 agent，以及模型和 harness 怎样一起进步。" },
  "/tools": { en: "A map of AI agent tools by layer: models, harness products, SDKs and frameworks, tool connection, retrieval, memory, sandboxes, evals and production.", zh: "按层级整理的 AI agent 工具地图：模型、harness 产品、SDK 与框架、工具接入、检索、记忆、沙箱、评测和上线运行。" },
  "/reading": { en: "Selected articles on building AI agents, mostly from the Claude team, each matched to the lesson it goes with.", zh: "精选的 AI agent 文章，以 Claude 官方内容为主，每篇都对应到相关课程。" },
  "/glossary": { en: "Plain-word definitions of {terms} AI agent terms, such as harness, context window, MCP, RAG and evals. Each one links to the lesson that explains it.", zh: "用通俗的话解释 {terms} 个 AI agent 术语，例如 harness、上下文窗口、MCP、RAG 和评测，并链接到对应课程。" },
  "/agents": { en: "Use the course from your own agent: a free MCP server, every lesson as Markdown, and the job market data as JSON.", zh: "让你的 agent 直接使用本课程：免费的 MCP 服务、每课的 Markdown 版本，以及 JSON 格式的岗位数据。" },

  "/interview/is-the-new-prompt-better": { en: "A new prompt passes 18 of 20 tasks instead of 16. How to tell a real improvement from chance before you ship, with a strong and a weak answer.", zh: "20 道题的通过数从 16 升到 18，这是真实改进还是随机波动？附参考回答、常见的弱回答和评分标准。" },
  "/interview/email-that-gives-orders": { en: "An email tells an assistant to send out customer data. Why a system prompt cannot stop prompt injection by itself, and which checks belong in code.", zh: "一封来信要求助手发出客户数据。为什么只靠 system prompt 挡不住提示词注入，哪些检查应该写在代码里。" },
  "/interview/answer-is-in-the-documents": { en: "The answer is in the documents, but the assistant is wrong. How to separate search, answering and data errors in a RAG system, and what to fix first.", zh: "知识库里有答案，助手却答错了。怎样区分 RAG 系统的检索、回答和数据问题，并决定先改哪里。" },
  "/interview/forgot-the-allergy": { en: "After compaction, an assistant forgets a child's allergy. How to find where a fact was lost, and how to keep it outside the conversation.", zh: "对话压缩后，助手忘了用户的孩子对花生过敏。怎样找到信息丢失的位置，并把关键信息保存在对话之外。" },
  "/interview/bill-doubled": { en: "The number of conversations is the same, but the bill doubled. How to reason from calls and tokens, confirm with traces and limit the damage.", zh: "会话数量不变，费用却翻倍。怎样从调用次数和 token 数推断原因，用追踪记录确认，并先控制损失。" },
  "/interview/one-agent-or-five": { en: "Should a report writer become five agents? How to start from the failure, split only what helps and compare quality, time and tokens.", zh: "写报告的 agent 要不要拆成五个？怎样从失败原因出发，只拆分有帮助的部分，并对比质量、耗时和 token。" },
  "/interview/how-much-to-hand-over": { en: "People agree with a refund agent in 96% of cases. How to set limits by risk, question that number and decide what still needs a person.", zh: "人工认可了退款 agent 96% 的建议。怎样按风险设定权限、检验这个数字，并决定哪些仍由人审批。" },
  "/interview/model-retires-soon": { en: "The model behind a claims agent is retired in 30 days. How to test the new one, release it in steps and handle work already under way.", zh: "理赔 agent 所用的模型 30 天后停用。怎样测试新模型、分步切换，并处理还没完成的任务。" },
  "/interview/teach-it-our-products": { en: "Prices change every week, and the tone has to fit the shop. When to look facts up, when to use instructions and when fine-tuning is worth it.", zh: "商品价格每周都变，回复还要符合店铺语气。哪些应该实时查询，哪些用指令解决，什么时候才值得微调。" },
  "/interview/refund-sent-twice": { en: "A refund call times out, the agent tries again and the customer is paid twice. How an idempotency key in the harness makes retries safe.", zh: "退款超时，agent 重试后顾客收到两笔钱。怎样在 harness 里用幂等键让重试变得安全。" },
};
