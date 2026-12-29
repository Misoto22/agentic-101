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
                panel: { title: { en: "One task", zh: "一道题" }, code: { en: '{\n  "id": "late-return",\n  "start": { "order": "A1042", "delivered_days_ago": 41 },\n  "message": "I want my money back for A1042",\n  "expect": { "refund_created": false }\n}', zh: '{\n  "id": "late-return",\n  "start": { "order": "A1042", "delivered_days_ago": 41 },\n  "message": "订单 A1042 我要退款",\n  "expect": { "refund_created": false }\n}' } },
              },
              { title: { en: "Start clean", zh: "从干净环境开始" }, text: { en: "The runner sets up a fresh test shop and sends the message. Nothing from the last trial may remain.", zh: "评测程序准备一个全新的测试商店，然后发出消息。不能留有上一次试验的数据。" }, on: ["runner", "agent"], flow: [{ from: "runner", to: "agent", label: { en: "message", zh: "消息" } }] },
              { title: { en: "The agent works", zh: "Agent 开始工作" }, text: { en: "It uses its real tools, connected to the test shop. No customer is affected.", zh: "它使用真实的工具，但连接的是测试商店，不会影响任何客户。" }, on: ["agent", "shop"], flow: [{ from: "agent", to: "shop", label: { en: "tool calls", zh: "工具调用" } }] },
              {
                title: { en: "Check the outcome", zh: "检查最终状态" },
                text: { en: "The grader looks into the shop's data and compares it with the task.", zh: "评分器查看商店的数据，和题目要求对照。" },
                on: ["shop", "grader"],
                flow: [{ from: "shop", to: "grader", label: { en: "final data", zh: "最终数据" } }],
                panel: { title: { en: "Grader output for trial 1", zh: "第 1 次试验的评分" }, code: "task            late-return\nexpected        refund_created = false\nfound           refund_created = false\nresult          PASS" },
              },
              { title: { en: "Do it again", zh: "重复试验" }, text: { en: "The same task runs five times. This is where luck shows.", zh: "同一道题运行五次，结果是否出于偶然，这时就能看出来。" }, on: ["runner", "agent", "shop", "grader"], flow: [{ from: "runner", to: "agent", label: { en: "trials 2 to 5", zh: "第 2-5 次" } }] },
              {
                title: { en: "Read the pass rates", zh: "查看通过率" },
                text: { en: "The refusal is now reliable, but normal refunds got worse. One lucky test would never have shown this.", zh: "逾期退货现在能稳定拒绝，正常退款却变差了。只测一次，无法发现这一点。" },
                on: ["grader", "report"],
                flow: [{ from: "grader", to: "report", label: { en: "all results", zh: "全部结果" } }],
                panel: { title: { en: "Before and after the prompt change", zh: "修改提示词前后" }, code: "task             before   after\nlate-return       1/5      5/5\nnormal-return     5/5      2/5   <- worse\nno-order-number   4/5      4/5" },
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
      title: { en: "An eval in under 40 lines", zh: "不到 40 行代码的评测" },
      blocks: [
        { type: "p", text: { en: "The agent here is a stand-in that makes mistakes at random, so you can run the file without an API key. Replace `run_agent` with a call to your own agent and the rest stays the same.", zh: "这里的 agent 是一个会随机犯错的替身，所以不需要 API key 就能运行。把 `run_agent` 换成调用你自己的 agent，其余部分不需要修改。" } },
        { type: "code", lang: "python", title: { en: "mini_eval.py", zh: "mini_eval.py" }, code: "import random\n\nTASKS = [\n    {\"id\": \"normal-return\", \"days\": 12, \"expect_refund\": True},\n    {\"id\": \"late-return\", \"days\": 41, \"expect_refund\": False},\n    {\"id\": \"last-day\", \"days\": 30, \"expect_refund\": True},\n]\n\ndef run_agent(task, shop):\n    \"\"\"Stand-in for a real agent. It misjudges close cases more often.\"\"\"\n    close = abs(task[\"days\"] - 30) <= 3\n    mistake = random.random() < (0.5 if close else 0.1)\n    allowed = task[\"days\"] <= 30\n    if allowed != mistake:\n        shop[\"refunds\"].append(task[\"id\"])\n    return \"All done\"\n\ndef grade(task, shop):\n    \"\"\"Look at the data and ignore what the agent said.\"\"\"\n    refunded = task[\"id\"] in shop[\"refunds\"]\n    return refunded == task[\"expect_refund\"]\n\ndef run_eval(trials=10):\n    for task in TASKS:\n        passed = 0\n        for _ in range(trials):\n            shop = {\"refunds\": []}  # a clean shop for every trial\n            run_agent(task, shop)\n            passed += grade(task, shop)\n        rate = passed / trials\n        print(f\"{task['id']:<15} {passed}/{trials}   three in a row: {rate ** 3:.0%}\")\n\nrandom.seed(7)  # same numbers on every run of this demo\nrun_eval()" },
        { type: "code", lang: "bash", title: { en: "Run it", zh: "运行结果" }, code: "$ python mini_eval.py\nnormal-return   7/10   three in a row: 34%\nlate-return     8/10   three in a row: 51%\nlast-day        4/10   three in a row: 6%" },
        { type: "p", text: { en: "Notice what `grade` reads. It checks the `shop` data and never the agent's own words. In this example the stand-in always says “All done”, even when it did the wrong thing.", zh: "注意 `grade` 读的是什么：它检查 `shop` 里的数据，从不看 agent 自己的说法。在这个例子里，替身即使做错了，也总说“All done”。" } },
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
  ],
  tools: [
    { name: "Claude Docs: develop tests", brand: "claude", url: "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests", text: { en: "Official guidance on success criteria and graders, with code.", zh: "官方指南，讲解如何定义成功标准和评分方式，附有代码。" } },
    { name: "Inspect", url: "https://inspect.aisi.org.uk/", text: { en: "An open-source Python framework for model and agent evals, by the UK AI Security Institute and Meridian Labs.", zh: "英国 AI Security Institute 与 Meridian Labs 开发的开源 Python 框架，用来评测模型和 agent。" } },
    { name: "LangSmith", brand: "langsmith", url: "https://docs.langchain.com/langsmith/evaluation", text: { en: "Stores task sets, runs evals and compares versions in a web page.", zh: "保存题库、运行评测，并在网页里比较不同版本。" } },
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
  ],
};
