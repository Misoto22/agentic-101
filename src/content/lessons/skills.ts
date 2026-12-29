import type { LessonBody } from "../types";

export const skills: LessonBody | null = {
  essence: {
    en: "A skill is a folder of instructions. The agent always sees its short description, and opens the rest only when the task needs it.",
    zh: "Skill 是一个装着做事方法的文件夹。Agent 平时只看到简短的说明，任务需要时才打开其余内容。",
  },
  sections: [
    {
      id: "a-way-of-working",
      kind: "idea",
      title: { en: "A handbook for one kind of job", zh: "一类工作的操作手册" },
      blocks: [
        { type: "p", text: { en: "A support agent can already read orders and write emails. It still does not know how **your** shop answers a refund request: which rule applies, what to check first, how the reply should sound. You could paste that explanation into every chat. A skill lets you write it once.", zh: "一个客服 agent 已经会查订单、会写邮件，但它不知道**你的店**怎么处理退款：适用哪条规则，先查什么，回信用什么语气。你可以每次聊天都粘贴一遍说明，也可以写成 skill，只写一次。" } },
        { type: "p", text: { en: "A skill is an ordinary folder. The only file it must have is `SKILL.md`. That file begins with a name and a description, followed by the instructions.", zh: "Skill 就是一个普通文件夹，唯一必需的文件是 `SKILL.md`。文件开头是名字和说明，后面是具体做法。" } },
        { type: "code", lang: "bash", title: { en: "A skill on disk", zh: "磁盘上的一个 skill" }, code: "refund-reply/\n├── SKILL.md            # name, description, steps\n├── policy.md           # the full refund rules\n└── scripts/\n    └── days_since.py   # counts days exactly" },
        { type: "p", text: { en: "Why not put everything in the system prompt? The system prompt is sent on every model call. Fifty handbooks there would fill the context window and distract the model, although today's task needs only one of them.", zh: "为什么不全写进系统提示词？因为系统提示词每次调用模型都要发送。放五十本手册进去，上下文窗口会被塞满，模型也会分心，而今天的任务只用得上其中一本。" } },
      ],
    },
    {
      id: "load-in-stages",
      kind: "mechanism",
      title: { en: "Open the book only when needed", zh: "需要时才翻开" },
      blocks: [
        { type: "p", text: { en: "Loading in stages is called **progressive disclosure**. Watch the panel: it shows what is in the model's context at each moment.", zh: "这种分阶段加载叫作**渐进式披露**（progressive disclosure）。请看面板，它显示每一刻模型的上下文里有什么。" } },
        {
          type: "scene",
          scene: {
            title: { en: "“Can I return order A1042?”", zh: "“订单 A1042 能退吗？”" },
            cols: 5,
            rows: 2,
            nodes: [
              { id: "you", label: { en: "Customer", zh: "客户" }, icon: "user", tone: "human", col: 1, row: 1 },
              { id: "harness", label: { en: "Harness", zh: "Harness" }, icon: "harness", tone: "harness", col: 3, row: 1 },
              { id: "model", label: { en: "Model", zh: "模型" }, icon: "brain", tone: "model", col: 5, row: 1 },
              { id: "skill", label: { en: "SKILL.md", zh: "做法文件" }, icon: "notebook", tone: "data", col: 2, row: 2 },
              { id: "policy", label: { en: "policy.md", zh: "规则文件" }, icon: "file", tone: "data", col: 3, row: 2 },
              { id: "script", label: { en: "days_since.py", zh: "计算脚本" }, icon: "terminal", tone: "tool", col: 4, row: 2 },
            ],
            edges: [["you", "harness"], ["harness", "model"], ["harness", "skill"], ["harness", "policy"], ["harness", "script"]],
            steps: [
              {
                title: { en: "Start: only the labels", zh: "启动：只看标签" },
                text: { en: "The harness reads the name and description of every skill. The instructions stay on disk.", zh: "harness 读取每个 skill 的名字和说明，具体做法仍留在磁盘上。" },
                on: ["harness", "skill"],
                flow: [{ from: "skill", to: "harness", label: { en: "name + summary", zh: "名字和说明" } }],
                panel: { title: { en: "In context now", zh: "此刻的上下文" }, code: "[system] Available skills:\n- refund-reply: Decide and answer refund requests.\n  Use when a customer wants money back.\n- size-advice: Recommend a shoe size...\n- weekly-report: Build the sales report..." },
              },
              { title: { en: "A request arrives", zh: "请求来了" }, text: { en: "The model compares the request with the descriptions. One of them fits.", zh: "模型拿请求和这些说明对照，发现有一个合适。" }, on: ["you", "harness", "model"], flow: [{ from: "you", to: "harness", label: { en: "request", zh: "请求" } }, { from: "harness", to: "model", label: { en: "request + list", zh: "请求和清单" } }] },
              {
                title: { en: "Open the skill", zh: "打开 skill" },
                text: { en: "The model asks for `refund-reply`. Now the body of `SKILL.md` enters the context.", zh: "模型要求使用 `refund-reply`，这时 `SKILL.md` 的正文才进入上下文。" },
                on: ["model", "harness", "skill"],
                flow: [{ from: "model", to: "harness", label: { en: "use this skill", zh: "打开它" } }, { from: "skill", to: "harness", label: { en: "instructions", zh: "具体做法" } }],
                panel: { title: { en: "Added to context", zh: "新加入上下文" }, code: "# Refund reply\n1. Look up the order.\n2. Run scripts/days_since.py with the delivery date.\n3. If the item is on sale or damaged, read policy.md.\n4. Write the reply..." },
              },
              {
                title: { en: "Run the script", zh: "运行脚本" },
                text: { en: "The harness runs the program. Only its output enters the context, so the code costs no tokens.", zh: "harness 运行这个程序，只有输出进入上下文，代码本身不占 token。" },
                on: ["harness", "script"],
                flow: [{ from: "harness", to: "script", label: { en: "delivery date", zh: "送达日期" } }, { from: "script", to: "harness", label: { en: "12", zh: "12" } }],
                panel: { title: { en: "Added to context", zh: "新加入上下文" }, code: "$ python scripts/days_since.py 2026-12-02 2026-12-14\n12" },
              },
              { title: { en: "Leave the rest closed", zh: "其余的不打开" }, text: { en: "The item is neither on sale nor damaged. `policy.md` is not needed, so it stays on disk.", zh: "这件商品既不是特价，也没有损坏，用不到 `policy.md`，它就继续留在磁盘上。" }, on: ["harness", "model"], flow: [{ from: "harness", to: "model", label: { en: "12 days", zh: "12 天" } }] },
              { title: { en: "Answer in your style", zh: "按你的方式回答" }, text: { en: "The model writes the reply the way the skill describes.", zh: "模型按照 skill 里写的方式回信。" }, on: ["model", "harness", "you"], flow: [{ from: "model", to: "harness", label: { en: "reply", zh: "回信" } }, { from: "harness", to: "you", label: { en: "“Yes, you can”", zh: "“可以退”" } }] },
            ],
          },
        },
        {
          type: "table",
          head: [{ en: "Part", zh: "部分" }, { en: "When it loads", zh: "何时加载" }, { en: "So write it", zh: "所以要这样写" }],
          rows: [
            [{ en: "Name and description", zh: "名字和说明" }, { en: "Always, at the start", zh: "启动时就加载，一直都在" }, { en: "Short and exact", zh: "简短、准确" }],
            [{ en: "Body of SKILL.md", zh: "SKILL.md 正文" }, { en: "When the skill is used", zh: "使用这个 skill 时" }, { en: "Only the steps every use needs", zh: "只写每次都要用的步骤" }],
            [{ en: "Other files", zh: "其他文件" }, { en: "When the task calls for them", zh: "任务用到时" }, { en: "As detailed as you like", zh: "可以写得很细" }],
            [{ en: "Scripts", zh: "脚本" }, { en: "Run, with only the output loaded", zh: "直接运行，只加载输出" }, { en: "For work that must be exact", zh: "用于必须精确的工作" }],
          ],
        },
      ],
    },
    {
      id: "a-complete-skill",
      kind: "example",
      title: { en: "A complete skill", zh: "一个完整的 skill" },
      blocks: [
        { type: "p", text: { en: "These three files are the whole skill. For Claude Code, put the folder in `.claude/skills/` inside your project.", zh: "下面三个文件就是整个 skill。在 Claude Code 里使用时，把文件夹放进项目的 `.claude/skills/`。" } },
        { type: "code", lang: "markdown", title: { en: "refund-reply/SKILL.md", zh: "refund-reply/SKILL.md" }, code: "---\nname: refund-reply\ndescription: Decide and answer refund requests for shop orders. Use when a customer asks to return an item, wants money back, or disputes a charge.\n---\n\n# Refund reply\n\n1. Look up the order. If there is no order number, ask for it and stop.\n2. Count the days since delivery with the script in this folder:\n   `python scripts/days_since.py <delivery-date>`\n3. If the item was on sale or arrived damaged, read [policy.md](policy.md)\n   and follow the rule there.\n4. Otherwise: 30 days or fewer, the refund is allowed. More than 30, it is not.\n5. Write a reply of at most five sentences. Give the decision in the first one.\n\nNever promise a payment date. Never send the refund yourself: a person does that.\n\n## Example\n\nYes, you can return the shoes from order A1042. They arrived 12 days ago,\nand our limit is 30 days. Please use the label in the box." },
        { type: "code", lang: "markdown", title: { en: "refund-reply/policy.md", zh: "refund-reply/policy.md" }, code: "# Special cases\n\n- Sale items: exchange only, within 30 days.\n- Arrived damaged: full refund within 90 days. Ask for a photo." },
        { type: "code", lang: "python", title: { en: "refund-reply/scripts/days_since.py", zh: "refund-reply/scripts/days_since.py" }, code: 'import sys\nfrom datetime import date\n\n# Usage: python days_since.py 2026-12-02 [2026-12-14]\nstart = date.fromisoformat(sys.argv[1])\nend = date.fromisoformat(sys.argv[2]) if len(sys.argv) > 2 else date.today()\nprint((end - start).days)' },
        { type: "p", text: { en: "Counting days is a job for code, because code gives the same answer every time. Choosing friendly words is a job for the model.", zh: "数天数交给代码，因为代码每次结果都一样。斟酌语气交给模型。" } },
      ],
    },
    {
      id: "choose-and-write",
      kind: "practice",
      title: { en: "Skill, tool, MCP or prompt?", zh: "用 skill、工具、MCP，还是提示词？" },
      blocks: [
        {
          type: "sorter",
          data: {
            prompt: { en: "What fits each need best?", zh: "每个需求最适合用哪一种？" },
            bins: [
              { id: "skill", label: { en: "Skill", zh: "Skill" }, tone: "data" },
              { id: "tool", label: { en: "Tool", zh: "工具" }, tone: "tool" },
              { id: "mcp", label: { en: "MCP", zh: "MCP" }, tone: "harness" },
              { id: "prompt", label: { en: "Prompt", zh: "提示词" }, tone: "human" },
            ],
            items: [
              { label: { en: "Teach the team's steps for a monthly report", zh: "教会 agent 团队做月报的步骤" }, bin: "skill", icon: "notebook", why: { en: "It is a way of working that you reuse, and only for some tasks.", zh: "这是一套会反复使用的做法，而且只有部分任务用得上。" } },
              { label: { en: "Let your own agent read one table in your app", zh: "让自己的 agent 读取自家应用里的一张表" }, bin: "tool", icon: "database", why: { en: "It needs a new action. One function in your harness is enough.", zh: "它需要一个新动作，在 harness 里写一个函数就够了。" } },
              { label: { en: "Offer your ticket system to many AI apps", zh: "让很多 AI 应用都能用你的工单系统" }, bin: "mcp", icon: "plug", why: { en: "Different apps need the same tools, so a shared protocol pays off.", zh: "不同应用要用同一批工具，统一的协议就值得了。" } },
              { label: { en: "“Make this email shorter”", zh: "“把这封邮件写短一点”" }, bin: "prompt", icon: "message", why: { en: "You need it once. Just say it.", zh: "只用一次，直接说就行。" } },
              { label: { en: "Your brand's writing rules, with examples", zh: "品牌写作规范，附带范例" }, bin: "skill", icon: "file", why: { en: "It is reference material that only writing tasks need.", zh: "这是参考资料，只有写作任务才需要。" } },
              { label: { en: "“For this chat, answer in French”", zh: "“这次聊天请用法语回答”" }, bin: "prompt", icon: "globe", why: { en: "It applies to one conversation only.", zh: "它只对这一次对话有效。" } },
            ],
          },
        },
        { type: "p", text: { en: "They work together. A tool gives the agent an action. MCP carries tools between programs. A skill explains when and how to use them well.", zh: "它们可以配合使用。工具让 agent 多一个动作，MCP 让工具能跨程序使用，skill 说明什么时候用、怎样用好。" } },
        {
          type: "table",
          head: [{ en: "Description", zh: "说明的写法" }, { en: "What happens", zh: "结果" }],
          rows: [
            [{ en: "“Helps with refunds”", zh: "“帮助处理退款”" }, { en: "Too vague. The model may miss a message that says “I want my money back”.", zh: "太笼统。客户说“把钱还给我”时，模型可能想不到它。" }],
            [{ en: "“Decide and answer refund requests. Use when a customer asks to return an item, wants money back, or disputes a charge.”", zh: "“判断并回复退款请求。客户要退货、要求退钱或对扣款有疑问时使用。”" }, { en: "Says what it does and when to use it, in the words customers use.", zh: "说清了做什么、何时用，用的也是客户会说的话。" }],
          ],
        },
        {
          type: "list",
          items: [
            { en: "Write a skill when you have explained the same thing for the third time.", zh: "同一件事解释到第三遍时，就把它写成 skill。" },
            { en: "Test it with real requests. Check that it opens when it should, and stays closed when it should not.", zh: "用真实请求测试：该打开时会打开，不该打开时不会打开。" },
            { en: "A skill is advice that the model reads. A rule that must always hold belongs in permissions or code.", zh: "Skill 是给模型看的建议。必须始终成立的规则，要放在权限设置或代码里。" },
            { en: "Read every file in a skill from someone else before you use it. It can contain instructions and programs, so treat it like installing software.", zh: "使用别人的 skill 之前，把里面每个文件都读一遍。它可能包含指令和程序，要像安装软件一样谨慎。" },
          ],
        },
      ],
    },
  ],
  tools: [
    { name: "Skills in Claude Code", brand: "claude-code", url: "https://code.claude.com/docs/en/skills", text: { en: "Put a folder in `.claude/skills/`. Claude can choose it, or you type `/refund-reply`.", zh: "把文件夹放进 `.claude/skills/`，Claude 会自己选用，你也可以直接输入 `/refund-reply`。" } },
    { name: "Agent Skills in the Claude API", brand: "claude", url: "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview", text: { en: "Use ready-made document skills, or upload your own.", zh: "可以使用现成的文档类 skill，也可以上传自己的。" } },
    { name: "anthropics/skills", brand: "github", url: "https://github.com/anthropics/skills", text: { en: "Open-source skills to read and learn from.", zh: "开源的 skill 合集，适合拿来阅读和学习。" } },
  ],
  quiz: [
    { q: { en: "You install 40 skills and ask a question that needs none of them. What is in the context?", zh: "你装了 40 个 skill，然后问了一个都用不上的问题。上下文里会有什么？" }, options: [{ en: "All 40 complete skills", zh: "40 个 skill 的全部内容" }, { en: "The 40 names and descriptions", zh: "40 个名字和说明" }, { en: "Nothing about skills", zh: "没有任何 skill 的内容" }], answer: 1, why: { en: "The model needs the short list to know what exists. The bodies stay on disk.", zh: "模型要靠这份短清单知道有哪些 skill，正文仍留在磁盘上。" } },
    { q: { en: "Your skill is well written, but the agent never uses it by itself. What do you fix first?", zh: "你的 skill 写得很好，可 agent 从来不主动用它。先改哪里？" }, options: [{ en: "The description", zh: "说明（description）" }, { en: "The length of the examples", zh: "范例的长度" }, { en: "The script", zh: "脚本" }], answer: 0, why: { en: "Before the skill opens, the description is what the model has to judge it by.", zh: "skill 打开之前，模型主要靠说明来判断要不要用它。" } },
    { q: { en: "An agent must never pay a refund above 500 without a person. Where does this rule belong?", zh: "规定：超过 500 的退款，没有人确认就不能付。这条规则应该放在哪里？" }, options: [{ en: "Only in SKILL.md, in capital letters", zh: "只写在 SKILL.md 里，用醒目的大字" }, { en: "In the skill's description", zh: "写在 skill 的说明里" }, { en: "In a permission check or in the refund tool's code", zh: "写进权限检查或退款工具的代码里" }], answer: 2, why: { en: "The model can misread or skip text. Code runs the check every time.", zh: "文字可能被模型误读或漏掉，代码则每次都会检查。" } },
  ],
  sources: [
    { label: "Claude Docs: Agent Skills", url: "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview" },
    { label: "Claude Code: Skills", url: "https://code.claude.com/docs/en/skills" },
    { label: "Claude Code: Extend Claude Code", url: "https://code.claude.com/docs/en/features-overview" },
  ],
};
