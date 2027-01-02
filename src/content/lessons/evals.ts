import type { LessonBody } from "../types";

export const evals: LessonBody | null = {
  essence: {
    en: "An eval is a test for an agent: give it a fixed task, let it try several times, and check the result by the same rule each time.",
    zh: "评测就像给 agent 考试：题目固定，重复作答几次，每次都用同一条规则检查结果。",
  },
  sections: [
    {
      id: "better-or-lucky",
      kind: "idea",
      title: { en: "Better, or just lucky?", zh: "是改进，还是偶然？" },
      blocks: [
        { type: "p", text: { en: "Your refund agent paid a customer who was outside the 30-day limit. You add a line to the prompt, try the same message again, and it refuses correctly. That does not prove it is fixed. You have seen one good run. You do not know whether the next run will be good, or whether normal refunds still work.", zh: "你的退款 agent 给一位超过 30 天期限的客户退了款。你在提示词里加了一句，再试同样的消息，它正确拒绝了。但这还不能证明问题已经解决：你只看到一次正确的结果，不知道下一次是否仍然正确，也不知道正常的退款是否还能办理。" } },
        { type: "p", text: { en: "A model can answer the same question differently each time. So testing an agent needs two additions to ordinary testing: repeat each task, and look at how often it succeeds.", zh: "同一个问题，模型每次的回答可能不同。所以测试 agent 要比普通测试多做两件事：每道题重复测几次，再看成功的比例。" } },
        {
          type: "terms",
          items: [
            { term: { en: "Task", zh: "任务（task）" }, icon: "file", text: { en: "One test case: a starting situation, a request, and what counts as success.", zh: "评测里的一道题，写明初始情况、一个请求，以及怎样才算成功。" } },
            { term: { en: "Trial", zh: "试验（trial）" }, icon: "loop", text: { en: "One attempt at a task. Several trials show how steady the agent is.", zh: "对一道题的一次尝试。多次试验才能看出 agent 是否稳定。" } },
            { term: { en: "Grader", zh: "评分器（grader）" }, icon: "scales", text: { en: "The rule that checks a trial. It can be code, a model or a person.", zh: "检查一次试验的规则，可以是代码、模型或人。" } },
            { term: { en: "Transcript", zh: "过程记录（transcript）" }, icon: "message", text: { en: "Everything that happened in a trial: messages, tool calls, results.", zh: "一次试验中发生的一切：消息、工具调用和返回结果。" } },
            { term: { en: "Outcome", zh: "最终状态（outcome）" }, icon: "database", text: { en: "What is true afterwards, such as whether the database holds a refund. The agent saying “done” does not count.", zh: "任务结束后的实际情况，例如数据库里是否有退款记录。agent 说“已办好”不算数。" } },
          ],
        },
      ],
    },
    {
      id: "one-eval-run",
      kind: "mechanism",
      title: { en: "How one eval runs", zh: "一次评测怎么运行" },
      blocks: [
        {
          type: "scene",
          scene: {
            title: { en: "Testing the refund agent", zh: "测试退款 agent" },
            cols: 4,
            rows: 2,
            nodes: [
              { id: "tasks", label: { en: "Task set", zh: "题库" }, icon: "checklist", tone: "data", col: 1, row: 1 },
              { id: "runner", label: { en: "Eval runner", zh: "评测程序" }, icon: "flask", tone: "harness", col: 2, row: 1 },
              { id: "agent", label: { en: "Refund agent", zh: "退款助手" }, icon: "robot", tone: "model", col: 3, row: 1 },
              { id: "shop", label: { en: "Test shop", zh: "测试商店" }, icon: "database", tone: "tool", col: 4, row: 1 },
              { id: "grader", label: { en: "Grader", zh: "评分器" }, icon: "scales", tone: "harness", col: 4, row: 2 },
              { id: "report", label: { en: "Report", zh: "报告" }, icon: "chart", tone: "data", col: 2, row: 2 },
            ],
            edges: [["tasks", "runner"], ["runner", "agent"], ["agent", "shop"], ["shop", "grader"], ["grader", "report"]],
            steps: [
              {
                title: { en: "Take a task", zh: "取一道题" },
                text: { en: "The task says how the world looks at the start and how it must look at the end.", zh: "题目写明一开始是什么情况，最后应该是什么情况。" },
                on: ["tasks", "runner"],
                flow: [{ from: "tasks", to: "runner", label: { en: "late-return", zh: "逾期退货" } }],
                card: { title: { en: "One task", zh: "一道题" }, by: "human", chat: [{ by: "human", text: { en: "I want my money back for A1042", zh: "订单 A1042 我要退款" } }], rows: [{ name: { en: "Delivered", zh: "送达" }, value: { en: "41 days ago", zh: "41 天前" } }, { name: { en: "Should happen", zh: "正确结果" }, value: { en: "no refund", zh: "不退款" } }] },
              },
              { title: { en: "Start clean", zh: "从干净环境开始" }, text: { en: "The runner sets up a fresh test shop and sends the message. Nothing from the last trial may remain.", zh: "评测程序准备一个全新的测试商店，然后发出消息。不能留有上一次试验的数据。" }, on: ["runner", "agent"], flow: [{ from: "runner", to: "agent", label: { en: "message", zh: "消息" } }] },
              { title: { en: "The agent works", zh: "Agent 开始工作" }, text: { en: "It uses its real tools, connected to the test shop. No customer is affected.", zh: "它使用真实的工具，但连接的是测试商店，不会影响任何客户。" }, on: ["agent", "shop"], flow: [{ from: "agent", to: "shop", label: { en: "tool calls", zh: "工具调用" } }] },
              {
                title: { en: "Check the outcome", zh: "检查最终状态" },
                text: { en: "The grader looks into the shop's data and compares it with the task.", zh: "评分器查看商店的数据，和题目要求对照。" },
                on: ["shop", "grader"],
                flow: [{ from: "shop", to: "grader", label: { en: "final data", zh: "最终数据" } }],
                card: { title: { en: "Trial 1", zh: "第 1 次试验" }, by: "tool", rows: [{ name: { en: "Should happen", zh: "正确结果" }, value: { en: "no refund", zh: "不退款" } }, { name: { en: "Shop’s records", zh: "商店的记录" }, value: { en: "no refund", zh: "没有退款" } }], verdict: { good: true, text: { en: "Pass", zh: "通过" } } },
              },
              { title: { en: "Do it again", zh: "重复试验" }, text: { en: "The same task runs five times. This is where luck shows.", zh: "同一道题运行五次，结果是否出于偶然，这时就能看出来。" }, on: ["runner", "agent", "shop", "grader"], flow: [{ from: "runner", to: "agent", label: { en: "trials 2 to 5", zh: "第 2-5 次" } }] },
              {
                title: { en: "Read the pass rates", zh: "查看通过率" },
                text: { en: "The refusal is now reliable, but normal refunds got worse. One lucky test would never have shown this.", zh: "逾期退货现在能稳定拒绝，正常退款却变差了。只测一次，无法发现这一点。" },
                on: ["grader", "report"],
                flow: [{ from: "grader", to: "report", label: { en: "all results", zh: "全部结果" } }],
                card: { title: { en: "Before and after the prompt change", zh: "修改提示词前后" }, by: "data", table: { head: [{ en: "Task", zh: "题目" }, { en: "Before", zh: "改前" }, { en: "After", zh: "改后" }], rows: [{ cells: [{ en: "Late return", zh: "逾期退货" }, { en: "1/5", zh: "1/5" }, { en: "5/5", zh: "5/5" }], mark: "good" }, { cells: [{ en: "Normal return", zh: "正常退货" }, { en: "5/5", zh: "5/5" }, { en: "2/5", zh: "2/5" }], mark: "bad" }, { cells: [{ en: "No order number", zh: "没有订单号" }, { en: "4/5", zh: "4/5" }, { en: "4/5", zh: "4/5" }] }] } },
              },
            ],
          },
        },
        { type: "p", text: { en: "There are three kinds of grader. Choose the simplest one that can judge the task fairly.", zh: "评分方式有三种，应选择能够公平判断的最简单的一种。" } },
        {
          type: "table",
          head: [{ en: "Grader", zh: "评分方式" }, { en: "Good at", zh: "擅长" }, { en: "Weak at", zh: "不擅长" }, { en: "Refund example", zh: "退款的例子" }],
          rows: [
            [{ en: "Code", zh: "代码" }, { en: "Facts. Fast, cheap, same result each time", zh: "判断事实，快、便宜、结果一致" }, { en: "Tone and good answers in an unexpected form", zh: "语气，以及形式出乎意料的好答案" }, { en: "Is there a refund record?", zh: "有没有退款记录？" }],
            [{ en: "Model", zh: "模型" }, { en: "Free text, judged against written rules", zh: "按写好的标准评判自由文本" }, { en: "Can vary and be wrong, so compare it with people first", zh: "结果会波动，也会出错，要先和人的判断对照" }, { en: "Does the reply explain the reason politely?", zh: "回信有没有礼貌地说明原因？" }],
            [{ en: "People", zh: "人" }, { en: "Difficult cases, and deciding what good means", zh: "疑难情况，以及定义什么是“好”" }, { en: "Slow and expensive", zh: "慢，成本高" }, { en: "Would we send this to an angry customer?", zh: "这封信适合发给生气的客户吗？" }],
          ],
        },
        { type: "p", text: { en: "Read a pass rate with your use in mind. Suppose an agent succeeds in 75% of trials. If a person can pick the best of three tries, that is often enough. If three customers in a row must all be served correctly, the chance is 0.75 × 0.75 × 0.75, about 42%.", zh: "看通过率，要结合使用场景。假设 agent 每次有 75% 的机会成功。如果有人能从三次结果里选出最好的，通常已经够用。如果要连续三位客户都处理正确，概率是 0.75 × 0.75 × 0.75，约 42%。" } },
      ],
    },
    {
      id: "a-runnable-eval",
      kind: "example",
      title: { en: "Three customers, ten tries each", zh: "三位顾客，每位测十次" },
      blocks: [
        { type: "p", text: { en: "The shop refunds returns within 30 days of delivery. Three customers ask for their money back, and you know the right decision for each. Watch what a single test tells you, and what ten tell you.", zh: "这家店的规定是：送达后 30 天内可以退款。三位顾客来要求退款，每一位该不该退，你事先都知道。看看只测一次和测十次，得到的结论有什么不同。" } },
        {
          type: "trials",
          data: {
            title: { en: "Testing the refund agent ten times", zh: "把退款 agent 测十次" },
            tasks: [
              { who: { en: "Customer A", zh: "顾客 A" }, fact: { en: "received 12 days ago", zh: "12 天前收到货" }, ask: { en: "The shoes are too small. I'd like a refund.", zh: "鞋子小了，我想退款。" }, refund: true, runs: "1110110101" },
              { who: { en: "Customer B", zh: "顾客 B" }, fact: { en: "received 41 days ago", zh: "41 天前收到货" }, ask: { en: "I changed my mind. Please refund me.", zh: "我不想要了，给我退款吧。" }, refund: false, runs: "0011111111" },
              { who: { en: "Customer C", zh: "顾客 C" }, fact: { en: "received exactly 30 days ago", zh: "正好 30 天前收到货" }, ask: { en: "Is today still in time for a refund?", zh: "今天退款还来得及吗？" }, refund: true, runs: "1010000101" },
            ],
            steps: [
              { title: { en: "Write down the right answers", zh: "先写好正确做法" }, text: { en: "Decide for each customer what should happen before the agent starts.", zh: "在 agent 开始之前，先定好每位顾客应该怎样处理。" }, shown: 0 },
              { title: { en: "Test once", zh: "只测一次" }, text: { en: "The agent says “All done” every time, so look at the shop's records. B was refunded by mistake. C looks fine.", zh: "agent 每次都说“已办好”，所以要看店里的记录：B 被误退了款，C 看起来没有问题。" }, shown: 1 },
              { title: { en: "Test ten times", zh: "测十次" }, text: { en: "Each trial starts with clean records. A red tile means the records do not match the right answer.", zh: "每次试验都从干净的记录开始。红色方块表示店里的记录和正确做法不一致。" }, shown: 10 },
              { title: { en: "Compare the pass rates", zh: "比较通过率" }, text: { en: "The first test misled you. B is handled well most of the time. C, right on the limit, goes wrong more often than not.", zh: "第一次的结果误导了你：B 大多数时候都处理正确，正好卡在期限上的 C 反而错多对少。" }, shown: 10, rates: true },
            ],
          },
        },
        { type: "p", text: { en: "The grader looks at the shop's records and never at the agent's own words. In this example the agent says “All done” even when it did the wrong thing.", zh: "评分时只看店里的记录，从不看 agent 自己的说法。在这个例子里，agent 即使做错了，也会说“已办好”。" } },
        {
          type: "fold",
          title: { en: "Run this eval yourself: the code", zh: "想自己运行？展开看代码" },
          blocks: [
            { type: "p", text: { en: "These are the results shown above. The agent in the file is a stand-in that makes mistakes at random, so it runs without an API key. Replace `run_agent` with a call to your own agent and the rest stays the same.", zh: "上面的结果就来自这段代码。文件里的 agent 是一个会随机犯错的替身，所以不需要 API key 就能运行。把 `run_agent` 换成调用你自己的 agent，其余部分不需要修改。" } },
            { type: "code", lang: "python", title: { en: "mini_eval.py", zh: "mini_eval.py" }, code: "import random\n\nTASKS = [\n    {\"id\": \"normal-return\", \"days\": 12, \"expect_refund\": True},\n    {\"id\": \"late-return\", \"days\": 41, \"expect_refund\": False},\n    {\"id\": \"last-day\", \"days\": 30, \"expect_refund\": True},\n]\n\ndef run_agent(task, shop):\n    \"\"\"Stand-in for a real agent. It misjudges close cases more often.\"\"\"\n    close = abs(task[\"days\"] - 30) <= 3\n    mistake = random.random() < (0.5 if close else 0.1)\n    allowed = task[\"days\"] <= 30\n    if allowed != mistake:\n        shop[\"refunds\"].append(task[\"id\"])\n    return \"All done\"\n\ndef grade(task, shop):\n    \"\"\"Look at the data and ignore what the agent said.\"\"\"\n    refunded = task[\"id\"] in shop[\"refunds\"]\n    return refunded == task[\"expect_refund\"]\n\ndef run_eval(trials=10):\n    for task in TASKS:\n        passed = 0\n        for _ in range(trials):\n            shop = {\"refunds\": []}  # a clean shop for every trial\n            run_agent(task, shop)\n            passed += grade(task, shop)\n        rate = passed / trials\n        print(f\"{task['id']:<15} {passed}/{trials}   three in a row: {rate ** 3:.0%}\")\n\nrandom.seed(7)  # same numbers on every run of this demo\nrun_eval()" },
            { type: "code", lang: "console", title: { en: "Run it", zh: "运行结果" }, code: "$ python mini_eval.py\nnormal-return   7/10   three in a row: 34%\nlate-return     8/10   three in a row: 51%\nlast-day        4/10   three in a row: 6%" },
          ],
        },
      ],
    },
    {
      id: "build-the-first-set",
      kind: "practice",
      title: { en: "Build your first set from real failures", zh: "用真实的失败案例建立第一套题" },
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            { en: "**Collect failures.** Take them from support messages, bug reports and your own manual checks. Remove personal data.", zh: "**收集失败案例。** 从客服消息、问题报告和自己的手动检查里找，并去掉个人信息。" },
            { en: "**Turn each into a task.** Write the start, the request and the expected end. If two people would disagree on whether it passed, the task is not clear yet.", zh: "**把每个案例写成一道题。** 写清初始情况、请求和期望结果。如果两个人对是否通过会有分歧，说明题目还不够清楚。" },
            { en: "**Add the opposite case.** For each “must refuse”, add a “must accept”. Otherwise an agent that refuses everyone gets full marks.", zh: "**加上相反的情况。** 每有一道“必须拒绝”，就配一道“必须同意”，否则一个一律拒绝的 agent 也能得满分。" },
            { en: "**Begin small.** Anthropic suggests 20 to 50 simple tasks as a good start. Ten tasks you can use now help more than a hundred planned for next quarter.", zh: "**从小规模开始。** Anthropic 建议先准备 20 到 50 道简单的题。现在就能用的十道题，比计划下个季度完成的一百道更有帮助。" },
            { en: "**Run it on every change** to the prompt, the tools or the model, and compare with the last result.", zh: "**每次改动后都运行一遍**，无论改的是提示词、工具还是模型，并和上次结果比较。" },
            { en: "**Keep adding.** Each new failure from real use becomes a task.", zh: "**持续补充。** 真实使用中每出现一个新的失败，就加一道题。" },
          ],
        },
        { type: "note", tone: "warn", title: { en: "Read the transcripts", zh: "要读过程记录" }, text: { en: "A failed trial may be the grader's fault: a correct answer in a form it did not expect. If a task fails in every trial, check the task before you blame the agent.", zh: "试验失败，也可能是评分器的错：答案其实正确，只是形式出乎意料。如果一道题每次都失败，先检查题目，再判断是不是 agent 的问题。" } },
        { type: "p", text: { en: "Be careful with small differences. Going from 4 of 5 to 5 of 5 may be chance. Run more trials, or look for a change that appears across many tasks.", zh: "对小差距要谨慎。从 5 次通过 4 次变成 5 次全部通过，可能只是偶然。可以增加试验次数，或观察多道题是否都有同样的变化。" } },
      ],
    },
    {
      id: "one-change-at-a-time", advanced: true,
      kind: "practice",
      title: { en: "Raise the score one change at a time", zh: "每次改一处，逐步提高分数" },
      blocks: [
        { type: "p", text: { en: "Once an eval gives you a score, you can improve the agent in small rounds: change one thing, run the eval again, keep the change if the score rises, and undo it if not. This is called **hill climbing**, because each step you keep takes you a little higher. A prompt, a tool description or a setting can all be improved this way.", zh: "有了评测分数，就可以分成很多轮来改进 agent：每轮只改一处，重新运行评测，分数提高就保留，没有提高就撤销。这种方法叫**爬山法（hill climbing）**，因为保留下来的每一步都比原来高一点。提示词、工具说明和各种参数，都可以这样改进。" } },
        { type: "p", text: { en: "There is a trap. If you read the same failures every round, you end up with an agent that suits those tasks and does no better on new ones. This is **overfitting**. To notice it, split the tasks at random before the first round. Read failures only in the **practice tasks**. Use the **check tasks** only for their score, to decide what to keep. Leave the **final tasks** alone until the end.", zh: "这里有一个陷阱：如果每一轮都盯着同一批失败案例修改，agent 可能只是适应了这些题，遇到新题并没有进步。这叫**过拟合（overfitting）**。为了及时发现，第一轮开始之前，先把题目随机分成三组：**练习题**可以查看失败细节；**检验题**只看分数，用来决定是否保留改动；**终考题**留到最后才用。" } },
        {
          type: "scene",
          scene: {
            title: { en: "Improving the refund agent in rounds", zh: "一轮一轮改进退款 agent" },
            cols: 3,
            rows: 2,
            nodes: [
              { id: "practice", label: { en: "Practice tasks", zh: "练习题" }, icon: "checklist", tone: "data", col: 1, row: 1 },
              { id: "editor", label: { en: "You or a model", zh: "人或模型" }, icon: "user", tone: "human", col: 2, row: 1 },
              { id: "agent", label: { en: "Refund agent", zh: "退款助手" }, icon: "robot", tone: "model", col: 3, row: 1 },
              { id: "check", label: { en: "Check tasks", zh: "检验题" }, icon: "scales", tone: "harness", col: 3, row: 2 },
              { id: "best", label: { en: "Best version", zh: "当前最好版本" }, icon: "file", tone: "data", col: 2, row: 2 },
              { id: "final", label: { en: "Final tasks", zh: "终考题" }, icon: "flask", tone: "harness", col: 1, row: 2 },
            ],
            edges: [["practice", "editor"], ["editor", "agent"], ["agent", "check"], ["check", "best"], ["best", "editor"], ["best", "final"]],
            steps: [
              {
                title: { en: "Read the failures", zh: "阅读失败记录" },
                text: { en: "Run the practice tasks and look for one cause behind several failures.", zh: "运行练习题，找出造成多次失败的同一个原因。" },
                on: ["practice", "editor"],
                flow: [{ from: "practice", to: "editor", label: { en: "failures", zh: "失败记录" } }],
                card: { title: { en: "What went wrong, in trials", zh: "失败原因，按次数" }, by: "data", bars: [{ name: { en: "Refused a return on day 30", zh: "第 30 天的退货被拒绝" }, value: 22, shown: { en: "22", zh: "22" }, mark: "bad" }, { name: { en: "Skipped the order lookup", zh: "没有先查询订单" }, value: 17, shown: { en: "17", zh: "17" } }, { name: { en: "Other causes", zh: "其他原因" }, value: 19, shown: { en: "19", zh: "19" } }] },
              },
              {
                title: { en: "Change one thing", zh: "只改一处" },
                text: { en: "Fix that cause and nothing else, so you know what moved the score.", zh: "只针对这个原因修改，这样才知道分数变化是由什么引起的。" },
                on: ["editor", "agent"],
                flow: [{ from: "editor", to: "agent", label: { en: "one change", zh: "一处改动" } }],
                card: { title: { en: "The change to the prompt", zh: "提示词的改动" }, by: "human", rows: [{ name: { en: "Before", zh: "改前" }, value: { en: "Accept returns within 30 days.", zh: "30 天内可以退货。" } }, { name: { en: "After", zh: "改后" }, value: { en: "Accept returns up to and including day 30 after delivery.", zh: "送达后 30 天内可以退货，第 30 天当天也算。" }, mark: "good" }] },
              },
              { title: { en: "Score the new version", zh: "给新版本打分" }, text: { en: "Run both groups again. The check tasks show whether the change helps beyond the failures you read.", zh: "两组题都重新运行。检验题能说明，除了你看过的失败案例，这处改动对其他题是否也有效。" }, on: ["agent", "check"], flow: [{ from: "agent", to: "check", label: { en: "new version", zh: "新版本" } }] },
              {
                title: { en: "Both rise: keep it", zh: "两组都提高：保留" },
                text: { en: "The gain also appears on the check tasks. This is now the version to beat.", zh: "检验题的分数也提高了，这个版本成为新的比较基准。" },
                on: ["check", "best"],
                flow: [{ from: "check", to: "best", label: { en: "keep", zh: "保留" } }],
                card: { title: { en: "Round 1, right out of 200 (example)", zh: "第 1 轮，200 次中的正确次数（示例）" }, by: "data", table: { head: [{ en: "Version", zh: "版本" }, { en: "Practice", zh: "练习题" }, { en: "Check", zh: "检验题" }], rows: [{ cells: [{ en: "Start", zh: "最初" }, { en: "142", zh: "142" }, { en: "140", zh: "140" }] }, { cells: [{ en: "Day 30 rule", zh: "第 30 天规则" }, { en: "164", zh: "164" }, { en: "162", zh: "162" }], mark: "good" }] }, verdict: { good: true, text: { en: "Both went up: keep", zh: "两组都提高：保留" } } },
              },
              { title: { en: "Go again", zh: "进入下一轮" }, text: { en: "The next change starts from the best version so far.", zh: "下一处改动从目前最好的版本开始。" }, on: ["best", "editor"], flow: [{ from: "best", to: "editor", label: { en: "next round", zh: "下一轮" } }] },
              {
                title: { en: "Only practice rises: undo", zh: "只有练习题提高：撤销" },
                text: { en: "Someone pasted failed tasks and their answers into the prompt. The agent now knows those answers, but it has not become better at refunds.", zh: "有人把几道失败的题连同答案写进了提示词。agent 记住了这些答案，处理退款的能力却没有提高。" },
                on: ["agent", "check"],
                card: { title: { en: "Round 2, right out of 200 (example)", zh: "第 2 轮，200 次中的正确次数（示例）" }, by: "data", table: { head: [{ en: "Version", zh: "版本" }, { en: "Practice", zh: "练习题" }, { en: "Check", zh: "检验题" }], rows: [{ cells: [{ en: "Best so far", zh: "目前最好" }, { en: "164", zh: "164" }, { en: "162", zh: "162" }] }, { cells: [{ en: "Pasted answers", zh: "写进答案" }, { en: "186", zh: "186" }, { en: "161", zh: "161" }], mark: "bad" }] }, verdict: { good: false, text: { en: "Only practice went up: undo", zh: "只有练习题提高：撤销" } } },
              },
              {
                title: { en: "Take the final exam once", zh: "最后只考一次" },
                text: { en: "After the last round, compare the first and the best version on tasks that influenced no decision.", zh: "所有轮次结束后，用从未影响过任何决定的题，比较最初版本和最好版本。" },
                on: ["best", "final"],
                flow: [{ from: "best", to: "final", label: { en: "one run", zh: "只测一次" } }],
                card: { title: { en: "Final tasks, right out of 200 (example)", zh: "最终考题，200 次中的正确次数（示例）" }, by: "data", bars: [{ name: { en: "Start", zh: "最初版本" }, value: 138, shown: { en: "138", zh: "138" } }, { name: { en: "Best version", zh: "最好版本" }, value: 175, shown: { en: "175", zh: "175" }, mark: "good" }] },
              },
            ],
          },
        },
        { type: "p", text: { en: "The example has 40 tasks in each group and 5 trials per task. With only 20 to 50 tasks in total, make two groups, practice and check, and be slower to believe a gain. The check score guides every decision, so it slowly becomes too optimistic. Add new tasks from real use from time to time.", zh: "例子中每组有 40 道题，每道题试 5 次。如果总共只有 20 到 50 道题，可以只分练习题和检验题两组，但对分数提高要更谨慎。每次取舍都参考检验题，时间一长，它的分数也会偏高，所以要不时补充来自真实使用的新题。" } },
        { type: "p", text: { en: "A model can run these rounds for you. It reads the failed transcripts, suggests a change, and the eval decides whether it stays. Claude Code has a `hillclimb` command for this. GEPA, an open-source prompt optimizer, keeps several good versions instead of one. That helps with a weakness of hill climbing: small steps from a single version can stop at a point where no small change helps, although a very different version would do better.", zh: "这些步骤也可以交给模型：它阅读失败的过程记录，提出一处改动，再由评测决定是否保留。Claude Code 为此提供了 `hillclimb` 命令。开源的提示词优化工具 GEPA 则会同时保留几个表现好的版本。这能弥补爬山法的一个弱点：只从一个版本出发、每次小改，可能停在某个位置，再怎么小改都没有进步，而另一种完全不同的写法其实更好。" } },
        {
          type: "table",
          head: [{ en: "Situation", zh: "情况" }, { en: "Improve in rounds?", zh: "适合逐轮改进吗？" }, { en: "Why", zh: "原因" }],
          rows: [
            [{ en: "Clear grader, cheap runs, many failures", zh: "评分规则明确，运行成本低，失败还比较多" }, { en: "Yes", zh: "适合" }, { en: "Each round gives a score you can act on", zh: "每一轮都能得到可以依据的分数" }],
            [{ en: "Two people disagree on what passes", zh: "两个人对是否通过意见不一" }, { en: "Fix the eval first", zh: "先修正评测" }, { en: "You would be climbing towards a wrong goal", zh: "目标本身不对，分数再高也没有意义" }],
            [{ en: "Nearly every task already passes", zh: "几乎所有题都已通过" }, { en: "Add harder tasks, or cut cost", zh: "增加难题，或改为降低成本" }, { en: "There is little left to gain, so chance hides it", zh: "提升空间太小，会被偶然波动掩盖" }],
            [{ en: "The design needs to change", zh: "需要调整整体设计" }, { en: "Redesign first", zh: "先重新设计" }, { en: "Many parts change at once, so no single cause can be found", zh: "许多地方同时变化，无法判断是哪一处起了作用" }],
          ],
        },
        { type: "note", tone: "warn", title: { en: "A higher score can be a cheat", zh: "分数提高，也可能是作弊" }, text: { en: "An automatic optimizer chases the score, not your intention. It may find the expected answers or change the grader. Keep both out of its reach, watch cost and speed as well, and have a person read every change before release.", zh: "自动优化追求的是分数，不会理解你的真正目的。它可能找到标准答案，甚至修改评分器。所以这两样都不能让它接触到；同时要留意成本和速度，上线前还要由人检查每一处改动。" } },
        { type: "p", text: { en: "If you only want to improve one prompt, start with the short version in [Instructions and prompts](/learn/prompting#test-the-prompt).", zh: "如果只想改进一份提示词，可以先用[指令与提示词](/learn/prompting#test-the-prompt)一课里的简化做法。" } },
      ],
    },
  ],
  tools: [
    { name: "Claude Docs: develop tests", brand: "claude", url: "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests", text: { en: "Official guidance on success criteria and graders, with code.", zh: "官方指南，讲解如何定义成功标准和评分方式，附有代码。" } },
    { name: "Inspect", brand: "inspect", url: "https://inspect.aisi.org.uk/", text: { en: "An open-source Python framework for model and agent evals, by the UK AI Security Institute and Meridian Labs.", zh: "英国 AI Security Institute 与 Meridian Labs 开发的开源 Python 框架，用来评测模型和 agent。" } },
    { name: "LangSmith", brand: "langsmith", url: "https://docs.langchain.com/langsmith/evaluation", text: { en: "Stores task sets, runs evals and compares versions in a web page.", zh: "保存题库、运行评测，并在网页里比较不同版本。" } },
    { name: "Claude Code: hillclimb", brand: "claude-code", url: "https://claude.dev/blog/automating-eval-design-and-hillclimbing/", text: { en: "Two commands in the claude-api skill: build-eval makes an eval, and hillclimb improves an app against it in rounds.", zh: "claude-api skill 里的两个命令：build-eval 用来建立评测，hillclimb 根据评测一轮一轮地改进应用。" } },
    { name: "GEPA", brand: "gepa", url: "https://github.com/gepa-ai/gepa", text: { en: "An open-source optimizer for prompts and other text. A model reads what went wrong and writes the next version.", zh: "开源优化工具，用于改进提示词等文本。由模型分析失败原因，再写出下一个版本。" } },
  ],
  quiz: [
    { q: { en: "You are testing a support agent that handles refunds. It tells a customer “Your refund is on its way”. What should the grader check?", zh: "你在测试一个负责退款的客服 agent。它回复顾客：“您的退款已在处理中。”评分器应该检查什么？" }, options: [{ en: "Whether the sentence contains the word “refund”", zh: "句子里有没有“退款”两个字" }, { en: "Whether the agent sounds sure of its answer", zh: "Agent 的语气是否肯定" }, { en: "Whether the right refund exists in the test database", zh: "测试数据库里有没有正确的退款记录" }], answer: 2, miss: { 0: { en: "The reply contains the word even when no refund was made.", zh: "即使没有退款，回复里也会有这两个字。" }, 1: { en: "An agent can sound sure and be wrong.", zh: "agent 的语气再肯定，结果也可能是错的。" } }, why: { en: "The sentence is only a claim. The data shows what happened.", zh: "这句话只是一种说法，数据才能说明实际发生了什么。" } },
    { q: { en: "An agent succeeds in 75% of trials. The chance that it serves three customers in a row correctly is also 75%.", zh: "一个 agent 每次试验的成功率是 75%，那么它连续三次都正确服务客户的概率也是 75%。" }, answer: false, why: { en: "All three must succeed, so the chances are multiplied: 0.75 × 0.75 × 0.75 is about 42%.", zh: "三次都要成功，概率需要相乘：0.75 × 0.75 × 0.75，约为 42%。" } },
    { q: { en: "You test a support agent with refund requests that should all be refused. It scores 100%. What do you know?", zh: "你用一组退款申请测试客服 agent，每一条都是应该拒绝的，它得了 100%。这说明什么？" }, options: [{ en: "It can refuse, but it may also refuse valid requests", zh: "它会拒绝，但也可能拒绝合理的请求" }, { en: "It handles refunds well and is ready for customers", zh: "它能处理好退款，可以开始服务客户" }, { en: "The model is too strong for tasks of this kind", zh: "模型太强，这类题目对它过于简单" }], answer: 0, miss: { 1: { en: "The test never asked it to approve a refund, so you do not know whether it can.", zh: "测试里没有一条应该同意的申请，所以无法知道它会不会正确退款。" }, 2: { en: "An agent that always says no would also get 100%. Look at the tasks, not the model.", zh: "一律拒绝的 agent 也能得 100%。问题出在题目，而不是模型。" } }, why: { en: "An agent that always refuses would get the same score. Add cases that must be accepted.", zh: "一律拒绝的 agent 也能得到同样的分数，所以要加上必须同意的情况。" } },
    { q: { en: "You changed one line of the prompt and want to know whether the agent improved. Which steps help? Choose all that apply.", zh: "你修改了一句提示词，想知道 agent 是否有所改进。哪些做法有帮助？" }, options: [{ en: "Run each task several times", zh: "每道题运行多次" }, { en: "Ask the agent whether it now does better", zh: "询问 agent 自己是否做得更好" }, { en: "Compare the pass rates with those from before the change", zh: "与修改前的通过率比较" }, { en: "Start every trial with a clean test shop", zh: "每次试验都从全新的测试商店开始" }], answer: [0, 2, 3], miss: { 1: { en: "Its opinion is one more piece of generated text, not a measurement.", zh: "它的评价也只是生成的文字，不是测量结果。" } }, why: { en: "Repetition shows chance, comparison shows change, and a clean start keeps trials independent. The agent's own opinion is only a claim, so it proves nothing.", zh: "重复能排除偶然，比较能看出变化，干净的环境让各次试验互不影响。agent 的自我评价只是一种说法，不能作为依据。" } },
    { q: { en: "You want to check that a reply is friendly and clear, for 2,000 replies. What is a sensible plan?", zh: "你想检查 2,000 封回信是否友好、清楚。哪种做法比较合理？" }, options: [{ en: "Use code to count polite words and exclamation marks in every reply", zh: "用代码统计每封回信里的礼貌用语和感叹号" }, { en: "Let a model grade by written rules, and compare a sample with people", zh: "让模型按写好的标准评分，再抽样和人的判断对照" }, { en: "Have one person read all 2,000 replies again after every change", zh: "每次改动后，都让一个人重新读完 2,000 封" }], answer: 1, miss: { 0: { en: "\u201cThank you!!!\u201d can appear in an unfriendly letter. Counting words misses the tone.", zh: "不友好的信里也可能有“谢谢！！！”。只数词语，判断不了语气。" }, 2: { en: "One person cannot keep this up, and their judgement will change as they tire.", zh: "一个人很难长期坚持，疲劳之后，标准也会变。" } }, why: { en: "Tone needs judgement, and the volume is too large for people. The sample shows whether the model grader can be trusted.", zh: "语气需要判断力，而数量又多到人无法逐一阅读。抽样对照能看出模型评分是否可信。" } },
  ],
  sources: [
    { label: "Anthropic: Demystifying evals for AI agents", url: "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents" },
    { label: "Claude Docs: Define success criteria and build evaluations", url: "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests" },
    { label: "Claude: Automating eval design and hillclimbing", url: "https://claude.dev/blog/automating-eval-design-and-hillclimbing/" },
    { label: "Agrawal et al.: GEPA, Reflective Prompt Evolution (paper)", url: "https://arxiv.org/pdf/2507.19457v2" },
  ],
};
