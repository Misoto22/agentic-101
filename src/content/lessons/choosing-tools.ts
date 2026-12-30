import type { LessonBody } from "../types";

export const choosingTools: LessonBody | null = {
  essence: {
    en: "Decide which parts of the harness you want to own. Take the rest ready-made, and start with the smallest thing that works.",
    zh: "先想清楚 harness 的哪些部件要自己掌握，其余用现成的。从够用的最小方案开始。",
  },
  sections: [
    {
      id: "three-ways",
      kind: "idea",
      title: { en: "Three ways to get a harness", zh: "得到 harness 的三种方式" },
      blocks: [
        { type: "p", text: { en: "A small online shop wants help with refunds. An agent should read the customer's message, look up the order, and prepare the refund. Any refund above a set amount waits for a manager.", zh: "一家小网店想让 agent 帮忙处理退款：读顾客留言，查订单，准备退款。超过一定金额的，要等经理批准。" } },
        { type: "p", text: { en: "The model is the easy part to choose, since you can change it later. The harder question is who writes the harness around it.", zh: "选择模型相对容易，因为以后可以更换。更难的问题是，模型外面的 harness 由谁来写。" } },
        {
          type: "terms",
          items: [
            { term: { en: "Product", zh: "产品" }, icon: "desktop", text: { en: "A finished harness you use directly, such as Claude Code. You configure it. You do not write the loop or the screen.", zh: "可以直接使用的完整 harness，例如 Claude Code。你只需配置，不用编写循环和界面。" } },
            { term: { en: "SDK or framework", zh: "SDK 或框架" }, icon: "package", text: { en: "Harness parts as a library inside your own program. You write the application and the rules around it.", zh: "把 harness 的部件做成库，放进你自己的程序。应用和业务规则由你来写。" } },
            { term: { en: "Your own loop", zh: "自己写循环" }, icon: "code", text: { en: "You call the model API and write every part yourself. A small one takes about 100 lines.", zh: "直接调用模型 API，每个部件都自己写。小型的大约 100 行。" } },
          ],
        },
        { type: "p", text: { en: "Going down this list, you gain control and take on more work. None of the three is more advanced than the others.", zh: "越往下，控制力越强，要做的工作也越多。三者没有高低之分。" } },
      ],
    },
    {
      id: "decision-path",
      kind: "mechanism",
      title: { en: "Three questions, in order", zh: "按顺序问三个问题" },
      blocks: [
        { type: "p", text: { en: "Ask the cheapest question first. Stop at the first yes.", zh: "先问代价最小的问题，遇到第一个“是”就停下。" } },
        {
          type: "scene",
          scene: {
            title: { en: "Which way for this task?", zh: "这个任务适合哪种方式？" },
            cols: 4,
            rows: 2,
            nodes: [
              { id: "product", label: { en: "Product", zh: "现成产品" }, icon: "desktop", tone: "harness", col: 1, row: 1 },
              { id: "sdk", label: { en: "Agent SDK", zh: "Agent SDK" }, icon: "package", tone: "harness", col: 2, row: 1 },
              { id: "framework", label: { en: "Framework", zh: "编排框架" }, icon: "tree", tone: "harness", col: 3, row: 1 },
              { id: "q1", label: { en: "Person uses it?", zh: "人直接用？" }, icon: "user", tone: "human", col: 1, row: 2 },
              { id: "q2", label: { en: "Files and code?", zh: "动文件？" }, icon: "folder", tone: "tool", col: 2, row: 2 },
              { id: "q3", label: { en: "Long pauses?", zh: "要久等？" }, icon: "hourglass", tone: "data", col: 3, row: 2 },
              { id: "own", label: { en: "Own loop", zh: "自写循环" }, icon: "code", tone: "harness", col: 4, row: 2 },
            ],
            edges: [["q1", "product"], ["q1", "q2"], ["q2", "sdk"], ["q2", "q3"], ["q3", "framework"], ["q3", "own"]],
            steps: [
              {
                title: { en: "Will a person drive it?", zh: "是人直接操作吗？" },
                text: { en: "If someone sits in front of it and the work fits an existing product, configure that product. You can start today.", zh: "如果有人在屏幕前操作，任务又适合某个现成产品，把它配置好就行，今天就能开始。" },
                on: ["q1", "product"],
                flow: [{ from: "q1", to: "product", label: { en: "yes", zh: "是" } }],
                card: { title: { en: "Example task", zh: "示例任务" }, by: "human", chat: [{ by: "human", text: { en: "Fix bugs in our shop’s code and let me review each change.", zh: "修我们商店代码里的 bug，每处改动都让我看过。" } }], verdict: { good: true, text: { en: "Claude Code plus a CLAUDE.md file", zh: "Claude Code + 一份 CLAUDE.md" } } },
              },
              { title: { en: "No: it lives in your app", zh: "否：它在你的程序里" }, text: { en: "The agent must start by itself, or sit behind your own page. Go on to the next question.", zh: "agent 需要自动启动，或在你自己的页面背后运行。继续问下一个问题。" }, on: ["q1", "q2"], flow: [{ from: "q1", to: "q2", label: { en: "no", zh: "否" } }] },
              {
                title: { en: "Does it work on files and code?", zh: "它要处理文件和代码吗？" },
                text: { en: "An agent SDK can bring file editing, commands, permissions and compaction with it. You write a prompt and set the limits.", zh: "agent SDK 可以自带文件编辑、命令执行、权限和 compaction。你只需写提示词，设好限制。" },
                on: ["q2", "sdk"],
                flow: [{ from: "q2", to: "sdk", label: { en: "yes", zh: "是" } }],
                panel: { title: { en: "Every night: repair broken links in the help pages", zh: "每晚修复帮助页面里的失效链接" }, code: 'from claude_agent_sdk import query, ClaudeAgentOptions\n\noptions = ClaudeAgentOptions(\n    allowed_tools=["Read", "WebFetch"],\n    permission_mode="acceptEdits",\n    max_turns=30,\n)\nasync for message in query(\n    prompt="Fix broken links in docs/",\n    options=options,\n): ...' },
              },
              { title: { en: "No: it uses your own functions", zh: "否：它只用你的函数" }, text: { en: "The refund agent looks up orders and writes records. It needs no shell and no file editing.", zh: "退款 agent 只查订单、写记录，不需要 shell，也不需要修改文件。" }, on: ["q2", "q3"], flow: [{ from: "q2", to: "q3", label: { en: "no", zh: "否" } }] },
              {
                title: { en: "Must a run survive a long wait?", zh: "运行中要不要长时间等待？" },
                text: { en: "The manager may answer tomorrow, after a server restart. Saving and restoring a half-finished run is where a framework helps.", zh: "经理可能明天才回复，期间服务器还可能重启。保存做了一半的运行再恢复，正是框架的用处。" },
                on: ["q3", "framework"],
                flow: [{ from: "q3", to: "framework", label: { en: "yes", zh: "是" } }],
                card: { title: { en: "What must survive the night", zh: "必须保留到明天的状态" }, by: "data", rows: [{ name: { en: "Order", zh: "订单" }, value: { en: "A-1042", zh: "A-1042" } }, { name: { en: "Amount", zh: "金额" }, value: { en: "$180", zh: "180 美元" } }, { name: { en: "Waiting for", zh: "等待" }, value: { en: "the manager’s yes", zh: "经理批准" } }] },
              },
              { title: { en: "No: write the loop", zh: "否：自己写循环" }, text: { en: "Sorting incoming mail takes seconds and can simply run again. A short loop you understand fully is enough.", zh: "给来信分类只需几秒，失败后可以直接重新运行。一个你能完全理解的短循环就够了。" }, on: ["q3", "own"], flow: [{ from: "q3", to: "own", label: { en: "no", zh: "否" } }] },
            ],
          },
        },
        { type: "note", tone: "key", title: { en: "Ask one thing before all three", zh: "先问一句：真的需要 agent 吗？" }, text: { en: "Check first whether the task needs an agent at all. If you can write the steps down in advance, ordinary code with one or two model calls is cheaper and easier to test.", zh: "回答上面三个问题之前，先确认这个任务是否需要 agent。如果步骤可以事先写清楚，用普通代码加一两次模型调用就够了，成本更低，也更容易测试。" } },
      ],
    },
    {
      id: "when-a-framework-earns-its-place",
      kind: "example",
      title: { en: "The refund that waits overnight", zh: "等待一夜的退款" },
      blocks: [
        { type: "p", text: { en: "Follow one refund through LangGraph, a framework that describes the work as steps (called nodes) joined by arrows. After steps, it saves the state to a store. Such a saved state is a **checkpoint**.", zh: "以一笔退款为例，了解 LangGraph 的工作方式。这个框架把工作描述成一个个步骤（叫节点），用箭头连起来，并在步骤之间把状态存下来。这份存下的状态叫 **checkpoint**（检查点）。" } },
        {
          type: "scene",
          scene: {
            title: { en: "Pause, restart, resume", zh: "暂停、重启、继续" },
            cols: 3,
            rows: 2,
            nodes: [
              { id: "customer", label: { en: "Customer", zh: "顾客" }, icon: "user", tone: "human", col: 1, row: 1 },
              { id: "graph", label: { en: "Refund agent", zh: "退款 agent" }, icon: "tree", tone: "harness", col: 2, row: 1 },
              { id: "manager", label: { en: "Manager", zh: "经理" }, icon: "hand", tone: "human", col: 3, row: 1 },
              { id: "bank", label: { en: "Payments", zh: "支付系统" }, icon: "money", tone: "tool", col: 1, row: 2 },
              { id: "store", label: { en: "Checkpoints", zh: "检查点" }, icon: "database", tone: "data", col: 2, row: 2 },
            ],
            edges: [["customer", "graph"], ["graph", "manager"], ["graph", "store"], ["graph", "bank"]],
            steps: [
              { title: { en: "A request arrives", zh: "收到请求" }, text: { en: "The agent reads the message and looks up the order. The amount is above the limit.", zh: "agent 读完留言，查到订单，发现金额超过了上限。" }, on: ["customer", "graph"], flow: [{ from: "customer", to: "graph", label: { en: "refund $180", zh: "退 $180" } }] },
              {
                title: { en: "Pause and save", zh: "暂停并保存" },
                text: { en: "The approval step calls `interrupt()`. LangGraph saves the state under a thread id and stops.", zh: "审批步骤调用 `interrupt()`。LangGraph 用 thread id 保存状态，然后停止。" },
                on: ["graph", "store", "manager"],
                flow: [{ from: "graph", to: "store", label: { en: "save state", zh: "保存状态" } }, { from: "graph", to: "manager", label: { en: "approve?", zh: "批准吗？" } }],
                panel: { title: { en: "The approval step", zh: "审批步骤" }, code: 'from langgraph.types import interrupt\n\ndef approval(state):\n    ok = interrupt({\n        "order": state["order"],\n        "amount": state["amount"],\n    })\n    return {"approved": ok}' },
              },
              { title: { en: "The server restarts", zh: "服务器重启" }, text: { en: "The program is gone from memory. The checkpoint is in a database, so the refund is still waiting.", zh: "程序已经不在内存里了，但检查点存在数据库中，这笔退款仍在等待。" }, on: ["store"] },
              {
                title: { en: "The manager says yes", zh: "经理同意了" },
                text: { en: "Next morning the same thread id brings the state back. The run goes on with the answer.", zh: "第二天早上，用同一个 thread id 取回状态，带着答复继续运行。" },
                on: ["manager", "graph", "store"],
                flow: [{ from: "manager", to: "graph", label: { en: "approved", zh: "批准" } }, { from: "store", to: "graph", label: { en: "load state", zh: "取回状态" } }],
                panel: { title: { en: "Continue the same run", zh: "继续同一次运行" }, code: 'from langgraph.types import Command\n\nconfig = {"configurable": {"thread_id": "refund-1042"}}\ngraph.invoke(Command(resume=True), config)' },
              },
              { title: { en: "Refund once", zh: "只退一次" }, text: { en: "A separate step after approval sends the money. It carries a key, so a repeated call cannot pay twice.", zh: "批准之后，由单独的步骤打款。请求带有唯一键，重复调用也不会付两次。" }, on: ["graph", "bank"], flow: [{ from: "graph", to: "bank", label: { en: "refund A-1042", zh: "退款" } }] },
            ],
          },
        },
        { type: "note", tone: "warn", title: { en: "What the framework does out of sight", zh: "框架中不易察觉的行为" }, text: { en: "When a paused LangGraph step resumes, it runs again **from its first line**. If you had sent the money before `interrupt()` in that step, it would be sent twice. A framework saves you work, and in return you must learn its rules.", zh: "LangGraph 里暂停的步骤恢复时，会**从第一行重新运行**。如果在同一步里先打款、再调用 `interrupt()`，就会打款两次。框架减少了你的工作，但你也需要了解它的规则。" } },
      ],
    },
    {
      id: "weigh-it",
      kind: "practice",
      title: { en: "What you gain and what gets hidden", zh: "框架带来什么，又隐藏什么" },
      blocks: [
        {
          type: "table",
          head: [{ en: "Need", zh: "需求" }, { en: "What a framework gives", zh: "框架给你的" }, { en: "What to check", zh: "你要确认的" }],
          rows: [
            [{ en: "State", zh: "状态" }, { en: "One place for the data that moves between steps", zh: "步骤之间传递的数据有统一的存放处" }, { en: "Can you print the whole state at any step?", zh: "任何一步都能打印出完整状态吗？" }],
            [{ en: "Resuming", zh: "恢复" }, { en: "Save points, pauses and restarts", zh: "存档点、暂停和重启" }, { en: "Which code runs again after a restart?", zh: "重启后，哪些代码会再运行一次？" }],
            [{ en: "Tracing", zh: "追踪" }, { en: "A record of every step, often with little setup", zh: "每一步都有记录，往往配置很少" }, { en: "Can you see the exact text sent to the model?", zh: "能看到发给模型的原文吗？" }],
          ],
        },
        { type: "p", text: { en: "The last check matters most. When an answer is wrong, you need the exact request. If the framework makes it hard to see, fixing prompts turns into guessing.", zh: "最后一项最重要。答案出错时，你需要看到请求原文。如果框架让它很难看到，修改提示词就只能靠猜测。" } },
        {
          type: "sorter",
          data: {
            prompt: { en: "Which way would you start? Choose for each task.", zh: "你会从哪种方式开始？请为每个任务选择一种。" },
            bins: [
              { id: "product", label: { en: "Product", zh: "产品" }, tone: "human" },
              { id: "sdk", label: { en: "SDK or framework", zh: "SDK 或框架" }, tone: "harness" },
              { id: "own", label: { en: "Own loop", zh: "自写循环" }, tone: "neutral" },
            ],
            items: [
              { label: { en: "You want help refactoring your own project", zh: "想借助工具重构自己的项目" }, bin: "product", icon: "code", why: { en: "A person drives it and coding products already do this well.", zh: "由人操作，而编程类产品本来就擅长这件事。" } },
              { label: { en: "A loan request that waits days for documents", zh: "需要等待几天材料的贷款申请" }, bin: "sdk", icon: "hourglass", why: { en: "The run must survive restarts. Saved state is the reason to take a framework.", zh: "运行必须能在重启后继续，保存状态正是选用框架的理由。" } },
              { label: { en: "A helper that answers from two of your functions", zh: "只用你两个函数来回答的小助手" }, bin: "own", icon: "tool", why: { en: "Two tools and short runs. A small loop is easier to read than a new library.", zh: "两个工具，运行又短。一个小循环比一个新的库更容易理解。" } },
              { label: { en: "A nightly job that updates files in a repository", zh: "每晚自动更新代码仓库文件的任务" }, bin: "sdk", icon: "timer", why: { en: "It needs file tools and limits, with nobody at the screen. An agent SDK brings them.", zh: "需要文件工具和限制，又没有人在屏幕前，agent SDK 自带这些功能。" } },
              { label: { en: "Learning how agents work", zh: "想了解 agent 的原理" }, bin: "own", icon: "graduate", why: { en: "Writing the loop once makes every product easier to understand.", zh: "亲自写一次循环，之后理解任何产品都更容易。" } },
            ],
          },
        },
        { type: "p", text: { en: "Whatever you choose, keep three things in your own code: the tool functions, the permission rules, and the tests that judge results. Then you can change the harness later without starting over.", zh: "无论选哪种，有三样东西要留在自己的代码里：工具函数、权限规则、判断结果好坏的测试。这样以后更换 harness 时，不必从头开始。" } },
      ],
    },
    {
      id: "compare",
      kind: "tools",
      title: { en: "Five libraries, side by side", zh: "五个库的对比" },
      blocks: [
        { type: "p", text: { en: "Checked against each project's own documentation in December 2026.", zh: "以下内容于 2026 年 12 月对照各项目的官方文档核实。" } },
        {
          type: "table",
          head: [{ en: "Library", zh: "库" }, { en: "What it is", zh: "它是什么" }, { en: "Choose it when", zh: "适合的情况" }],
          rows: [
            [{ en: "Claude Agent SDK", zh: "Claude Agent SDK" }, { en: "Claude Code as a library for Python and TypeScript, with its tools, permissions, sessions and hooks", zh: "把 Claude Code 做成 Python 和 TypeScript 库，自带工具、权限、会话和 hooks" }, { en: "Your app needs an agent that works on files and commands", zh: "程序里需要一个能处理文件和命令的 agent" }],
            [{ en: "LangGraph", zh: "LangGraph" }, { en: "A low-level runtime for long-running agents with saved state. It does not dictate prompts", zh: "面向长时间运行 agent 的底层运行时，能保存状态，不规定提示词怎么写" }, { en: "Runs pause, resume, or mix fixed steps with model steps", zh: "运行需要暂停和恢复，或要把固定步骤与模型步骤结合起来" }],
            [{ en: "OpenAI Agents SDK", zh: "OpenAI Agents SDK" }, { en: "A small set of parts: agents, handoffs, guardrails, sessions, tracing", zh: "一组精简的部件：agent、交接、护栏、会话、追踪" }, { en: "Several agents hand work to each other", zh: "多个 agent 之间要交接工作" }],
            [{ en: "Google ADK", zh: "Google ADK" }, { en: "An open source kit to build, evaluate and deploy agents, in several languages", zh: "开源工具包，用来构建、评测和部署 agent，支持多种语言" }, { en: "You build on Google Cloud, or need Java, Go or Kotlin", zh: "在 Google Cloud 上开发，或要用 Java、Go、Kotlin" }],
            [{ en: "Tool runner in the Anthropic SDK", zh: "Anthropic SDK 的 tool runner" }, { en: "A helper, in beta, that runs the loop over functions you write", zh: "一个处于 beta 阶段的辅助工具，为你编写的函数运行循环" }, { en: "You want your own tools without writing the loop", zh: "想使用自己的工具，但不想编写循环" }],
          ],
        },
        { type: "note", tone: "example", title: { en: "Who runs it is a separate question", zh: "由谁来运行，是另一个问题" }, text: { en: "The libraries above run on your machines. With Claude Managed Agents, Anthropic runs the loop and can host the sandbox too. It is in beta, and it suits long jobs when you do not want to operate servers.", zh: "上面这些库运行在你自己的机器上。使用 Claude Managed Agents 时，循环由 Anthropic 运行，沙箱也可以由它托管。它目前是 beta 版，适合耗时长、又不想自己维护服务器的任务。" } },
      ],
    },
  ],
  tools: [
    { name: "Claude Agent SDK", brand: "claude", url: "https://code.claude.com/docs/en/agent-sdk/overview", text: { en: "The Claude Code harness inside your own Python or TypeScript program.", zh: "把 Claude Code 的 harness 放进你自己的 Python 或 TypeScript 程序。" } },
    { name: "LangGraph", brand: "langgraph", url: "https://docs.langchain.com/oss/python/langgraph/overview", text: { en: "For runs that must pause, survive a restart and continue.", zh: "适合需要暂停、并能在重启后继续的运行。" } },
    { name: "OpenAI Agents SDK", brand: "openai", url: "https://openai.github.io/openai-agents-python/", text: { en: "For agents that pass work to each other, with tracing included.", zh: "适合多个 agent 互相交接工作，自带追踪。" } },
    { name: "Google ADK", brand: "google-adk", url: "https://adk.dev/", text: { en: "For building, evaluating and deploying agents in several languages.", zh: "用多种语言构建、评测和部署 agent。" } },
  ],
  quiz: [
    { q: { en: "You want an agent to fix bugs in your shop's code while you review every change. Where do you start?", zh: "你想让 agent 修复商店代码里的 bug，并由你审查每处改动。应该从哪里开始？" }, options: [{ en: "Configure an existing coding product", zh: "配置一个现成的编程产品" }, { en: "Write a loop on the model API", zh: "基于模型 API 编写循环" }, { en: "Build a graph of steps in LangGraph", zh: "用 LangGraph 搭建步骤图" }], answer: 0, miss: { 1: { en: "You would spend weeks rebuilding what a finished product already does.", zh: "你要花很多时间，重新实现现成产品已有的功能。" }, 2: { en: "A graph suits fixed steps. Here a person guides the work and reviews it.", zh: "步骤图适合流程固定的任务，而这里由人来引导和审查。" } }, why: { en: "A person drives the work and coding products already do it well, so configuration is enough.", zh: "这项工作由人操作，现成的编程产品已经很擅长，只需配置即可。" } },
    { q: { en: "In LangGraph, one step sends an email and then calls `interrupt()`. When the run resumes, the email is sent again.", zh: "在 LangGraph 里，某一步先发送邮件，再调用 `interrupt()`。恢复运行时，邮件会再发送一次。" }, answer: true, why: { en: "The step runs again from its first line. Put such actions in a later step.", zh: "这一步会从第一行重新运行。这类动作应放到后面的步骤里。" } },
    { q: { en: "You may switch frameworks next year. What should you keep in your own code? Choose all that apply.", zh: "明年可能要更换框架。哪些内容应该留在自己的代码里？" }, options: [{ en: "The framework's internal prompts", zh: "框架内部的提示词" }, { en: "The tool functions", zh: "工具函数" }, { en: "The permission rules", zh: "权限规则" }, { en: "The tests that judge results", zh: "判断结果好坏的测试" }], answer: [1, 2, 3], miss: { 0: { en: "They were written for that framework, and a new one brings its own.", zh: "它们是为那个框架写的，新框架会有自己的提示词。" } }, why: { en: "Tools, rules and tests describe your business and work with any harness. The internal prompts belong to the framework and are replaced with it.", zh: "工具、规则和测试描述的是你的业务，可以配合任何 harness 使用。内部提示词属于框架，会随框架一起更换。" } },
    { q: { en: "Which need is the strongest reason to add a framework such as LangGraph?", zh: "下面哪个需求最能说明应该引入 LangGraph 这样的框架？" }, options: [{ en: "The agent has two tools and each run takes a few seconds", zh: "agent 有两个工具，每次运行只需几秒" }, { en: "The answers are often wrong and you want a smarter model", zh: "回答经常出错，想要更聪明的模型" }, { en: "A run must wait for a person and continue after a restart", zh: "运行要等待人的答复，并在重启后继续" }], answer: 2, miss: { 0: { en: "A short loop of your own handles this. Nothing needs to be saved or resumed.", zh: "自己写一个简短的循环就够了，不需要保存或恢复。" }, 1: { en: "A framework runs the same model. Better context or a stronger model would help more.", zh: "框架运行的还是同一个模型。改进上下文或换用更强的模型，效果会更好。" } }, why: { en: "Saving and restoring a half-finished run is what a framework helps with. It does not change the model.", zh: "保存并恢复执行到一半的运行，正是框架的用处。框架不会让模型变得更聪明。" } },
  ],
  sources: [
    { label: "Claude Agent SDK overview", url: "https://code.claude.com/docs/en/agent-sdk/overview" },
    { label: "Anthropic: Building effective agents", url: "https://www.anthropic.com/engineering/building-effective-agents" },
    { label: "LangGraph: Interrupts", url: "https://docs.langchain.com/oss/python/langgraph/interrupts" },
    { label: "Claude Managed Agents overview", url: "https://platform.claude.com/docs/en/managed-agents/overview" },
  ],
};
