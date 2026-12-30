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
      title: { en: "Give the side job its own context", zh: "为支线任务准备独立的上下文" },
      blocks: [
        { type: "p", text: { en: "You ask an agent to plan three days in Kyoto. To choose a hotel, it reads thirty web pages. You need one line from all that reading: the hotel's name, price and link. But the thirty pages stay in the conversation, and the model has to read past them on every later step.", zh: "你让 agent 安排三天的京都旅行。为了选酒店，它读了三十个网页。这么多内容里，你只需要一行：酒店名、价格和链接。但三十个网页都留在对话里，之后的每一步，模型都要连同它们一起读。" } },
        { type: "p", text: { en: "A **subagent** solves this. The main agent starts a second agent loop with an empty context, gives it one job, and waits for a short report. The pages fill the subagent's context, and only the report comes back.", zh: "**子 agent** 可以解决这个问题。主 agent 另外启动一个上下文为空的 agent 循环，交给它一项任务，然后等待一份简短的报告。网页只占用子 agent 的上下文，返回的只有报告。" } },
        { type: "p", text: { en: "Technically, it is the same loop you already know, started by a tool call. The main agent calls a tool named something like `start_agent`, and the tool result is the report.", zh: "从技术上看，它就是你已经学过的那个循环，由一次工具调用启动。主 agent 调用一个类似 `start_agent` 的工具，工具返回的结果就是那份报告。" } },
      ],
    },
    {
      id: "split-and-collect",
      kind: "mechanism",
      title: { en: "Split the work, collect the results", zh: "分派任务，汇总结果" },
      blocks: [
        { type: "p", text: { en: "When one agent plans, hands out jobs and combines the reports, the pattern is called **orchestrator and workers**. The agent in charge is the orchestrator.", zh: "由一个 agent 负责规划、分派任务、汇总报告，这种模式叫作**编排者与工作者**（orchestrator and workers），负责统筹的 agent 就是编排者。" } },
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
                title: { en: "Write a brief for each", zh: "为每个任务写任务书" },
                text: { en: "A subagent has not seen your conversation. The brief must hold everything it needs.", zh: "子 agent 没有看过你们的对话，它需要的所有信息都要写进任务书。" },
                on: ["lead", "trains", "hotels", "sights"],
                flow: [{ from: "lead", to: "trains", label: { en: "brief", zh: "任务书" } }, { from: "lead", to: "hotels", label: { en: "brief", zh: "任务书" }, together: true }, { from: "lead", to: "sights", label: { en: "brief", zh: "任务书" }, together: true }],
                card: { title: { en: "Brief for the hotel agent", zh: "给酒店子 agent 的任务书" }, by: "harness", rows: [{ name: { en: "Find", zh: "任务" }, value: { en: "3 hotels in Kyoto, 2 adults, 12 to 15 May", zh: "3 家京都酒店，2 位成人，5 月 12 日至 15 日" } }, { name: { en: "Limits", zh: "限制" }, value: { en: "150 EUR a night, 10 minutes’ walk to a subway station", zh: "每晚不超过 150 欧元，步行 10 分钟内有地铁站" } }, { name: { en: "Return", zh: "每家返回" }, value: { en: "name, price, station, link", zh: "名称、价格、车站、链接" } }, { name: { en: "Never", zh: "禁止" }, value: { en: "book anything", zh: "预订" } }] },
              },
              { title: { en: "They work at the same time", zh: "同时工作" }, text: { en: "Each one searches and reads in its own context. Waiting time is close to that of the slowest one, not all three added up.", zh: "每个子 agent 在自己的上下文里搜索和阅读。总等待时间接近最慢的那个，不需要三个相加。" }, on: ["trains", "hotels", "sights", "web"], flow: [{ from: "trains", to: "web", label: { en: "timetables", zh: "时刻表" } }, { from: "hotels", to: "web", label: { en: "30 pages", zh: "30 个网页" }, together: true }, { from: "sights", to: "web", label: { en: "opening hours", zh: "开放时间" }, together: true }] },
              {
                title: { en: "The working material stays there", zh: "过程留在子 agent 里" },
                text: { en: "Pages, dead ends and repeated searches fill the subagent's context. The lead agent sees none of it.", zh: "网页、无效的尝试、重复的搜索，都留在子 agent 的上下文里，主 agent 完全看不到。" },
                on: ["hotels", "web"],
                flow: [{ from: "web", to: "hotels", label: { en: "page text", zh: "网页内容" } }],
                card: { title: { en: "Hotel agent’s context, in tokens (example)", zh: "酒店子 agent 的上下文，单位 token（示例）" }, by: "data", bars: [{ name: { en: "Brief", zh: "任务书" }, value: 200, shown: { en: "200", zh: "200" } }, { name: { en: "30 web pages", zh: "30 个网页" }, value: 45000, shown: { en: "45,000", zh: "45,000" } }, { name: { en: "Its own notes", zh: "自己的笔记" }, value: 2500, shown: { en: "2,500", zh: "2,500" } }, { name: { en: "Final report", zh: "最后的报告" }, value: 250, shown: { en: "250", zh: "250" }, mark: "good" }] },
              },
              {
                title: { en: "Only the reports return", zh: "只返回报告" },
                text: { en: "The lead agent receives three short texts.", zh: "主 agent 收到三段简短的文字。" },
                on: ["trains", "hotels", "sights", "lead"],
                flow: [{ from: "trains", to: "lead", label: { en: "report", zh: "报告" } }, { from: "hotels", to: "lead", label: { en: "report", zh: "报告" }, together: true }, { from: "sights", to: "lead", label: { en: "report", zh: "报告" }, together: true }],
                card: { title: { en: "What the lead agent receives", zh: "主 agent 收到的内容" }, by: "model", table: { head: [{ en: "Hotel", zh: "酒店" }, { en: "Price", zh: "价格" }, { en: "Station", zh: "车站" }, { en: "Walk", zh: "步行" }], rows: [{ cells: [{ en: "A", zh: "A" }, { en: "128 EUR", zh: "128 欧元" }, { en: "Gojo", zh: "五条" }, { en: "4 min", zh: "4 分钟" }] }, { cells: [{ en: "B", zh: "B" }, { en: "140 EUR", zh: "140 欧元" }, { en: "Karasuma Oike", zh: "乌丸御池" }, { en: "6 min", zh: "6 分钟" }] }, { cells: [{ en: "C", zh: "C" }, { en: "117 EUR", zh: "117 欧元" }, { en: "Kujo", zh: "九条" }, { en: "9 min", zh: "9 分钟" }] }] }, verdict: { good: false, text: { en: "Not checked: breakfast prices", zh: "未核实：早餐价格" } } },
              },
              { title: { en: "Combine and answer", zh: "汇总并回答" }, text: { en: "The lead agent checks that the parts fit together, for example that the hotel is near the right station, and writes the plan.", zh: "主 agent 检查各部分是否吻合，比如酒店是否靠近合适的车站，然后写出行程。" }, on: ["lead", "you"], flow: [{ from: "lead", to: "you", label: { en: "one plan", zh: "完整行程" } }] },
            ],
          },
        },
        {
          type: "table",
          head: [{ en: "You gain", zh: "你得到" }, { en: "You pay", zh: "你付出" }],
          rows: [
            [{ en: "A main context that stays small and clear", zh: "主上下文保持精简、清楚" }, { en: "Details that the report left out are gone from view", zh: "报告没有写到的细节，主 agent 无法看到" }],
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
        { type: "p", text: { en: "Many subagent failures start with a vague brief. Imagine sending the message to a colleague who joined today and cannot ask you anything.", zh: "子 agent 出错，很多时候是因为任务书太含糊。写任务书时，可以设想收到它的是一位今天刚入职、又无法向你提问的同事。" } },
        {
          type: "table",
          head: [{ en: "Part", zh: "部分" }, { en: "Vague", zh: "含糊" }, { en: "Clear", zh: "清楚" }],
          rows: [
            [{ en: "Goal", zh: "目标" }, { en: "Look into hotels", zh: "看看酒店" }, { en: "Find 3 hotels in Kyoto for 2 adults, 12 to 15 May", zh: "为 2 位成人找 3 家京都酒店，5 月 12 日至 15 日" }],
            [{ en: "Limits", zh: "限制" }, { en: "Not too expensive", zh: "别太贵" }, { en: "At most 150 EUR per night. Do not book", zh: "每晚不超过 150 欧元，不要预订" }],
            [{ en: "Report", zh: "报告" }, { en: "Tell me what you find", zh: "告诉我找到了什么" }, { en: "Name, price, station, link. Say what you could not check", zh: "名称、价格、车站、链接，并说明哪些没能核实" }],
            [{ en: "Border", zh: "边界" }, { en: "(missing)", zh: "（没写）" }, { en: "Another agent handles trains. Skip them", zh: "交通由另一个 agent 负责，无需处理" }],
          ],
        },
        { type: "p", text: { en: "If you often need the same kind of subagent, save its brief as a file. In Claude Code, a subagent is a Markdown file. The `description` tells the main agent when to use it, and `tools` limits what it can do.", zh: "如果经常需要同一种子 agent，可以把任务书存成文件。在 Claude Code 里，一个子 agent 就是一个 Markdown 文件：`description` 告诉主 agent 什么时候用它，`tools` 限制它能做什么。" } },
        { type: "code", lang: "markdown", title: { en: ".claude/agents/hotel-finder.md", zh: ".claude/agents/hotel-finder.md" }, code: "---\nname: hotel-finder\ndescription: Finds and compares hotels for given dates and a budget. Use when a trip plan needs a place to stay.\ntools: WebSearch, WebFetch\nmodel: haiku\n---\n\nYou compare hotels. You never book.\n\nFor each hotel, open its own page and confirm the price for the dates given.\nReturn at most 3 hotels, one line each: name, price per night,\nnearest station, link. End with a list of anything you could not confirm." },
      ],
    },
    {
      id: "one-or-many",
      kind: "practice",
      title: { en: "Start with one agent", zh: "先用一个 agent" },
      blocks: [
        { type: "p", text: { en: "One agent has a real advantage: it knows everything that was said and done. Split the work only when you can name the benefit.", zh: "单个 agent 有一个明显的好处：之前说过和做过的一切，它都知道。只有能明确说出拆分的好处时，才值得拆分。" } },
        {
          type: "sorter",
          data: {
            prompt: { en: "One agent, or subagents?", zh: "用一个 agent，还是用子 agent？" },
            bins: [
              { id: "one", label: { en: "One agent", zh: "一个 agent" }, tone: "harness" },
              { id: "sub", label: { en: "Subagents", zh: "子 agent" }, tone: "model" },
            ],
            items: [
              { label: { en: "Rename a function and fix its two callers", zh: "给一个函数改名，并修改两处调用" }, bin: "one", icon: "code", why: { en: "Small and connected. Writing the brief would take longer than the job.", zh: "任务小，而且前后相关，写任务书比完成任务更费时间。" } },
              { label: { en: "Find one error in 200 MB of logs", zh: "在 200 MB 日志里找一个错误" }, bin: "sub", icon: "search", why: { en: "Much reading, one short answer. Keep the logs out of the main context.", zh: "需要阅读的内容很多，答案很短。应避免让日志进入主上下文。" } },
              { label: { en: "Compare five suppliers on the same points", zh: "按同样的标准比较五家供应商" }, bin: "sub", icon: "scales", why: { en: "Five independent jobs with the same report format can run together.", zh: "五项任务互不依赖，报告格式相同，可以同时进行。" } },
              { label: { en: "Work out a text with you, line by line", zh: "和你一起逐句修改文案" }, bin: "one", icon: "chats", why: { en: "Every step depends on your last remark. A fresh context would miss it.", zh: "每一步都取决于你刚才的意见，全新的上下文里没有这些。" } },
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
        { type: "note", tone: "warn", title: { en: "A summary can be wrong", zh: "摘要也会出错" }, text: { en: "A report sounds just as sure when the subagent missed something. For important facts, have the main agent open the source.", zh: "子 agent 有遗漏时，报告的语气同样肯定。重要的事实，要让主 agent 打开原始来源核对。" } },
      ],
    },
  ],
  tools: [
    { name: "Subagents in Claude Code", brand: "claude-code", url: "https://code.claude.com/docs/en/sub-agents", text: { en: "Built-in subagents for search and planning, and your own as Markdown files.", zh: "自带用于搜索和规划的子 agent，也可以用 Markdown 文件定义自己的。" } },
    { name: "Claude Agent SDK", brand: "claude", url: "https://code.claude.com/docs/en/agent-sdk/subagents", text: { en: "Define and start subagents from your own program.", zh: "在自己的程序里定义和启动子 agent。" } },
    { name: "LangGraph", brand: "langgraph", url: "https://docs.langchain.com/oss/python/langgraph/overview", text: { en: "Draw the order of steps and agents as a graph in code. Useful when the path is fixed.", zh: "用代码把步骤和 agent 的顺序写成一张图，适合流程固定的场景。" } },
  ],
  quiz: [
    { q: { en: "You told the main agent that you are allergic to feathers. The hotel subagent ignored it. Why, most likely?", zh: "你告诉过主 agent 自己对羽毛过敏，酒店子 agent 却没有考虑这一点。最可能的原因是什么？" }, options: [{ en: "The allergy was not in its brief", zh: "任务书里没有写过敏这件事" }, { en: "Its context was already full", zh: "它的上下文已经满了" }, { en: "Its report was too short", zh: "它的报告写得太短" }], answer: 0, miss: { 1: { en: "A subagent starts with an empty context, so there was plenty of room.", zh: "子 agent 开始时上下文是空的，还有很多空间。" }, 2: { en: "The hotel was chosen before the report was written.", zh: "写报告之前，酒店就已经选好了。" } }, why: { en: "It starts with a clean context. What the brief leaves out, it cannot know.", zh: "它从空的上下文开始，任务书没有写的事，它无从知道。" } },
    { q: { en: "Three subagents work at the same time. The total waiting time is close to that of the slowest one.", zh: "三个子 agent 同时工作时，总等待时间接近其中最慢的那个。" }, answer: true, why: { en: "They search and read side by side, each in its own context, so their times are not added up.", zh: "它们各自在自己的上下文里同时搜索和阅读，所以时间不会相加。" } },
    { q: { en: "Three subagents replace one agent and finish faster. What usually happens to the total number of tokens?", zh: "用三个子 agent 代替一个 agent，完成得更快了。token 总量通常会怎样变化？" }, options: [{ en: "It falls to about a third", zh: "降到约三分之一" }, { en: "It stays about the same", zh: "基本保持不变" }, { en: "It rises", zh: "会增加" }], answer: 2, miss: { 0: { en: "The work is shared, but each agent also needs its own instructions and reading.", zh: "工作虽然分开了，但每个 agent 都要各自读取指令和资料。" }, 1: { en: "Extra instructions and reports have to be read as well.", zh: "多出来的指令和报告同样要消耗 token。" } }, why: { en: "Each one needs its own instructions, reading and report. You often trade tokens for time and a clean context.", zh: "每个子 agent 都有自己的指令、阅读和报告。通常是用更多 token 换取时间和干净的上下文。" } },
    { q: { en: "Which jobs are a good fit for a subagent?", zh: "哪些任务适合交给子 agent？" }, options: [{ en: "Read 40 reviews and return the three most common complaints", zh: "阅读 40 条评价，返回最常见的三种抱怨" }, { en: "Continue a discussion with you about the wording of a letter", zh: "继续和你讨论一封信的措辞" }, { en: "Compare four rival shops on the same five points", zh: "按同样的五项标准比较四家竞争对手" }, { en: "Correct one spelling mistake in a file that is already open", zh: "改正已打开文件里的一个错别字" }], answer: [0, 2], miss: { 1: { en: "It depends on what you have just said, and a new agent has not seen that.", zh: "这取决于你刚才说过的话，而新的 agent 没有看到。" }, 3: { en: "Writing the brief would take longer than the correction.", zh: "写任务书花的时间，比直接改正还要长。" } }, why: { en: "Both need much reading, return a short result and make sense by themselves. The discussion depends on your last remark, which a fresh context would not have.", zh: "这两项都要阅读大量内容，结果简短，任务本身也独立完整。讨论措辞取决于你刚才的意见，而新的上下文里没有这些。" } },
  ],
  sources: [
    { label: "Claude Code: Create custom subagents", url: "https://code.claude.com/docs/en/sub-agents" },
    { label: "Anthropic: How we built our multi-agent research system", url: "https://www.anthropic.com/engineering/multi-agent-research-system" },
    { label: "Anthropic: Effective context engineering for AI agents", url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents" },
    { label: "Anthropic: Building effective agents", url: "https://www.anthropic.com/engineering/building-effective-agents" },
  ],
};
