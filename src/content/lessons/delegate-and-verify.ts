import type { LessonBody } from "../types";

export const delegateAndVerify: LessonBody | null = {
  essence: {
    en: "“Done” is a claim. Say in advance what done means, ask for evidence with the result, and check that evidence before you use it.",
    zh: "“做好了”只是 agent 的说法。先讲清楚怎样才算完成，要求它连同证据一起交付，核对之后再使用。",
  },
  sections: [
    {
      id: "done-is-a-claim",
      kind: "idea",
      title: { en: "“Done” is a claim", zh: "“做好了”需要核对" },
      blocks: [
        { type: "p", text: { en: "You run a small café. You give an agent the sales file for March and ask for a one-page report. Three minutes later it says: “Done.” The page looks tidy and the sentences sound sure. Is it right?", zh: "你经营一家小咖啡馆，把三月的销售文件交给 agent，请它写一页报告。三分钟后它说：“做好了。”报告排版整齐，语气也很肯定。但内容对不对？" } },
        { type: "p", text: { en: "You cannot tell from the look of it. A model writes a wrong number as fluently as a right one. It also stops when the work seems finished to it, and that may not be when the work meets your needs.", zh: "光看外表无法判断。模型写错误的数字，和写正确的数字一样流畅。它觉得做完了就会停下，但这时的结果未必符合你的要求。" } },
        { type: "p", text: { en: "So three jobs stay with you, whatever the agent does:", zh: "所以，无论 agent 做了多少，有三件事仍然要由你来做：" } },
        { type: "list", ordered: true, items: [
          { en: "**Decide what to hand over**, and how far the agent may go without you.", zh: "**决定交出什么**，以及 agent 可以自己做到哪一步。" },
          { en: "**Say what done means** before the work starts, in points that can be checked.", zh: "**讲清楚怎样才算完成**，在开始之前列出可以逐条检查的要求。" },
          { en: "**Check the result** against those points. Your name is on the report, so its mistakes are yours too.", zh: "**对照要求检查结果**。报告是以你的名义发出的，出了错也由你负责。" },
        ] },
      ],
    },
    {
      id: "what-to-hand-over",
      kind: "mechanism",
      title: { en: "What to hand over", zh: "哪些任务适合交出去" },
      blocks: [
        { type: "p", text: { en: "The time you save is the time the task took you, minus the time to explain it and to check it. A task that is quick to check is a good one to hand over. A task that you can only check by doing it again saves you nothing.", zh: "交出任务能省多少时间，要用你自己做的时间，减去说明任务和检查结果的时间。检查起来很快的任务，适合交出去。如果只有重做一遍才能检查，就省不下时间。" } },
        {
          type: "chart",
          data: {
            title: { en: "Your own minutes, with and without the agent", zh: "自己做与交给 agent，各花你多少分钟" },
            note: { en: "Made-up numbers that show how to compare. The minutes when the agent works alone are not counted.", zh: "示意数值，用来说明如何比较。agent 独自工作的时间没有计入。" },
            rows: [
              { label: { en: "Do it yourself", zh: "自己做" }, tone: "human" },
              { label: { en: "Explain the task", zh: "说明任务" }, tone: "model" },
              { label: { en: "Check the result", zh: "检查结果" }, tone: "harness" },
            ],
            steps: [
              { title: { en: "A report with its sums shown", zh: "附有计算过程的报告" }, text: { en: "You explain it well and ask for the source of each number. Explaining and checking take 25 minutes in place of 90.", zh: "你把任务讲清楚，并要求每个数字注明来源。说明加检查共 25 分钟，自己做要 90 分钟。" }, axis: { en: "Minutes of your time", zh: "你花的时间（分钟）" }, max: 100, bars: [{ to: 90, shown: { en: "90 min", zh: "90 分钟" } }, { to: 10, shown: { en: "10 min", zh: "10 分钟" } }, { from: 10, to: 25, shown: { en: "15 min", zh: "15 分钟" }, mark: "good" }] },
              { title: { en: "The same report, no sources", zh: "同一份报告，但没有来源" }, text: { en: "You explain it in one line. Now you have to work out every number again, and most of the gain is gone.", zh: "你只用一句话交代任务，结果每个数字都要重新算一遍，省下的时间所剩无几。" }, axis: { en: "Minutes of your time", zh: "你花的时间（分钟）" }, max: 100, bars: [{ to: 90, shown: { en: "90 min", zh: "90 分钟" } }, { to: 2, shown: { en: "2 min", zh: "2 分钟" } }, { from: 2, to: 77, shown: { en: "75 min", zh: "75 分钟" }, mark: "bad" }] },
              { title: { en: "Pick today’s special", zh: "选今天的特价菜" }, text: { en: "You know the answer in three minutes. Explaining your taste takes longer than choosing.", zh: "你自己三分钟就能决定，把口味和考虑讲给 agent 听反而更慢。" }, axis: { en: "Minutes of your time", zh: "你花的时间（分钟）" }, max: 100, bars: [{ to: 3, shown: { en: "3 min", zh: "3 分钟" }, mark: "good" }, { to: 8, shown: { en: "8 min", zh: "8 分钟" } }, { from: 8, to: 12, shown: { en: "4 min", zh: "4 分钟" } }] },
            ],
          },
        },
        { type: "p", text: { en: "Time is one question. The other is what happens if the result is wrong. Together they tell you how much freedom to give.", zh: "除了时间，还要考虑结果出错会怎样。两个问题合在一起，就能决定给 agent 多大的自由。" } },
        {
          type: "table",
          head: [{ en: "The task", zh: "任务的特点" }, { en: "How to hand it over", zh: "怎样交出去" }, { en: "Café example", zh: "咖啡馆的例子" }],
          rows: [
            [{ en: "Easy to check, easy to undo", zh: "容易检查，也容易撤销" }, { en: "Let it finish, then look at the result", zh: "让它做完，再看结果" }, { en: "Sort 200 photos into folders, keeping the originals", zh: "把 200 张照片分类放好，保留原件" }],
            [{ en: "Easy to check, hard to undo", zh: "容易检查，但很难撤销" }, { en: "Let it prepare everything, and approve the last step yourself", zh: "准备工作都交给它，最后一步由你批准" }, { en: "An email to all customers", zh: "给所有顾客发邮件" }],
            [{ en: "Hard to check, easy to undo", zh: "很难检查，但容易撤销" }, { en: "Split it into parts that you can check one by one", zh: "拆成几部分，逐个检查" }, { en: "A new price list built from ten suppliers’ offers", zh: "根据十家供应商的报价制定新价目表" }],
            [{ en: "Hard to check, hard to undo", zh: "很难检查，也很难撤销" }, { en: "Do it yourself or with an expert, and use the agent for research", zh: "自己做，或请专业人士做，agent 只帮忙查资料" }, { en: "Signing a five-year lease", zh: "签一份五年的租约" }],
          ],
        },
        { type: "p", text: { en: "More trust does not have to mean less attention. Anthropic looked at how people use Claude Code. Experienced users approve single steps less often, yet they interrupt the agent more often than beginners do. They let it work and step in when something looks wrong.", zh: "更信任 agent，不等于不再留意它。Anthropic 研究过人们怎样使用 Claude Code：有经验的用户较少逐步批准，但打断 agent 的次数比新手更多。他们放手让它工作，发现不对就介入。" } },
      ],
    },
    {
      id: "the-march-report",
      kind: "example",
      title: { en: "Checking the March report", zh: "验收三月的报告" },
      blocks: [
        {
          type: "scene",
          scene: {
            title: { en: "From a request to a report you can use", zh: "从提出要求到放心使用" },
            cols: 3,
            rows: 2,
            nodes: [
              { id: "you", label: { en: "You", zh: "你" }, icon: "user", tone: "human", col: 1, row: 1 },
              { id: "agent", label: { en: "Agent", zh: "Agent" }, icon: "robot", tone: "model", col: 2, row: 1 },
              { id: "sales", label: { en: "Sales file", zh: "销售文件" }, icon: "database", tone: "data", col: 3, row: 1 },
              { id: "report", label: { en: "Report", zh: "报告" }, icon: "file", tone: "data", col: 2, row: 2 },
            ],
            edges: [["you", "agent"], ["agent", "sales"], ["agent", "report"], ["you", "report"]],
            steps: [
              {
                title: { en: "Say what done means", zh: "讲清楚怎样才算完成" },
                text: { en: "The request names the goal, the source, the points you will check and what the agent must leave alone.", zh: "交代任务时，写明目的、数据来源、你会检查什么，以及不能做什么。" },
                on: ["you", "agent"],
                flow: [{ from: "you", to: "agent", label: { en: "the task", zh: "任务" } }],
                card: { title: { en: "What you ask for", zh: "你的要求" }, by: "human", rows: [{ name: { en: "Goal", zh: "目的" }, value: { en: "One page on March sales for Monday’s team meeting", zh: "一页三月销售报告，周一开会用" } }, { name: { en: "Source", zh: "数据来源" }, value: { en: "Only sales-march.csv", zh: "只用 sales-march.csv" } }, { name: { en: "Done when", zh: "完成标准" }, value: { en: "All 31 days are covered, each number says which rows it comes from, guesses are marked", zh: "覆盖全部 31 天，每个数字注明来自哪些行，推测要标明" } }, { name: { en: "Do not", zh: "不要做" }, value: { en: "Send it to anyone", zh: "发给任何人" } }] },
              },
              { title: { en: "The agent works", zh: "Agent 开始工作" }, text: { en: "It reads the file, adds up the sales and writes the page.", zh: "它读取文件，汇总销售额，写出报告。" }, on: ["agent", "sales", "report"], flow: [{ from: "sales", to: "agent", label: { en: "sales rows", zh: "销售记录" } }, { from: "agent", to: "report", label: { en: "one page", zh: "一页报告" } }] },
              {
                title: { en: "It says “done”", zh: "它说“做好了”" },
                text: { en: "Because you asked for sources, every claim comes with something you can look up.", zh: "因为你要求注明来源，每个说法都附有可以核对的依据。" },
                on: ["agent", "you"],
                flow: [{ from: "agent", to: "you", label: { en: "done", zh: "做好了" } }],
                card: { title: { en: "Claims in the report", zh: "报告里的说法" }, by: "model", table: { head: [{ en: "Claim", zh: "说法" }, { en: "Evidence given", zh: "给出的依据" }], rows: [{ cells: [{ en: "March sales: $18,600", zh: "三月销售额 18600 元" }, { en: "Rows 2 to 31, column “total”", zh: "第 2 至 31 行的“合计”列" }] }, { cells: [{ en: "Best day: Saturday 14 March", zh: "最好的一天：3 月 14 日，周六" }, { en: "Row 15", zh: "第 15 行" }] }, { cells: [{ en: "Rain kept guests away in week 2", zh: "第二周因下雨客人减少" }, { en: "None", zh: "无" }] }] } },
              },
              {
                title: { en: "Check where it counts", zh: "抓住重点核对" },
                text: { en: "You do not repeat the work. You check the total, one detail and the claim without evidence. Row 1 holds the headings, so 31 days should end at row 32.", zh: "你不必重做一遍，只核对总数、一个细节和没有依据的说法。第 1 行是表头，31 天的数据应该到第 32 行为止。" },
                on: ["you", "report"],
                flow: [{ from: "report", to: "you", label: { en: "three claims", zh: "三个说法" } }],
                card: { title: { en: "What you find", zh: "核对结果" }, by: "human", table: { head: [{ en: "Claim", zh: "说法" }, { en: "Finding", zh: "发现" }], rows: [{ cells: [{ en: "$18,600", zh: "18600 元" }, { en: "Row 32 is missing: 31 March", zh: "漏了第 32 行：3 月 31 日" }], mark: "bad" }, { cells: [{ en: "14 March", zh: "3 月 14 日" }, { en: "Row 15 agrees", zh: "与第 15 行一致" }], mark: "good" }, { cells: [{ en: "Rain", zh: "下雨" }, { en: "The file says nothing about weather", zh: "文件里没有天气信息" }], mark: "bad" }] } },
              },
              {
                title: { en: "Send it back with the facts", zh: "指出问题，退回修改" },
                text: { en: "You say what is wrong and how you know. “Please check again” would leave the agent guessing.", zh: "说明哪里不对、依据是什么。如果只说“再检查一下”，agent 只能猜。" },
                on: ["you", "agent"],
                flow: [{ from: "you", to: "agent", label: { en: "2 problems", zh: "两处问题" } }],
                card: { title: { en: "Your answer", zh: "你的回复" }, by: "human", chat: [{ by: "human", text: { en: "The total stops at row 31, so 31 March is missing. The file has no weather data: remove that sentence or mark it as a guess.", zh: "总数只算到第 31 行，漏了 3 月 31 日。文件里没有天气数据，请删掉那句话，或标明是推测。" } }] },
              },
              { title: { en: "The agent corrects it", zh: "Agent 修改报告" }, text: { en: "It adds the missing row and removes the sentence about rain.", zh: "它补上漏掉的一行，并删除关于下雨的句子。" }, on: ["agent", "sales", "report"], flow: [{ from: "sales", to: "agent", label: { en: "row 32", zh: "第 32 行" } }, { from: "agent", to: "report", label: { en: "new version", zh: "新版本" } }] },
              {
                title: { en: "Check again, then accept", zh: "再次核对后接受" },
                text: { en: "You check the new version, since a correction can break something else. Then you take it to the meeting.", zh: "修改可能带来新的错误，所以要核对新版本，然后再带去开会。" },
                on: ["you", "report"],
                flow: [{ from: "report", to: "you", label: { en: "new version", zh: "新版本" } }],
                card: { title: { en: "The three points you asked for", zh: "你提出的三条标准" }, by: "human", rows: [{ name: { en: "All 31 days", zh: "覆盖 31 天" }, value: { en: "Rows 2 to 32, $19,240", zh: "第 2 至 32 行，19240 元" }, mark: "good" }, { name: { en: "Sources", zh: "注明来源" }, value: { en: "Every number has its rows", zh: "每个数字都有对应的行" }, mark: "good" }, { name: { en: "Guesses", zh: "推测" }, value: { en: "None left", zh: "已全部删除" }, mark: "good" }], verdict: { good: true, text: { en: "Accepted", zh: "验收通过" } } },
              },
            ],
          },
        },
        { type: "p", text: { en: "The missing day took a minute to find because the request asked for sources. A good request makes checking cheap.", zh: "漏掉的那一天，你一分钟就找到了，因为一开始就要求注明来源。任务交代得好，检查就省力。" } },
      ],
    },
    {
      id: "ask-for-evidence",
      kind: "practice",
      title: { en: "Ask for the right evidence", zh: "要求合适的证据" },
      blocks: [
        { type: "p", text: { en: "Good evidence is something you can look at without trusting the agent. What that is depends on the kind of result.", zh: "好的证据，是你不必相信 agent 也能亲自核对的东西。结果的类型不同，需要的证据也不同。" } },
        {
          type: "table",
          head: [{ en: "Result", zh: "结果" }, { en: "Ask for", zh: "要求提供" }, { en: "Then check", zh: "重点核对" }],
          rows: [
            [{ en: "Numbers", zh: "数字" }, { en: "The rows used and the sum", zh: "用了哪些行、怎样计算" }, { en: "The total, the first and last row, one row in the middle", zh: "总数、首尾两行，再抽查中间一行" }],
            [{ en: "Summary of a document", zh: "文档摘要" }, { en: "The page or paragraph for each point", zh: "每个要点出自哪一页或哪一段" }, { en: "Two points against the text, and whether something important is missing", zh: "用原文核对两个要点，看有没有漏掉重要内容" }],
            [{ en: "Research on the web", zh: "网上调研" }, { en: "A link and a date for each fact", zh: "每个事实的链接和日期" }, { en: "Open the links that your decision depends on", zh: "打开影响决定的那几个链接" }],
            [{ en: "A message to someone", zh: "发给别人的消息" }, { en: "A draft, with the receiver shown", zh: "草稿，并写明收件人" }, { en: "Names, dates, promises, who gets it", zh: "姓名、日期、承诺和收件人" }],
            [{ en: "An action, such as a booking", zh: "操作，比如预订" }, { en: "The confirmation itself", zh: "确认单本身" }, { en: "Look in the booking system or your inbox", zh: "到预订系统或邮箱里查看" }],
            [{ en: "Code", zh: "代码" }, { en: "The test command and its output", zh: "测试命令和输出" }, { en: "Try the changed feature yourself", zh: "亲自试用改动的功能" }],
          ],
        },
        { type: "p", text: { en: "Better still, give the agent the check itself. If it can run a test or compare its total with the till’s total, it finds many mistakes before you see them. A second agent that has not seen the conversation can also review the result, since it is not attached to the first one’s choices. Both save you time. Neither replaces your own look at the points that matter most.", zh: "更好的办法，是把检查方法也交给 agent。如果它能运行测试，或者把总数和收银机的记录对照，很多错误在你看到之前就已经改好。也可以让另一个没看过对话的 agent 来审查，它不会受前一个 agent 思路的影响。两种办法都能省时间，但最重要的几点仍然要你亲自看。" } },
        { type: "fold", title: { en: "A request you can copy and fill in", zh: "可以照着填写的任务说明" }, blocks: [
          { type: "code", lang: "text", title: { en: "Task request", zh: "任务说明" }, code: `Goal:       what this is for, and who will use it
Source:     the files or sites to use, and nothing else
Done when:  1. ...
            2. ...
            3. ...
Evidence:   for each number or fact, say where it comes from
Unsure:     mark guesses, and list what you could not find
Do not:     send, publish, pay or delete anything` },
        ] },
        {
          type: "sorter",
          data: {
            prompt: { en: "The agent reports back. Is this enough to accept the work, or do you need to check further?", zh: "Agent 交来结果。这些信息足以验收，还是需要进一步核对？" },
            bins: [
              { id: "accept", label: { en: "Enough", zh: "可以验收" }, tone: "tool" },
              { id: "check", label: { en: "Check further", zh: "继续核对" }, tone: "human" },
            ],
            items: [
              { label: { en: "“I double-checked all the numbers.”", zh: "“所有数字我都仔细核对过了。”" }, bin: "check", icon: "message", why: { en: "This is one more claim. Ask which rows it used and compare one of them.", zh: "这仍然只是一个说法。应该问它用了哪些行，再抽查其中一行。" } },
              { label: { en: "You find the booking in the restaurant’s own system", zh: "你在餐厅的系统里查到了这笔预订" }, bin: "accept", icon: "check", why: { en: "You saw the outcome itself, in a place the agent’s words cannot change.", zh: "你看到的是实际结果，不依赖 agent 的说法。" } },
              { label: { en: "A summary with ten links, none of them opened", zh: "一份附有十个链接的摘要，你一个也没打开" }, bin: "check", icon: "globe", why: { en: "A link only helps when someone opens it. Start with the ones your decision depends on.", zh: "链接要打开看过才有用，先看影响决定的那几个。" } },
              { label: { en: "Photos sorted into folders, originals kept, and ten random ones are right", zh: "照片已分类，原件都在，随机抽查十张都正确" }, bin: "accept", icon: "folder", why: { en: "A mistake here is cheap and easy to undo, so a sample is enough.", zh: "这里出错代价很小，也容易撤销，抽查就够了。" } },
              { label: { en: "Tests passed, but the code was changed again afterwards", zh: "测试通过了，但之后代码又改过" }, bin: "check", icon: "code", why: { en: "The evidence belongs to an older version. Run the tests on the final one.", zh: "证据对应的是旧版本，应该对最终版本重新测试。" } },
            ],
          },
        },
        { type: "p", text: { en: "Checking by hand works for one result. When the same kind of task runs every day, write the check down and run it on many cases. That is an [eval](/learn/evals), the subject of the next lesson.", zh: "人工核对适合单个结果。如果同类任务每天都要做，就把检查方法写下来，用在许多例子上，这就是下一课要讲的[评测](/learn/evals)。" } },
      ],
    },
  ],
  tools: [
    { name: "Claude Code best practices", brand: "claude-code", url: "https://code.claude.com/docs/en/best-practices", text: { en: "How to describe a task, give the agent a check it can run and ask for evidence. Written for code, but most of it fits other work.", zh: "介绍如何描述任务、提供可运行的检查，以及要求证据。内容以写代码为主，大部分也适用于其他工作。" } },
    { name: "Claude Code: code review", brand: "claude-code", url: "https://code.claude.com/docs/en/code-review-local", text: { en: "Lets a fresh agent, which has not seen your conversation, review a change.", zh: "让一个没看过对话的新 agent 审查代码改动。" } },
    { name: "AI Fluency", brand: "claude", url: "https://academy.claude.com/courses/ai-fluency-framework-foundations", text: { en: "A free course from Anthropic and two professors on delegating to AI, describing a task and judging the result.", zh: "Anthropic 与两位教授合作的课程，讲怎样把工作交给 AI、描述任务和判断结果。" } },
  ],
  quiz: [
    { q: { en: "An agent says its report is complete and correct. What does this tell you?", zh: "Agent 说报告完整无误。这说明什么？" }, options: [{ en: "It has compared every number with the source", zh: "它已把每个数字和来源对照过" }, { en: "It considers the work finished, which you still need to check", zh: "它认为工作已完成，你仍需核对" }, { en: "The report meets the points you listed", zh: "报告符合你列出的要求" }], answer: 1, miss: { 0: { en: "It may have, but this sentence does not show it. You would need to see the rows and the sums.", zh: "也许对照过，但这句话无法证明。你需要看到它用的行和计算过程。" }, 2: { en: "Only a comparison with your list can show that.", zh: "只有对照你的要求逐条检查，才能知道。" } }, why: { en: "A model can state a mistake with full confidence. Its words are a claim until you see evidence.", zh: "模型犯错时，语气也可能很肯定。在看到证据之前，这只是一个说法。" } },
    { q: { en: "You want an agent to email 3,000 customers about new opening hours. How do you hand this over?", zh: "你想让 agent 给 3000 位顾客发邮件，通知新的营业时间。怎样交出去比较合适？" }, options: [{ en: "It prepares the text and the list, and you approve the sending", zh: "它准备正文和名单，由你批准发送" }, { en: "It sends the email and shows you a copy afterwards", zh: "它直接发送，事后给你看一份" }, { en: "You write everything yourself, since email is risky", zh: "邮件有风险，全部由你自己写" }], answer: 0, miss: { 1: { en: "By then 3,000 people have it, and a wrong date cannot be taken back.", zh: "那时 3000 人已经收到，日期写错也无法收回。" }, 2: { en: "Writing a draft is easy to check and to undo. Think about which single step is not.", zh: "写草稿容易检查，也容易修改。想一想，哪一步不是这样？" } }, why: { en: "The text is quick to check, but sending cannot be undone. So that one step waits for you.", zh: "正文检查起来很快，但发送之后无法撤销，所以只有这一步需要等你批准。" } },
    { q: { en: "Which of these are evidence you can check for yourself?", zh: "哪些属于你能亲自核对的证据？" }, options: [{ en: "The paragraph number for each point of a summary", zh: "摘要中每个要点对应的段落编号" }, { en: "A sentence saying that the agent is 95% sure", zh: "一句“我有 95% 的把握”" }, { en: "The confirmation email from the hotel", zh: "酒店发来的确认邮件" }, { en: "A long description of how carefully it worked", zh: "一大段说明，讲它做得多仔细" }], answer: [0, 2], miss: { 1: { en: "The number is part of the model’s text. Nothing lets you test it.", zh: "这个数字也是模型写出来的文字，你没有办法检验。" }, 3: { en: "It describes the work, but you cannot compare it with anything.", zh: "它描述了工作过程，但没有可以对照的东西。" } }, why: { en: "Both lead you to something outside the agent’s own words: the original text and the hotel.", zh: "两者都能让你看到 agent 说法之外的东西：原文和酒店的答复。" } },
    { q: { en: "If checking a result takes as long as doing the task yourself, you save time by asking for a result that is easier to check.", zh: "如果检查结果和自己做一样费时，那么要求 agent 交付更容易检查的结果，可以节省时间。" }, answer: true, why: { en: "Sources, small parts and shown sums turn a full repeat into a few quick looks.", zh: "注明来源、拆成小块、列出计算过程，都能让你不必重做，只需快速核对几处。" } },
    { q: { en: "The report has a wrong total. Which reply helps the agent most?", zh: "报告的总数错了。哪种回复对 agent 最有帮助？" }, options: [{ en: "“This is wrong. Try harder.”", zh: "“错了，认真一点。”" }, { en: "“Please check everything again.”", zh: "“请全部重新检查一遍。”" }, { en: "“The total stops at row 31. Row 32 is missing.”", zh: "“总数只算到第 31 行，漏了第 32 行。”" }], answer: 2, miss: { 0: { en: "It does not say what is wrong, so the agent has to guess.", zh: "没有说明错在哪里，agent 只能猜。" }, 1: { en: "It may find the mistake, or change something that was right.", zh: "它也许能找到错误，也可能把原本正确的地方改掉。" } }, why: { en: "It names the mistake and how you know, so the agent can fix it and you can check that one spot.", zh: "它指出了错误和依据，agent 可以直接修改，你也知道该核对哪里。" } },
  ],
  sources: [
    { label: "Claude Code: Best practices", url: "https://code.claude.com/docs/en/best-practices" },
    { label: "Anthropic: Measuring AI agent autonomy in practice", url: "https://www.anthropic.com/research/measuring-agent-autonomy" },
    { label: "AI Fluency: Framework and Foundations", url: "https://academy.claude.com/courses/ai-fluency-framework-foundations" },
  ],
};
