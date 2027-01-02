import type { IconName } from "@/components/icons";
import type { Text } from "@/lib/localize";

/** Nine layers of an agent system: the lasting idea first, then tools that serve it. Links checked 2026-12-29. */
export const toolMap: { id: string; icon: IconName; title: Text; idea: Text; lesson: string; tools: { name: string; brand?: string; url: string; text: Text }[] }[] = [
  {
    id: "models", icon: "brain", lesson: "model-capabilities",
    title: { en: "Models", zh: "模型" },
    idea: { en: "A model turns text into text and decides the next step. Compare models on your own tasks, and keep them easy to swap.", zh: "模型把文字变成文字，并决定下一步。用自己的任务比较模型，并保证模型可以随时替换。" },
    tools: [
      { name: "Claude", brand: "claude", url: "https://platform.claude.com/docs/en/models/overview", text: { en: "Anthropic's model family, from fast Haiku to Opus and Fable for hard, long tasks.", zh: "Anthropic 的模型家族，从快速的 Haiku，到适合复杂长任务的 Opus 和 Fable。" } },
      { name: "GPT", brand: "openai", url: "https://developers.openai.com/api/docs/models", text: { en: "OpenAI's models, listed with the features each one supports.", zh: "OpenAI 的模型，页面列出了每个模型支持的功能。" } },
      { name: "Gemini", brand: "gemini", url: "https://aistudio.google.com/docs/models", text: { en: "Google's models, good for tasks that mix text, images, audio and video.", zh: "Google 的模型，适合混合文字、图片、音频和视频的任务。" } },
      { name: "DeepSeek", brand: "deepseek", url: "https://api-docs.deepseek.com/", text: { en: "Offers an API that works with the OpenAI and Anthropic SDKs, so trying it needs few code changes.", zh: "它的 API 兼容 OpenAI 和 Anthropic 的 SDK，试用时几乎不用改代码。" } },
      { name: "Qwen", brand: "qwen", url: "https://github.com/QwenLM", text: { en: "Alibaba's model family, with open models you can run on your own machines.", zh: "阿里巴巴的模型家族，其中的开放模型可以在自己的机器上运行。" } },
      { name: "Mistral", brand: "mistral", url: "https://docs.mistral.ai/models", text: { en: "A range of general and specialised models, including compact ones.", zh: "提供通用模型和专用模型，也有小体积的版本。" } },
    ],
  },
  {
    id: "harness-products", icon: "harness", lesson: "claude-code-dissected",
    title: { en: "Harness products", zh: "Harness 产品" },
    idea: { en: "A finished harness gives you the loop, tools and permissions at once. Your work is to set the rules and check the results.", zh: "成品 harness 已包含循环、工具和权限，你负责制定规则和检查结果。" },
    tools: [
      { name: "Claude Code", brand: "claude-code", url: "https://code.claude.com/docs/en/overview", text: { en: "Coding and file work with Claude models, in the terminal, a desktop app or an editor.", zh: "用 Claude 模型写代码、处理文件，可在终端、桌面应用或编辑器里使用。" } },
      { name: "Codex", brand: "codex", url: "https://learn.chatgpt.com/docs/codex/cli", text: { en: "OpenAI's coding agent, for work in a local repository or in scripts.", zh: "OpenAI 的编程 agent，可在本地代码仓库或脚本里使用。" } },
      { name: "Grok Build", brand: "cursor", url: "https://cursor.com/docs", text: { en: "Agents beside a code editor, for people who want to review each change in place. It was called Cursor until 30 November 2026.", zh: "把 agent 放在代码编辑器旁边，适合想当场查看每处改动的人。2026 年 11 月 30 日之前叫 Cursor。" } },
      { name: "OpenCode", brand: "opencode", url: "https://opencode.ai/docs/", text: { en: "An open source coding agent that works with the model provider you connect.", zh: "开源的编程 agent，可以接入你选择的模型服务商。" } },
      { name: "Antigravity CLI", brand: "antigravity", url: "https://antigravity.google/product/antigravity-cli", text: { en: "Google's terminal agent, which took over from Gemini CLI for individual users.", zh: "Google 的终端 agent，面向个人用户时已取代 Gemini CLI。" } },
    ],
  },
  {
    id: "sdks-frameworks", icon: "package", lesson: "choosing-tools",
    title: { en: "Agent SDKs and frameworks", zh: "Agent SDK 与框架" },
    idea: { en: "A library can carry the loop, the state and the handovers for you. Take one when it solves a problem you already have, and make sure you can still see each request.", zh: "库可以替你管理循环、状态和交接。遇到它能解决的问题时再用，并确保仍能看到每次请求。" },
    tools: [
      { name: "Claude Agent SDK", brand: "claude", url: "https://code.claude.com/docs/en/agent-sdk/overview", text: { en: "Puts the Claude Code loop and tools inside a Python or TypeScript program.", zh: "把 Claude Code 的循环和工具放进 Python 或 TypeScript 程序。" } },
      { name: "LangGraph", brand: "langgraph", url: "https://docs.langchain.com/oss/python/langgraph/overview", text: { en: "Runs long tasks as a graph with saved state, so they can pause and resume.", zh: "把长任务做成一张能保存状态的图，可以暂停，也可以恢复。" } },
      { name: "OpenAI Agents SDK", brand: "openai", url: "https://openai.github.io/openai-agents-python/", text: { en: "A small set of parts for agents that hand work to each other, with tracing included.", zh: "一组精简的部件，让多个 agent 互相交接工作，自带追踪。" } },
      { name: "Google ADK", brand: "google-adk", url: "https://adk.dev/", text: { en: "Builds, evaluates and deploys agents in several programming languages.", zh: "用多种编程语言构建、评测和部署 agent。" } },
      { name: "Pydantic AI", brand: "pydantic-ai", url: "https://pydantic.dev/docs/ai/overview/", text: { en: "For Python teams that want agent inputs and outputs checked by types.", zh: "适合希望用类型来检查 agent 输入输出的 Python 团队。" } },
      { name: "AI SDK", brand: "vercel", url: "https://ai-sdk.dev/docs/introduction", text: { en: "A TypeScript toolkit for adding model calls, agents and chat screens to web apps.", zh: "TypeScript 工具包，为网页应用加入模型调用、agent 和聊天界面。" } },
    ],
  },
  {
    id: "tool-connection", icon: "plug", lesson: "mcp",
    title: { en: "Tool connection", zh: "工具接入" },
    idea: { en: "A model can only ask for tools it has been told about. A shared protocol lets one tool server work with many harnesses.", zh: "模型只能请求它知道的工具。有了统一的协议，一个工具服务就能被许多 harness 使用。" },
    tools: [
      { name: "Model Context Protocol", brand: "mcp", url: "https://modelcontextprotocol.io/docs/getting-started/intro", text: { en: "The open standard for connecting AI applications to outside tools and data.", zh: "把 AI 应用接到外部工具和数据的开放标准。" } },
      { name: "MCP Registry", brand: "mcp", url: "https://registry.modelcontextprotocol.io/", text: { en: "The official place to look up published MCP servers.", zh: "查找已发布 MCP 服务器的官方目录。" } },
      { name: "FastMCP", brand: "fastmcp", url: "https://gofastmcp.com/docs/getting-started/welcome", text: { en: "Turns Python functions into an MCP server with little code.", zh: "用很少的代码，把 Python 函数变成 MCP 服务器。" } },
      { name: "Claude MCP connector", brand: "claude", url: "https://platform.claude.com/docs/en/agents-and-tools/mcp-connector", text: { en: "Lets an API request use a remote MCP server without writing an MCP client.", zh: "不用写 MCP 客户端，就能在 API 请求里使用远程 MCP 服务器。" } },
      { name: "Composio", brand: "composio", url: "https://docs.composio.dev/docs", text: { en: "Ready-made connections to many apps, with sign-in handled for you.", zh: "现成的多种应用连接，并替你处理登录授权。" } },
    ],
  },
  {
    id: "knowledge-retrieval", icon: "search", lesson: "rag",
    title: { en: "Knowledge and retrieval", zh: "知识与检索" },
    idea: { en: "Find the few passages that matter and put only those in front of the model. Good search improves answers without changing the model.", zh: "找出真正相关的几段内容，只把它们交给模型。搜索做得好，不换模型答案也会变好。" },
    tools: [
      { name: "pgvector", brand: "postgres", url: "https://github.com/pgvector/pgvector", text: { en: "Adds search by meaning to a PostgreSQL database you already have.", zh: "给现有的 PostgreSQL 数据库加上按语义搜索的能力。" } },
      { name: "Qdrant", brand: "qdrant", url: "https://qdrant.tech/documentation/", text: { en: "A database made for vector search, run by you or in its cloud.", zh: "专为向量搜索设计的数据库，可以自己部署，也可以用它的云服务。" } },
      { name: "Elasticsearch", brand: "elasticsearch", url: "https://www.elastic.co/docs/solutions/search", text: { en: "Combines search by words and by meaning over large collections.", zh: "在大量文档上，把关键词搜索和语义搜索结合起来。" } },
      { name: "LlamaIndex", brand: "llamaindex", url: "https://developers.llamaindex.ai/python/framework/", text: { en: "An open source toolkit for loading documents and building retrieval over them.", zh: "开源工具包，用来载入文档，并在上面搭建检索。" } },
      { name: "Agent Skills", brand: "agent-skills", url: "https://agentskills.io/home", text: { en: "A folder format for know-how that an agent loads only when it is needed.", zh: "一种存放做事方法的文件夹格式，agent 需要时才载入。" } },
    ],
  },
  {
    id: "memory-state", icon: "memory", lesson: "memory",
    title: { en: "Memory and state", zh: "记忆与状态" },
    idea: { en: "The model keeps nothing between calls, so anything worth keeping must be stored outside it. Decide what to save, when to load it, and when to delete it.", zh: "模型在两次调用之间不保留记忆，需要留存的内容必须保存在外部。设计时要确定保存什么、何时读取、何时删除。" },
    tools: [
      { name: "Claude memory tool", brand: "claude", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool", text: { en: "Lets Claude read and write memory files that your application stores.", zh: "让 Claude 读写由你的应用保存的记忆文件。" } },
      { name: "LangGraph persistence", brand: "langgraph", url: "https://docs.langchain.com/oss/python/langgraph/persistence", text: { en: "Saves the state of one conversation, and shared facts across conversations.", zh: "既能保存单个对话的状态，也能保存跨对话共享的事实。" } },
      { name: "Redis", brand: "redis", url: "https://redis.io/docs/latest/develop/ai/", text: { en: "A fast store for session state, caches and vector search.", zh: "快速的存储，可放会话状态、缓存，也能做向量搜索。" } },
      { name: "Mem0", brand: "mem0", url: "https://docs.mem0.ai/introduction", text: { en: "A memory layer that remembers facts about users across sessions.", zh: "一个记忆层，跨会话记住用户的信息。" } },
      { name: "Letta", brand: "letta", url: "https://docs.letta.com/", text: { en: "A platform for agents that keep state and learn over a long time.", zh: "用来构建长期保持状态、持续学习的 agent 的平台。" } },
    ],
  },
  {
    id: "sandbox-permissions", icon: "shield", lesson: "permissions",
    title: { en: "Sandbox and permissions", zh: "沙箱与权限" },
    idea: { en: "Assume the model will sometimes ask for the wrong thing. Code outside the model must decide what may run, and a wall must limit the damage.", zh: "应当假设模型有时会提出错误的请求。能否执行由模型之外的代码决定，同时还要用隔离环境限制可能的损失。" },
    tools: [
      { name: "Docker Sandboxes", brand: "docker", url: "https://docs.docker.com/sandboxes/", text: { en: "Runs coding agents in small virtual machines, with control over files, credentials and network.", zh: "在小型虚拟机里运行编程 agent，可以控制文件、凭据和网络。" } },
      { name: "E2B", brand: "e2b", url: "https://docs.e2b.dev/", text: { en: "Isolated cloud sandboxes that your agent starts through an SDK.", zh: "隔离的云端沙箱，agent 通过 SDK 启动。" } },
      { name: "Modal Sandboxes", brand: "modal", url: "https://modal.com/docs/guide/sandboxes", text: { en: "Runs untrusted code in isolation in the cloud, at large scale.", zh: "在云端隔离运行不受信任的代码，适合大规模使用。" } },
      { name: "Sandbox Runtime", brand: "anthropic", url: "https://github.com/anthropics/sandbox-runtime", text: { en: "Limits the files and network of a local process without a container.", zh: "不用容器，就能限制本地进程的文件和网络访问。" } },
      { name: "gVisor", brand: "gvisor", url: "https://gvisor.dev/docs/", text: { en: "Puts an extra layer between containers and the host's kernel.", zh: "在容器和宿主机内核之间多加一层隔离。" } },
    ],
  },
  {
    id: "evals-tracing", icon: "flask", lesson: "evals",
    title: { en: "Evals and tracing", zh: "评测与追踪" },
    idea: { en: "Record what the agent did, then score it on the same set of tasks after every change. Without both, an improvement is a guess.", zh: "记录 agent 做了什么，每次改动后都用同一组任务打分。少了其中一样，“变好了”就只是猜测。" },
    tools: [
      { name: "OpenTelemetry", brand: "opentelemetry", url: "https://opentelemetry.io/docs/what-is-opentelemetry/", text: { en: "An open standard for collecting traces, metrics and logs, whatever tool shows them.", zh: "收集追踪、指标和日志的开放标准，用什么工具查看都行。" } },
      { name: "LangSmith", brand: "langsmith", url: "https://docs.langchain.com/langsmith/observability", text: { en: "Traces and evaluates agents, with close support for LangGraph.", zh: "追踪和评测 agent，与 LangGraph 配合紧密。" } },
      { name: "Langfuse", brand: "langfuse", url: "https://langfuse.com/docs", text: { en: "Open source tracing, prompt versions and evaluation that you can host yourself.", zh: "开源的追踪、提示词版本管理和评测平台，可以自己部署。" } },
      { name: "Promptfoo", brand: "promptfoo", url: "https://www.promptfoo.dev/docs/intro/", text: { en: "Runs test cases against several prompts and models, and probes for weak spots.", zh: "用测试用例对比多个提示词和模型，也能主动寻找安全弱点。" } },
      { name: "Inspect", brand: "inspect", url: "https://inspect.aisi.org.uk/", text: { en: "An open source framework for writing rigorous model evaluations in Python.", zh: "用 Python 编写严谨模型评测的开源框架。" } },
    ],
  },
  {
    id: "production", icon: "rocket", lesson: "cost-and-latency",
    title: { en: "Running in production", zh: "上线运行" },
    idea: { en: "Servers restart and calls fail. A production agent saves its progress, retries safely, and has a limit on time and money.", zh: "服务器会重启，调用会失败。上线的 agent 要保存进度、安全重试，并给时间和花费设上限。" },
    tools: [
      { name: "Claude Managed Agents", brand: "claude", url: "https://platform.claude.com/docs/en/managed-agents/overview", text: { en: "Anthropic runs the agent loop for you, for long or background tasks (beta).", zh: "由 Anthropic 替你运行 agent 循环，适合长时间或后台任务（beta）。" } },
      { name: "Temporal", brand: "temporal", url: "https://docs.temporal.io/", text: { en: "Keeps long workflows going from where they stopped after a crash.", zh: "崩溃之后，让长流程从中断处继续运行。" } },
      { name: "Cloudflare Agents", brand: "cloudflare", url: "https://developers.cloudflare.com/agents/", text: { en: "Hosts agents that each keep their own state and schedule.", zh: "托管 agent，每个 agent 都有自己的状态和定时任务。" } },
      { name: "LiteLLM", brand: "litellm", url: "https://docs.litellm.ai/docs/", text: { en: "One gateway to many model providers, with retries, fallbacks and cost tracking.", zh: "用一个网关连接多家模型服务商，带重试、备用切换和成本统计。" } },
      { name: "Kubernetes", brand: "kubernetes", url: "https://kubernetes.io/docs/concepts/overview/", text: { en: "Runs and restarts your agent services in containers across many machines.", zh: "在多台机器上以容器方式运行 agent 服务，并在出错时重启。" } },
    ],
  },
];
