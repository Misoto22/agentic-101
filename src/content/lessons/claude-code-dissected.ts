import type { LessonBody } from "../types";

export const claudeCodeDissected: LessonBody | null = {
  essence: {
    en: "Claude Code is a harness. Every part you studied is in it under a product name, and the Claude model inside can be switched.",
    zh: "Claude Code 是一个 harness。前面学过的每个部件它都有，只是叫法不同。里面用哪个 Claude 模型，可以随时切换。",
  },
  sections: [
    {
      id: "a-harness-with-a-socket",
      kind: "idea",
      title: { en: "A harness with a socket for the model", zh: "一个给模型留了插槽的 harness" },
      blocks: [
        { type: "p", text: { en: "You now know the parts of a harness: a loop, tools, context, memory, compaction, permissions, and ways to extend them. This lesson finds each one in a product you can install today.", zh: "你已经认识了 harness 的部件：循环、工具、上下文、记忆、压缩、权限，以及扩展它们的方法。这一课会在一个现在就能安装的产品里，逐一找到这些部件。" } },
        { type: "p", text: { en: "Claude Code runs on your computer. The model runs on a server. Type `/model` during a session and you can move from Opus to Sonnet, Haiku or Fable. Your files, tools, rules and conversation stay where they are.", zh: "Claude Code 运行在你的电脑上，模型运行在服务器上。在会话里输入 `/model`，就可以从 Opus 切换到 Sonnet、Haiku 或 Fable。文件、工具、规则和对话都留在原处。" } },
        {
          type: "code",
          lang: "bash",
          title: { en: "Same harness, two different models", zh: "同一个 harness，两个不同的模型" },
          code: 'claude --model opus     # start with an Opus model\nclaude --model sonnet   # same program, a different model inside',
        },
        { type: "note", tone: "key", title: { en: "Two questions to keep apart", zh: "区分两个问题" }, text: { en: "“Which model should I use?” is about how well it decides. “How should I set up Claude Code?” is about what it can see and do. This lesson is about the second question.", zh: "“该用哪个模型”问的是它的判断能力，“Claude Code 该怎么配置”问的是它能看到什么、能做什么。这一课讲的是后一个问题。" } },
      ],
    },
    {
      id: "find-each-part",
      kind: "mechanism",
      title: { en: "Find each part in the product", zh: "在产品里找到每个部件" },
      blocks: [
        { type: "p", text: { en: "Choose a part to see what Claude Code calls it, and what you would lose without it.", zh: "选择一个部件，查看它在 Claude Code 里的名称，以及缺少它的后果。" } },
        {
          type: "parts",
          data: {
            center: { en: "Claude Code", zh: "Claude Code" },
            parts: [
              { id: "loop", icon: "loop", label: { en: "Loop", zh: "循环" }, does: { en: "The agentic loop: gather context, act, check the result, repeat. Press `Esc` to stop it at any moment.", zh: "agentic loop：收集信息、执行动作、检查结果，然后重复。随时可以按 `Esc` 停止。" }, without: { en: "You get one answer and have to carry out every step yourself.", zh: "你只会得到一次回答，每一步都要自己执行。" } },
              { id: "tools", icon: "tool", label: { en: "Tools", zh: "工具" }, does: { en: "Built-in tools such as `Read`, `Edit`, `Write`, `Bash`, `WebSearch` and `WebFetch`.", zh: "内置工具，例如 `Read`、`Edit`、`Write`、`Bash`、`WebSearch` 和 `WebFetch`。" }, without: { en: "The model can describe a fix but cannot make it.", zh: "模型能说明如何修复，但无法实际修改。" } },
              { id: "context", icon: "stack", label: { en: "Context", zh: "上下文" }, does: { en: "Collects your message, instructions, file contents and command output for each call. `/context` shows what takes up the space.", zh: "每次调用前，把你的消息、说明、文件内容和命令输出放到一起。`/context` 可以查看空间被哪些内容占用。" }, without: { en: "The model answers without having seen your project.", zh: "模型没见过你的项目，只能凭空回答。" } },
              { id: "memory", icon: "memory", label: { en: "Memory", zh: "记忆" }, does: { en: "`CLAUDE.md` holds rules you write. Auto memory holds notes Claude writes. Both are plain files, read when a session starts.", zh: "`CLAUDE.md` 放你写的规则，auto memory 放 Claude 自己记的笔记。两者都是普通文件，会话开始时读入。" }, without: { en: "Every session starts from zero and you repeat yourself.", zh: "每次会话都从零开始，同样的内容要反复说明。" } },
              { id: "compaction", icon: "scissors", label: { en: "Compaction", zh: "压缩" }, does: { en: "It replaces a long conversation with a summary. It runs by itself near the limit, or when you type `/compact`.", zh: "用一段摘要替换很长的对话，英文叫 compaction。快到上限时自动进行，也可以输入 `/compact` 手动触发。" }, without: { en: "A long task stops when the context window is full.", zh: "上下文窗口填满后，长任务就无法继续。" } },
              { id: "permissions", icon: "shield", label: { en: "Permissions", zh: "权限" }, does: { en: "Allow, ask and deny rules, plus permission modes. Manual mode asks you before edits. Auto mode lets a classifier review actions and block risky ones.", zh: "允许、询问、拒绝三类规则，再加上权限模式。Manual 模式在改文件前先问你；auto 模式由一个分类器审查动作，拦截有风险的动作。" }, without: { en: "Any request the model writes would run at once.", zh: "模型写下的任何请求都会立刻执行。" } },
              { id: "sandbox", icon: "lock", label: { en: "Sandbox", zh: "沙箱" }, does: { en: "The operating system limits where shell commands may write and connect. It is off until you turn it on.", zh: "由操作系统限制 shell 命令能写到哪里、能连到哪里。默认关闭，需要你自己打开。" }, without: { en: "An approved command can reach everything your account can reach.", zh: "命令一旦获准，就能访问你的账号可以访问的一切。" } },
              { id: "hooks", icon: "hook", label: { en: "Hooks", zh: "Hooks" }, does: { en: "Your own scripts, run at fixed moments such as `PreToolUse` and `PostToolUse`.", zh: "你自己的脚本，在固定时刻运行，例如 `PreToolUse` 和 `PostToolUse`。" }, without: { en: "“Always run the linter” is a request the model may forget.", zh: "“每次都要运行 linter”只是一项请求，模型可能会忘记。" } },
              { id: "skills", icon: "notebook", label: { en: "Skills", zh: "Skills" }, does: { en: "A folder with a `SKILL.md`. Claude sees the short description first and loads the full text only when it is used.", zh: "一个带 `SKILL.md` 的文件夹。Claude 先看到简短描述，用到时才载入全文。" }, without: { en: "You paste the same checklist into every chat.", zh: "同一份清单，每次对话都要重新粘贴。" } },
              { id: "mcp", icon: "plug", label: { en: "MCP", zh: "MCP" }, does: { en: "Connects outside tools such as an issue tracker or a database. By default, full tool definitions load only when needed.", zh: "接入外部工具，例如工单系统或数据库。默认情况下，完整的工具定义用到时才加载。" }, without: { en: "You copy data by hand from other systems.", zh: "只能手动从别的系统里复制数据。" } },
              { id: "subagents", icon: "tree", label: { en: "Subagents", zh: "子 agent" }, does: { en: "The `Agent` tool gives a side task its own context window. Only the result comes back.", zh: "`Agent` 工具让支线任务拥有自己的上下文窗口，只把结果带回来。" }, without: { en: "Search results fill up the main conversation.", zh: "搜索结果会塞满主对话。" } },
            ],
          },
        },
        { type: "note", tone: "warn", title: { en: "Rules and limits are different things", zh: "规则与限制不同" }, text: { en: "`CLAUDE.md` is text the model reads, so it guides. Permission rules and hooks are carried out by the program, so they hold even when the model forgets. The sandbox adds a second layer, but the docs say it is no full security boundary. For code you do not trust, use a container or a virtual machine.", zh: "`CLAUDE.md` 是给模型读的文字，作用是引导。权限规则和 hooks 由程序执行，即使模型忘记也仍然生效。沙箱提供了第二层保护，但官方文档说明它算不上完整的安全边界。处理不信任的代码时，请用容器或虚拟机。" } },
      ],
    },
    {
      id: "one-session",
      kind: "example",
      title: { en: "One session, step by step", zh: "逐步了解一次会话" },
      blocks: [
        { type: "p", text: { en: "A shop has a bug: a cart with a discount shows a total that is one cent too high. You open Claude Code in Manual mode and ask for a fix. The panels are shortened examples.", zh: "某商店有个 bug：购物车用了折扣后，总价多出一分钱。你用 Manual 模式打开 Claude Code，让它修复。面板里是简化过的示例。" } },
        {
          type: "scene",
          scene: {
            title: { en: "“The cart total is off by one cent”", zh: "“购物车总价差了一分钱”" },
            cols: 3,
            rows: 3,
            nodes: [
              { id: "memory", label: { en: "Memory files", zh: "记忆文件" }, icon: "memory", tone: "data", col: 2, row: 1 },
              { id: "you", label: { en: "You", zh: "你" }, icon: "user", tone: "human", col: 1, row: 2 },
              { id: "cc", label: { en: "Claude Code", zh: "Claude Code" }, icon: "harness", tone: "harness", col: 2, row: 2 },
              { id: "model", label: { en: "Claude model", zh: "模型" }, icon: "brain", tone: "model", col: 3, row: 2 },
              { id: "hook", label: { en: "Your hook", zh: "你的 hook" }, icon: "hook", tone: "harness", col: 1, row: 3 },
              { id: "project", label: { en: "Project", zh: "项目" }, icon: "folder", tone: "tool", col: 2, row: 3 },
              { id: "explore", label: { en: "Explore agent", zh: "Explore" }, icon: "search", tone: "harness", col: 3, row: 3 },
            ],
            edges: [["memory", "cc"], ["you", "cc"], ["cc", "model"], ["cc", "hook"], ["cc", "project"], ["cc", "explore"]],
            steps: [
              {
                title: { en: "The session starts", zh: "会话开始" },
                text: { en: "Before you type anything, the harness reads your rules and the index of its own notes.", zh: "你还没输入，harness 就先读入了你写的规则，以及它自己笔记的索引。" },
                on: ["memory", "cc"],
                flow: [{ from: "memory", to: "cc", label: { en: "rules, notes", zh: "规则和笔记" } }],
                panel: { title: { en: "CLAUDE.md, written by you", zh: "CLAUDE.md，由你编写" }, code: "# Shop\n- Run tests with `pnpm test`\n- Money is stored in cents\n- Never edit files in `generated/`" },
              },
              {
                title: { en: "You ask, the model decides", zh: "你提问，模型做决定" },
                text: { en: "The harness sends your sentence together with the rules and the tool list. The model wants to find the code first.", zh: "harness 把你的描述连同规则和工具清单一起发送。模型决定先找到相关代码。" },
                on: ["you", "cc", "model"],
                flow: [{ from: "you", to: "cc", label: { en: "bug report", zh: "问题描述" } }, { from: "cc", to: "model", label: { en: "full context", zh: "完整上下文" } }],
              },
              {
                title: { en: "A subagent searches", zh: "子 agent 去搜索" },
                text: { en: "A built-in subagent called Explore reads many files in its own context window. One short answer returns.", zh: "名叫 Explore 的内置子 agent 在自己的上下文窗口里读了很多文件，只带回一段简短的答案。" },
                on: ["cc", "explore"],
                flow: [{ from: "cc", to: "explore", label: { en: "find the code", zh: "找代码" } }, { from: "explore", to: "cc", label: { en: "one file name", zh: "一个文件名" } }],
                card: { title: { en: "The tool call the model wrote", zh: "模型写下的工具调用" }, by: "model", rows: [{ name: { en: "Tool", zh: "工具" }, value: { en: "Agent", zh: "Agent" } }, { name: { en: "Which one", zh: "选用哪个" }, value: { en: "Explore", zh: "Explore" } }, { name: { en: "Question", zh: "任务" }, value: { en: "Where is the discount applied to the cart total?", zh: "购物车总价的折扣是在哪里计算的？" } }] },
              },
              {
                title: { en: "Permission, then the edit", zh: "先过权限，再改文件" },
                text: { en: "The model asks for a change. In Manual mode the harness shows it to you and waits. You say yes, and the file is changed.", zh: "模型请求修改。Manual 模式下，harness 向你展示改动，并等待答复。你同意之后，文件才被改动。" },
                on: ["model", "cc", "you", "project"],
                flow: [{ from: "model", to: "cc", label: { en: "edit request", zh: "修改请求" } }, { from: "you", to: "cc", label: { en: "yes", zh: "同意" } }, { from: "cc", to: "project", label: { en: "change file", zh: "改文件" } }],
                card: { title: { en: "The edit you approved", zh: "你批准的改动" }, by: "human", rows: [{ name: { en: "File", zh: "文件" }, value: { en: "src/cart.ts", zh: "src/cart.ts" } }, { name: { en: "Before", zh: "改前" }, value: { en: "Math.ceil(total * rate)", zh: "Math.ceil(total * rate)" }, mark: "bad" }, { name: { en: "After", zh: "改后" }, value: { en: "Math.round(total * rate)", zh: "Math.round(total * rate)" }, mark: "good" }] },
              },
              {
                title: { en: "Your hook runs", zh: "你的 hook 运行" },
                text: { en: "After each edit, the harness starts your lint script. The model did not ask for it. If the script exits with code 2, its error text goes to the model.", zh: "每次修改之后，harness 都会启动你的 lint 脚本，这不需要模型来请求。如果脚本以代码 2 退出，错误信息会交给模型。" },
                on: ["cc", "hook"],
                flow: [{ from: "cc", to: "hook", label: { en: "file changed", zh: "文件已改" } }, { from: "hook", to: "cc", label: { en: "lint is clean", zh: "检查通过" } }],
              },
              {
                title: { en: "Check the work", zh: "验证结果" },
                text: { en: "The rule in `CLAUDE.md` told the model which command runs the tests. An allow rule for this command lets it run without a question.", zh: "`CLAUDE.md` 里的规则告诉了模型该用哪条命令运行测试。这条命令已在允许规则里，所以不再询问。" },
                on: ["cc", "project", "model"],
                flow: [{ from: "cc", to: "project", label: { en: "pnpm test", zh: "pnpm test" } }, { from: "cc", to: "model", label: { en: "test output", zh: "测试输出" } }],
                panel: { title: { en: "What the Bash tool returned", zh: "Bash 工具返回的内容" }, code: "$ pnpm test\n\n PASS  cart total with discount\n PASS  cart total without discount\n\n 2 passed" },
              },
              {
                title: { en: "The answer, and a note", zh: "给出答案，留下笔记" },
                text: { en: "The model has nothing left to request, so the loop ends. It may also save a lesson to auto memory for the next session.", zh: "模型没有新的请求，循环结束。它也可能把学到的东西存进 auto memory，留给下次会话。" },
                on: ["model", "cc", "you", "memory"],
                flow: [{ from: "cc", to: "you", label: { en: "“Fixed”", zh: "“修好了”" } }, { from: "cc", to: "memory", label: { en: "new note", zh: "新笔记" } }],
              },
            ],
          },
        },
        { type: "p", text: { en: "Had the session gone on for hours, compaction would have replaced the conversation with a summary. The project's main `CLAUDE.md` and auto memory are then read from disk again, which is why lasting rules belong in a file.", zh: "如果会话持续几个小时，compaction 会把对话换成摘要。随后，项目主 `CLAUDE.md` 和 auto memory 会从磁盘重新读入，所以长期规则应该写进文件。" } },
      ],
    },
    {
      id: "set-it-up",
      kind: "practice",
      title: { en: "Put each need in the right part", zh: "为每个需求选择合适的部件" },
      blocks: [
        { type: "p", text: { en: "Most setup mistakes come from using the wrong part. Start from the need.", zh: "配置问题大多源于用错了部件。应从需求出发。" } },
        {
          type: "table",
          head: [{ en: "You want", zh: "你想要" }, { en: "Use", zh: "用什么" }, { en: "Because", zh: "原因" }],
          rows: [
            [{ en: "Claude to know a fact about the project every time", zh: "让 Claude 每次都知道项目里的某个事实" }, { en: "`CLAUDE.md`", zh: "`CLAUDE.md`" }, { en: "It is read at every start. Keep it short, since it always takes up space.", zh: "每次启动都会读。它一直占空间，所以要写短。" }],
            [{ en: "A long procedure for releases", zh: "一套较长的发布流程" }, { en: "A skill", zh: "一个 skill" }, { en: "The full text loads only when used.", zh: "全文用到时才载入。" }],
            [{ en: "Something to happen after every edit", zh: "每次修改后都要做某件事" }, { en: "A hook", zh: "一个 hook" }, { en: "The program does it, whether or not the model remembers.", zh: "由程序执行，与模型是否记得无关。" }],
            [{ en: "A command that must never run", zh: "某个命令绝不能执行" }, { en: "A deny rule", zh: "一条拒绝规则" }, { en: "Deny is checked before ask and allow, in every mode. It matches command text, so add a sandbox for strong limits.", zh: "在任何模式下，拒绝都先于询问和允许检查。它匹配的是命令文字，要更强的限制请再加沙箱。" }],
            [{ en: "Tickets from another system", zh: "读取另一个系统里的工单" }, { en: "An MCP server", zh: "一个 MCP 服务器" }, { en: "It connects tools that live outside your project.", zh: "它负责接入项目之外的工具。" }],
          ],
        },
        {
          type: "code",
          lang: "json",
          title: { en: ".claude/settings.json for the shop", zh: "这个商店项目的 .claude/settings.json" },
          code: `{
  "permissions": {
    "allow": ["Bash(pnpm test *)"],
    "ask": ["Bash(git commit *)"],
    "deny": ["Bash(git push *)"]
  },
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          { "type": "command", "command": "./scripts/lint-check.sh" }
        ]
      }
    ]
  }
}`,
        },
        { type: "p", text: { en: "As an exercise, run `/context` in a project of your own. Find the largest item, then decide whether it needs to be there from the start.", zh: "作为练习，可以在自己的项目里运行 `/context`，找出占用最多的一项，再判断它是否需要在会话开始时就载入。" } },
      ],
    },
    {
      id: "same-parts-elsewhere",
      kind: "tools",
      title: { en: "The same parts in other coding harnesses", zh: "其他编程 harness 里的相同部件" },
      blocks: [
        { type: "p", text: { en: "Learn the parts once and you can read any of these products. The names below come from each product's own documentation, checked in December 2026.", zh: "了解这些部件之后，就能看懂下面的任何一个产品。下表的名称来自各产品自己的官方文档，核对于 2026 年 12 月。" } },
        {
          type: "table",
          head: [{ en: "Harness", zh: "Harness" }, { en: "Rules it reads", zh: "读取的规则" }, { en: "Compaction", zh: "压缩" }, { en: "Who may act", zh: "如何授权" }, { en: "Extend it", zh: "扩展方式" }],
          rows: [
            [{ en: "Claude Code", zh: "Claude Code" }, { en: "`CLAUDE.md`, or `AGENTS.md` when there is none", zh: "`CLAUDE.md`；没有时读 `AGENTS.md`" }, { en: "Automatic, `/compact`", zh: "自动，或 `/compact`" }, { en: "Rules, modes, optional sandbox", zh: "规则、模式、可选沙箱" }, { en: "Skills, MCP, hooks, subagents", zh: "Skills、MCP、hooks、子 agent" }],
            [{ en: "Codex", zh: "Codex" }, { en: "`AGENTS.md`", zh: "`AGENTS.md`" }, { en: "Automatic, `/compact`", zh: "自动，或 `/compact`" }, { en: "Approvals plus a system sandbox, network off by default", zh: "审批加系统沙箱，默认断网" }, { en: "Skills, MCP, hooks, subagents", zh: "Skills、MCP、hooks、子 agent" }],
            [{ en: "Grok Build (was Cursor)", zh: "Grok Build（原 Cursor）" }, { en: "`.cursor/rules`, `AGENTS.md`", zh: "`.cursor/rules`、`AGENTS.md`" }, { en: "Older messages are summarised near the limit", zh: "接近上限时，把较早的消息压成摘要" }, { en: "Run modes: Auto-review, Allowlist, Run Everything", zh: "运行模式：Auto-review、Allowlist、Run Everything" }, { en: "Skills, MCP, hooks, subagents", zh: "Skills、MCP、hooks、子 agent" }],
            [{ en: "Gemini CLI", zh: "Gemini CLI" }, { en: "`GEMINI.md`", zh: "`GEMINI.md`" }, { en: "`/compress`", zh: "`/compress`" }, { en: "Confirmation, policy rules, optional sandbox", zh: "确认、策略规则、可选沙箱" }, { en: "Skills, MCP, hooks, subagents", zh: "Skills、MCP、hooks、子 agent" }],
            [{ en: "OpenCode", zh: "OpenCode" }, { en: "`AGENTS.md`, or `CLAUDE.md` when there is none", zh: "`AGENTS.md`；没有时读 `CLAUDE.md`" }, { en: "Automatic summary that keeps recent messages", zh: "自动摘要，并保留最近的消息" }, { en: "Allow, ask and deny rules", zh: "允许、询问、拒绝规则" }, { en: "Skills, MCP, plugins with hooks, subagents", zh: "Skills、MCP、带 hook 的插件、子 agent" }],
          ],
        },
        { type: "note", tone: "warn", title: { en: "Names move quickly", zh: "名称变化很快" }, text: { en: "SpaceX bought Cursor in August 2026 and renamed it Grok Build on 30 November. Gemini CLI is now meant for company licences and paid API keys; Google points individual users to Antigravity CLI. The parts stayed the same.", zh: "SpaceX 在 2026 年 8 月收购了 Cursor，11 月 30 日把它改名为 Grok Build。Gemini CLI 如今面向企业许可和付费 API key，个人用户被 Google 引导到 Antigravity CLI。各个部件没有变化。" } },
      ],
    },
  ],
  tools: [
    { name: "Claude Code", brand: "claude-code", url: "https://code.claude.com/docs/en/how-claude-code-works", text: { en: "The harness in this lesson. It runs Claude models in the terminal, a desktop app, editors and the cloud.", zh: "这一课拆解的 harness，可在终端、桌面应用、编辑器和云端运行 Claude 模型。" } },
    { name: "Codex", brand: "codex", url: "https://learn.chatgpt.com/docs/codex/cli", text: { en: "OpenAI's coding harness, with a system sandbox on by default.", zh: "OpenAI 的编程 harness，默认启用系统沙箱。" } },
    { name: "Grok Build (was Cursor)", brand: "cursor", url: "https://cursor.com/docs", text: { en: "A coding harness built around an editor. You choose the model for each task.", zh: "围绕编辑器构建的编程 harness，每个任务都可以选择模型。" } },
    { name: "OpenCode", brand: "opencode", url: "https://opencode.ai/docs/", text: { en: "An open source coding harness. You connect the model provider you want, and you can read the code of every part.", zh: "开源的编程 harness。可以接入你选择的模型服务商，每个部件的代码都可以阅读。" } },
  ],
  quiz: [
    { q: { en: "Your team has a long release checklist that is needed once a month. Where does it fit best?", zh: "你的团队有一份很长的发布清单，每月用一次。放在哪里最合适？" }, options: [{ en: "In `CLAUDE.md`, so that it is always read", zh: "写进 `CLAUDE.md`，每次都会读到" }, { en: "In a skill, so that it loads when used", zh: "做成 skill，用到时才载入" }, { en: "In a deny rule, so that nothing is skipped", zh: "写成拒绝规则，避免漏掉步骤" }], answer: 1, miss: { 0: { en: "It would take up space in every session, for something you need once a month.", zh: "每月只用一次的内容，却会在每次会话里占用空间。" }, 2: { en: "A deny rule blocks actions. It cannot hold a list of steps.", zh: "拒绝规则用来阻止操作，不能用来记录步骤。" } }, why: { en: "A skill loads its full text only when it is used. In `CLAUDE.md` the list would take up space in every session.", zh: "skill 用到时才载入全文。写进 `CLAUDE.md` 的话，这份清单会在每次会话里占用空间。" } },
    { q: { en: "After you approve a shell command, an active sandbox still limits what the command can do.", zh: "你批准一条 shell 命令之后，已开启的沙箱仍会限制它能做什么。" }, answer: true, why: { en: "Permission decides whether a command starts. The sandbox limits where it can write and connect while it runs.", zh: "权限决定命令能否开始执行，沙箱则在运行时限制它能写到哪里、连到哪里。" } },
    { q: { en: "After a long session, Claude no longer follows a rule you typed in your first message. What most likely happened?", zh: "会话持续很久之后，Claude 不再遵守你在第一条消息里写的规则。最可能的原因是什么？" }, options: [{ en: "Compaction summarised the early messages", zh: "compaction 把早期消息压缩成了摘要" }, { en: "The model was retrained during the session", zh: "模型在会话期间被重新训练" }, { en: "The sandbox blocked the rule from being read", zh: "沙箱阻止了这条规则被读取" }], answer: 0, miss: { 1: { en: "A session does not train the model. Look at what the model can still read.", zh: "会话不会训练模型。想一想，模型现在还能读到什么？" }, 2: { en: "The sandbox limits commands. Your message was never behind it.", zh: "沙箱限制的是命令，与你发送的消息无关。" } }, why: { en: "A summary can drop details. A rule that must last belongs in `CLAUDE.md`, which is read from disk again.", zh: "摘要可能会丢掉细节。要长期生效的规则应写进 `CLAUDE.md`，它会从磁盘重新读入。" } },
    { q: { en: "Which of these take effect even when the model forgets about them? Choose all that apply.", zh: "哪些设置在模型忘记时仍然生效？" }, options: [{ en: "A rule in `CLAUDE.md` to run the formatter", zh: "`CLAUDE.md` 里要求运行格式化工具的规则" }, { en: "A `PostToolUse` hook that runs the formatter", zh: "运行格式化工具的 `PostToolUse` hook" }, { en: "A skill that describes how to format code", zh: "说明如何格式化代码的 skill" }, { en: "A deny rule for `git push`", zh: "针对 `git push` 的拒绝规则" }], answer: [1, 3], miss: { 0: { en: "The file is loaded at every start, but the model still has to choose to follow it.", zh: "这个文件每次启动都会载入，但是否遵守仍取决于模型。" }, 2: { en: "A skill is text for the model, and it helps only if the model opens it.", zh: "skill 是给模型读的文字，模型打开它之后才有用。" } }, why: { en: "The program carries out hooks and permission rules. `CLAUDE.md` is read at every start, but like a skill it is text that the model may not follow.", zh: "hook 和权限规则由程序执行。`CLAUDE.md` 虽然每次启动都会读入，但和 skill 一样是给模型读的文字，模型有可能不遵守。" } },
  ],
  sources: [
    { label: "Claude Code: How Claude Code works", url: "https://code.claude.com/docs/en/how-claude-code-works" },
    { label: "Claude Code: What survives compaction", url: "https://code.claude.com/docs/en/context-window" },
    { label: "Claude Code: Permission modes", url: "https://code.claude.com/docs/en/permission-modes" },
    { label: "Claude Code: Bash sandboxing overview", url: "https://code.claude.com/docs/en/sandboxing" },
  ],
};
