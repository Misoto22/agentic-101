import type { LessonBody } from "../types";

export const subagents: LessonBody | null = {
  essence: {
    en: "A subagent does a side job in its own clean context and hands back only the result.",
    zh: "子 agent 在自己干净的上下文里完成一件支线任务，只把结果交回来。",
  },
  sections: [
    {
      id: "a-clean-desk",
      kind: "idea",
      title: { en: "Give the side job its own desk", zh: "给支线任务一张单独的桌子" },
      blocks: [
        { type: "p", text: { en: "You ask an agent to plan three days in Kyoto. To choose a hotel, it reads thirty web pages. You need one line from all that reading: the hotel's name, price and link. But the thirty pages stay in the conversation, and the model has to read past them on every later step.", zh: "你让 agent 安排三天的京都旅行。为了选酒店，它读了三十个网页。这么多内容里，你只需要一行：酒店名、价格和链接。可三十个网页都留在对话里，之后的每一步，模型都得带着它们一起读。" } },
        { type: "p", text: { en: "A **subagent** solves this. The main agent starts a second agent loop with an empty context, gives it one job, and waits for a short report. The pages fill the subagent's context, and only the report comes back.", zh: "**子 agent** 就是为此而生。主 agent 另外启动一个上下文为空的 agent 循环，交给它一件事，然后等一份简短的报告。网页只会占用子 agent 的上下文，回来的只有报告。" } },
        { type: "p", text: { en: "Technically there is nothing new here. It is the same loop you already know, started by a tool call. The main agent calls a tool named something like `start_agent`, and the tool result is the report.", zh: "技术上并没有新东西，还是你已经学过的那个循环，只不过由一次工具调用启动。主 agent 调用一个类似 `start_agent` 的工具，工具返回的结果就是那份报告。" } },
      ],
    },
    {
      id: "split-and-collect",
      kind: "mechanism",
      title: { en: "Split the work, collect the results", zh: "分出去，再收回来" },
      blocks: [
        { type: "p", text: { en: "When one agent plans, hands out jobs and combines the reports, the pattern is called **orchestrator and workers**. The agent in charge is the orchestrator.", zh: "由一个 agent 负责规划、分派任务、汇总报告，这种模式叫作**编排者与工作者**（orchestrator and workers），负责统筹的那个就是编排者。" } },
        {
          type: "scene",
          scene: {
            title: { en: "“Plan three days in Kyoto”", zh: "“安排三天京都旅行”" },
            cols: 5,
            rows: 3,
            nodes: [
              { id: "you", label: { en: "You", zh: "你" }, icon: "user", tone: "human", col: 1, row: 2 },
              { id: "lead", label: { en: "Lead agent", zh: "主 agent" }, icon: "tree", tone: "harness", col: 2, row: 2 },
              { id: "trains", label: { en: "Train agent", zh: "交通子任务" }, icon: "robot", tone: "harness", col: 4, row: 1 },
              { id: "hotels", label: { en: "Hotel agent", zh: "酒店子任务" }, icon: "robot", tone: "harness", col: 4, row: 2 },
              { id: "sights", label: { en: "Sights agent", zh: "景点子任务" }, icon: "robot", tone: "harness", col: 4, row: 3 },
              { id: "web", label: { en: "Websites", zh: "网站" }, icon: "globe", tone: "tool", col: 5, row: 2 },
            ],
            edges: [["you", "lead"], ["lead", "trains"], ["lead", "hotels"], ["lead", "sights"], ["trains", "web"], ["hotels", "web"], ["sights", "web"]],
            steps: [
              { title: { en: "One request", zh: "一个请求" }, text: { en: "The lead agent sees three questions that do not depend on each other much: transport, hotel, sights.", zh: "主 agent 发现这里有三个关联不大的问题：交通、酒店、景点。" }, on: ["you", "lead"], flow: [{ from: "you", to: "lead", label: { en: "request", zh: "请求" } }] },
              {
                title: { en: "Write a brief for each", zh: "给每个写一份任务书" },
                text: { en: "A subagent has not seen your conversation. The brief must hold everything it needs.", zh: "子 agent 没看过你们的对话，需要知道的一切都得写进任务书。" },
                on: ["lead", "trains", "hotels", "sights"],
                flow: [{ from: "lead", to: "trains", label: { en: "brief", zh: "任务书" } }, { from: "lead", to: "hotels", label: { en: "brief", zh: "任务书" } }, { from: "lead", to: "sights", label: { en: "brief", zh: "任务书" } }],
                panel: { title: { en: "Brief for the hotel agent", zh: "给酒店子 agent 的任务书" }, code: { en: "Find 3 hotels in Kyoto for 2 adults, 12 to 15 May.\nLimit: 150 EUR per night. At most 10 minutes' walk\nfrom a subway station.\nReturn for each: name, price, station, link.\nDo not book anything.", zh: "为 2 位成人找 3 家京都酒店，5 月 12 日至 15 日。\n预算：每晚不超过 150 欧元。\n步行 10 分钟内有地铁站。\n每家返回：名称、价格、车站、链接。\n不要预订。" } },
              },
              { title: { en: "They work at the same time", zh: "同时开工" }, text: { en: "Each one searches and reads in its own context. Waiting time is close to that of the slowest one, not all three added up.", zh: "每个子 agent 在自己的上下文里搜索和阅读。总等待时间接近最慢的那个，而不是三个相加。" }, on: ["trains", "hotels", "sights", "web"], flow: [{ from: "trains", to: "web", label: { en: "timetables", zh: "时刻表" } }, { from: "hotels", to: "web", label: { en: "30 pages", zh: "30 个网页" } }, { from: "sights", to: "web", label: { en: "opening hours", zh: "开放时间" } }] },
              {
                title: { en: "The mess stays there", zh: "杂乱留在那边" },
                text: { en: "Pages, dead ends and repeated searches fill the subagent's context. The lead agent sees none of it.", zh: "网页、走错的路、重复的搜索，都留在子 agent 的上下文里，主 agent 一点也看不到。" },
                on: ["hotels", "web"],
                flow: [{ from: "web", to: "hotels", label: { en: "page text", zh: "网页内容" } }],
                panel: { title: { en: "Hotel agent's context (example sizes)", zh: "酒店子 agent 的上下文（示例数字）" }, code: "brief                      200 tokens\n30 web pages            45,000 tokens\nits own notes            2,500 tokens\nfinal report               250 tokens" },
              },
              {
                title: { en: "Only the reports return", zh: "只有报告回来" },
                text: { en: "The lead agent receives three short texts.", zh: "主 agent 收到三段简短的文字。" },
                on: ["trains", "hotels", "sights", "lead"],
                flow: [{ from: "trains", to: "lead", label: { en: "report", zh: "报告" } }, { from: "hotels", to: "lead", label: { en: "report", zh: "报告" } }, { from: "sights", to: "lead", label: { en: "report", zh: "报告" } }],
                panel: { title: { en: "What the lead agent receives", zh: "主 agent 收到的内容" }, code: { en: "1. Hotel A, 128 EUR, Gojo station, 4 min, link\n2. Hotel B, 140 EUR, Karasuma Oike, 6 min, link\n3. Hotel C, 117 EUR, Kujo station, 9 min, link\nNot checked: breakfast prices.", zh: "1. 酒店 A，128 欧元，五条站，4 分钟，链接\n2. 酒店 B，140 欧元，乌丸御池站，6 分钟，链接\n3. 酒店 C，117 欧元，九条站，9 分钟，链接\n未核实：早餐价格。" } },
              },
              { title: { en: "Combine and answer", zh: "汇总并回答" }, text: { en: "The lead agent checks that the parts fit together, for example that the hotel is near the right station, and writes the plan.", zh: "主 agent 检查各部分能否对上，比如酒店是否靠近合适的车站，然后写出行程。" }, on: ["lead", "you"], flow: [{ from: "lead", to: "you", label: { en: "one plan", zh: "完整行程" } }] },
            ],
          },
        },
        {
          type: "table",
          head: [{ en: "You gain", zh: "你得到" }, { en: "You pay", zh: "你付出" }],
          rows: [
            [{ en: "A main context that stays small and clear", zh: "主上下文保持精简、清楚" }, { en: "Details that the report left out are gone from view", zh: "报告没写的细节，主 agent 就看不到了" }],
            [{ en: "Several jobs at once", zh: "几件事同时推进" }, { en: "More tokens in total: every subagent has its own model calls and starts from zero", zh: "token 总量更多：每个子 agent 都要单独调用模型，而且从零开始" }],
            [{ en: "Different tools, rights or models for each job", zh: "每件事可以用不同的工具、权限或模型" }, { en: "More places where something can go wrong", zh: "可能出错的地方也变多了" }],
          ],
        },
      ],
    },
    {
      id: "write-the-brief",
      kind: "example",
      title: { en: "The brief decides the result", zh: "任务书决定结果" },
      blocks: [
        { type: "p", text: { en: "Many subagent failures start with a vague brief. Imagine sending the message to a colleague who joined today and cannot ask you anything.", zh: "子 agent 做不好，往往是因为任务书太含糊。想象一下，你把它发给一位今天刚入职、又没法向你提问的同事。" } },
        {
          type: "table",
          head: [{ en: "Part", zh: "部分" }, { en: "Vague", zh: "含糊" }, { en: "Clear", zh: "清楚" }],
          rows: [
            [{ en: "Goal", zh: "目标" }, { en: "Look into hotels", zh: "看看酒店" }, { en: "Find 3 hotels in Kyoto for 2 adults, 12 to 15 May", zh: "为 2 位成人找 3 家京都酒店，5 月 12 日至 15 日" }],
            [{ en: "Limits", zh: "限制" }, { en: "Not too expensive", zh: "别太贵" }, { en: "At most 150 EUR per night. Do not book", zh: "每晚不超过 150 欧元，不要预订" }],
            [{ en: "Report", zh: "报告" }, { en: "Tell me what you find", zh: "告诉我找到了什么" }, { en: "Name, price, station, link. Say what you could not check", zh: "名称、价格、车站、链接，并说明哪些没能核实" }],
            [{ en: "Border", zh: "边界" }, { en: "(missing)", zh: "（没写）" }, { en: "Another agent handles trains. Skip them", zh: "交通由另一个 agent 负责，不用管" }],
          ],
        },
        { type: "p", text: { en: "If you need the same helper often, save its brief as a file. In Claude Code, a subagent is a Markdown file. The `description` tells the main agent when to use it, and `tools` limits what it can do.", zh: "如果经常需要同一种帮手，可以把它存成文件。在 Claude Code 里，一个子 agent 就是一个 Markdown 文件：`description` 告诉主 agent 什么时候用它，`tools` 限制它能做什么。" } },
        { type: "code", lang: "markdown", title: { en: ".claude/agents/hotel-finder.md", zh: ".claude/agents/hotel-finder.md" }, code: "---\nname: hotel-finder\ndescription: Finds and compares hotels for given dates and a budget. Use when a trip plan needs a place to stay.\ntools: WebSearch, WebFetch\nmodel: haiku\n---\n\nYou compare hotels. You never book.\n\nFor each hotel, open its own page and confirm the price for the dates given.\nReturn at most 3 hotels, one line each: name, price per night,\nnearest station, link. End with a list of anything you could not confirm." },
      ],
    },
    {
      id: "one-or-many",
      kind: "practice",
      title: { en: "Start with one agent", zh: "先用一个 agent" },
      blocks: [
        { type: "p", text: { en: "One agent has a real advantage: it knows everything that was said and done. Split the work only when you can name the benefit.", zh: "单个 agent 有一个实在的好处：说过的话、做过的事，它全都知道。只有说得出分开的好处，才值得拆。" } },
        {
          type: "sorter",
          data: {
            prompt: { en: "One agent, or subagents?", zh: "用一个 agent，还是用子 agent？" },
            bins: [
              { id: "one", label: { en: "One agent", zh: "一个 agent" }, tone: "harness" },
              { id: "sub", label: { en: "Subagents", zh: "子 agent" }, tone: "model" },
            ],
            items: [
              { label: { en: "Rename a function and fix its two callers", zh: "给一个函数改名，并修改两处调用" }, bin: "one", icon: "code", why: { en: "Small and connected. Writing the brief would take longer than the job.", zh: "任务小，而且前后相关，写任务书都比做事更费时间。" } },
              { label: { en: "Find one error in 200 MB of logs", zh: "在 200 MB 日志里找一个错误" }, bin: "sub", icon: "search", why: { en: "Much reading, one short answer. Keep the logs out of the main context.", zh: "要读的很多，答案很短，正好不让日志进入主上下文。" } },
              { label: { en: "Compare five suppliers on the same points", zh: "按同样的标准比较五家供应商" }, bin: "sub", icon: "scales", why: { en: "Five independent jobs with the same report format can run together.", zh: "五件互不依赖的事，报告格式又相同，可以同时进行。" } },
              { label: { en: "Work out a text with you, line by line", zh: "和你一句一句地打磨文案" }, bin: "one", icon: "chats", why: { en: "Every step depends on your last remark. A fresh context would miss it.", zh: "每一步都取决于你刚才的意见，全新的上下文里没有这些。" } },
              { label: { en: "Review code that the main agent just wrote", zh: "检查主 agent 刚写好的代码" }, bin: "sub", icon: "eye", why: { en: "A reader who did not write it has no earlier reasoning to defend.", zh: "没参与编写的读者，不会受之前思路的影响。" } },
              { label: { en: "Change a database table, then the code that uses it", zh: "先改数据表，再改使用它的代码" }, bin: "one", icon: "database", why: { en: "The second part needs the exact decisions of the first.", zh: "第二步需要知道第一步的每个具体决定。" } },
            ],
          },
        },
        {
          type: "list",
          items: [
            { en: "**Do not let two agents edit the same files.** Split by file or folder, or give each one its own copy of the project.", zh: "**不要让两个 agent 改同一批文件。** 按文件或文件夹来分，或者让每个 agent 使用独立的项目副本。" },
            { en: "**Set limits.** Give each subagent a maximum number of turns, and limit how many may start.", zh: "**设定上限。** 限制每个子 agent 的最大轮数，也限制总共能启动几个。" },
            { en: "**Ask for evidence.** Links, file names and line numbers let the main agent check a report.", zh: "**要求给出依据。** 有链接、文件名和行号，主 agent 才能核对报告。" },
            { en: "**Consider a cheaper model** for simple reading jobs, and test that the quality holds.", zh: "**简单的阅读任务可以用更便宜的模型**，但要测试质量是否过关。" },
          ],
        },
        { type: "note", tone: "warn", title: { en: "A summary can be wrong", zh: "摘要也会出错" }, text: { en: "A report sounds just as sure when the subagent missed something. For important facts, have the main agent open the source.", zh: "子 agent 漏掉了东西，报告的语气照样肯定。重要的事实，要让主 agent 打开原始来源看一眼。" } },
      ],
    },
  ],
  tools: [
    { name: "Subagents in Claude Code", brand: "claude-code", url: "https://code.claude.com/docs/en/sub-agents", text: { en: "Built-in helpers for search and planning, and your own as Markdown files.", zh: "自带用于搜索和规划的子 agent，也可以用 Markdown 文件定义自己的。" } },
    { name: "Claude Agent SDK", brand: "claude", url: "https://code.claude.com/docs/en/agent-sdk/subagents", text: { en: "Define and start subagents from your own program.", zh: "在自己的程序里定义和启动子 agent。" } },
    { name: "LangGraph", brand: "langgraph", url: "https://docs.langchain.com/oss/python/langgraph/overview", text: { en: "Draw the order of steps and agents as a graph in code. Useful when the path is fixed.", zh: "用代码把步骤和 agent 的顺序写成一张图，适合流程固定的场景。" } },
  ],
  quiz: [
    { q: { en: "You told the main agent that you are allergic to feathers. The hotel subagent ignored it. Why, most likely?", zh: "你告诉过主 agent 自己对羽毛过敏，酒店子 agent 却没理会。最可能的原因是？" }, options: [{ en: "The allergy was not in its brief", zh: "任务书里没写过敏这件事" }, { en: "Subagents use weaker models", zh: "子 agent 用的模型更弱" }, { en: "Subagents ignore personal wishes", zh: "子 agent 会忽略个人要求" }], answer: 0, why: { en: "It starts with a clean context. What the brief leaves out, it cannot know.", zh: "它从干净的上下文开始，任务书没写的事，它无从知道。" } },
    { q: { en: "Three subagents replace one agent and finish faster. What usually happens to the total number of tokens?", zh: "用三个子 agent 代替一个 agent，完成得更快了。token 总量通常会怎样？" }, options: [{ en: "It falls to a third", zh: "降到三分之一" }, { en: "It stays the same", zh: "保持不变" }, { en: "It rises", zh: "增加" }], answer: 2, why: { en: "Each one needs its own instructions, reading and report. You often trade tokens for time and a clean context.", zh: "每个子 agent 都要有自己的指令、阅读和报告。通常是用更多 token 换来时间和干净的上下文。" } },
    { q: { en: "Which job is the best one to hand to a subagent?", zh: "下面哪件事最适合交给子 agent？" }, options: [{ en: "Continue a discussion about wording", zh: "继续讨论措辞" }, { en: "Read 40 reviews and return the three most common complaints", zh: "读 40 条评价，返回最常见的三个抱怨" }, { en: "Fix one spelling mistake", zh: "改一个错别字" }], answer: 1, why: { en: "The reading is long, the result is short, and the job makes sense by itself.", zh: "要读的多，结果很短，而且任务本身独立完整。" } },
  ],
  sources: [
    { label: "Claude Code: Create custom subagents", url: "https://code.claude.com/docs/en/sub-agents" },
    { label: "Anthropic: How we built our multi-agent research system", url: "https://www.anthropic.com/engineering/multi-agent-research-system" },
    { label: "Anthropic: Effective context engineering for AI agents", url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents" },
    { label: "Anthropic: Building effective agents", url: "https://www.anthropic.com/engineering/building-effective-agents" },
  ],
};
