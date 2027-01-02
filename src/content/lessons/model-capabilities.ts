import type { LessonBody } from "../types";

export const modelCapabilities: LessonBody | null = {
  essence: {
    en: "A model has several separate abilities. Compare models on the ones your task needs, using your own task as the final test.",
    zh: "模型有好几种互相独立的能力。先看任务需要哪几种，再用自己的任务做最后的检验。",
  },
  sections: [
    {
      id: "many-abilities",
      kind: "idea",
      title: { en: "“Which model is best?” is an incomplete question", zh: "“哪个模型最好？”要看用来做什么" },
      blocks: [
        { type: "p", text: { en: "The answer depends on the task. Imagine an agent that handles refund requests for a shop. It reads a long email thread, opens a PDF invoice, looks up the order, applies the refund policy and calls the payment tool. Each step leans on a different ability, and a model can be strong in one and average in another.", zh: "任务不同，答案就不同。设想一个替网店处理退款的 agent：它要读一长串邮件，打开 PDF 发票，查订单，套用退款规则，再调用付款工具。每一步依靠的能力都不同，而一个模型可能某项很强，另一项一般。" } },
        {
          type: "terms",
          items: [
            { term: { en: "Following instructions", zh: "遵循指令" }, icon: "checklist", text: { en: "Keeps every rule you gave, even late in a long task. Weak: it refunds an item the policy excludes.", zh: "遵守你给的每条规则，在长任务的后期也是如此。弱的表现：把规则里写明不退的商品也退了款。" } },
            { term: { en: "Using tools", zh: "使用工具" }, icon: "tool", text: { en: "Picks the right tool, fills in the right values, and reads the result properly. Weak: it calls the payment tool with the wrong order number.", zh: "选对工具，填对参数，看懂返回的结果。弱的表现：用错误的订单号调用付款工具。" } },
            { term: { en: "Reasoning", zh: "推理" }, icon: "brain", text: { en: "Combines facts and rules over several steps. Weak: it misses that two discounts cannot be used together.", zh: "结合事实和规则，逐步得出结论。弱的表现：没发现两种折扣不能同时用。" } },
            { term: { en: "Long tasks", zh: "执行长任务" }, icon: "stairs", text: { en: "Keeps the goal in view over many steps and corrects its own mistakes. Weak: it stops halfway and reports success.", zh: "经过很多步之后仍记得目标，并能纠正自己的错误。弱的表现：中途停下，却报告已经完成。" } },
            { term: { en: "Long texts", zh: "阅读长文本" }, icon: "books", text: { en: "Finds and connects facts spread across a lot of text. Weak: it overlooks the one email where the customer changed the address.", zh: "从大量文字里找出分散的事实并联系起来。弱的表现：漏看了顾客改地址的那封邮件。" } },
            { term: { en: "Images and documents", zh: "读取图片和文档" }, icon: "file", text: { en: "Reads tables, scans and screenshots. Weak: it takes a number from the wrong row of the invoice.", zh: "能读表格、扫描件和截图。弱的表现：读取了发票上另一行的数字。" } },
            { term: { en: "Speed and price", zh: "速度和价格" }, icon: "gauge", text: { en: "How long and how much for one finished task. Weak: a correct answer that arrives after the customer has left.", zh: "完成一个任务需要多少时间和费用。弱的表现：答案正确，但顾客已经离开。" } },
          ],
        },
      ],
    },
    {
      id: "how-a-score-is-made",
      kind: "mechanism",
      title: { en: "How a score is made", zh: "分数是怎样得出的" },
      blocks: [
        { type: "p", text: { en: "A **benchmark** is a fixed set of tasks with a fixed way of grading. Watch where the harness enters.", zh: "**基准测试**（benchmark）是一组固定的题目，加上固定的评分方法。注意 harness 在哪一步参与。" } },
        {
          type: "scene",
          scene: {
            title: { en: "One benchmark run", zh: "运行一次基准测试" },
            cols: 4,
            rows: 2,
            nodes: [
              { id: "tasks", label: { en: "Task set", zh: "题库" }, icon: "checklist", tone: "data", col: 1, row: 1 },
              { id: "harness", label: { en: "Harness", zh: "Harness" }, icon: "harness", tone: "harness", col: 2, row: 1 },
              { id: "model", label: { en: "Model", zh: "模型" }, icon: "brain", tone: "model", col: 3, row: 1 },
              { id: "sandbox", label: { en: "Test machine", zh: "测试机器" }, icon: "server", tone: "tool", col: 2, row: 2 },
              { id: "grader", label: { en: "Grader", zh: "评分器" }, icon: "ruler", tone: "neutral", col: 3, row: 2 },
              { id: "score", label: { en: "Score", zh: "分数" }, icon: "chart", tone: "data", col: 4, row: 2 },
            ],
            edges: [["tasks", "harness"], ["harness", "model"], ["harness", "sandbox"], ["sandbox", "grader"], ["grader", "score"]],
            steps: [
              {
                title: { en: "Take one task", zh: "取一道题" },
                text: { en: "A task says what to do and how success will be checked.", zh: "一道题会写明要做什么，以及怎样算成功。" },
                on: ["tasks", "harness"],
                flow: [{ from: "tasks", to: "harness", label: { en: "task 17", zh: "第 17 题" } }],
                card: { title: { en: "Task 17", zh: "第 17 题" }, by: "human", rows: [{ name: { en: "What to do", zh: "要做什么" }, value: { en: "Refund order 1042 under the policy", zh: "按规定给订单 1042 退款" } }, { name: { en: "Starts with", zh: "初始状态" }, value: { en: "A copy of the shop’s data", zh: "一份商店数据的副本" } }, { name: { en: "Success means", zh: "怎样算成功" }, value: { en: "$49 refunded, exactly 1 email sent", zh: "退款 49 美元，只发 1 封邮件" } }] },
              },
              { title: { en: "The harness runs the model", zh: "Harness 运行模型" }, text: { en: "It supplies the instructions, the tools and the limit on steps. A different harness gives the same model a different chance.", zh: "说明、工具、步数上限都由它提供。换一个 harness，同一个模型的表现就可能不同。" }, on: ["harness", "model"], flow: [{ from: "harness", to: "model", label: { en: "prompt + tools", zh: "说明和工具" } }] },
              { title: { en: "Actions happen on a clean machine", zh: "在干净的机器上执行" }, text: { en: "Each attempt starts from the same state. Memory and time limits matter here too: a run can fail because the machine was too small.", zh: "每次尝试都从相同的状态开始。机器的内存和限时也有影响，配置太小，任务可能因此失败。" }, on: ["harness", "sandbox"], flow: [{ from: "harness", to: "sandbox", label: { en: "commands", zh: "执行命令" } }] },
              {
                title: { en: "The result is graded", zh: "给结果评分" },
                text: { en: "A program checks facts it can test. For open answers, people or another model judge against written criteria.", zh: "能用程序验证的内容由程序检查。开放式的回答，由人或另一个模型按写明的标准评判。" },
                on: ["sandbox", "grader"],
                flow: [{ from: "sandbox", to: "grader", label: { en: "final state", zh: "最终状态" } }],
                card: { title: { en: "Grades for task 17", zh: "第 17 题的评分" }, by: "tool", table: { head: [{ en: "Attempt", zh: "次数" }, { en: "Refund", zh: "退款" }, { en: "Emails", zh: "邮件" }, { en: "Result", zh: "结果" }], rows: [{ cells: [{ en: "1", zh: "1" }, { en: "$49", zh: "$49" }, { en: "1", zh: "1" }, { en: "pass", zh: "通过" }], mark: "good" }, { cells: [{ en: "2", zh: "2" }, { en: "$49", zh: "$49" }, { en: "2", zh: "2" }, { en: "fail", zh: "失败" }], mark: "bad" }, { cells: [{ en: "3", zh: "3" }, { en: "$49", zh: "$49" }, { en: "1", zh: "1" }, { en: "pass", zh: "通过" }], mark: "good" }] } },
              },
              { title: { en: "Average everything", zh: "全部取平均" }, text: { en: "Models vary from run to run, so tasks are often repeated. The average over all tasks becomes the score.", zh: "模型每次的表现会有波动，所以每道题常常重复运行多次。所有题目的平均值就是最后的分数。" }, on: ["grader", "score"], flow: [{ from: "grader", to: "score", label: { en: "average", zh: "取平均" } }] },
            ],
          },
        },
        { type: "note", tone: "key", title: { en: "Whose score is it?", zh: "这是谁的分数？" }, text: { en: "The score belongs to the whole setup: model, harness, settings and machine. A fair comparison changes the model and keeps the rest the same.", zh: "分数属于整套配置：模型、harness、设置和机器。要公平地比较模型，就只更换模型，其他都保持不变。" } },
      ],
    },
    {
      id: "read-the-scores",
      kind: "example",
      title: { en: "Read real scores with care", zh: "阅读真实分数时要注意什么" },
      blocks: [
        { type: "p", text: { en: "Pick the ability you care about, then compare the models inside that one test. Each link opens the scores measured by Artificial Analysis, an independent tester. The vendors’ own numbers can differ.", zh: "先选你关心的能力，再在同一项测试里比较各个模型。每个链接都会打开独立评测机构 Artificial Analysis 测得的分数，厂商自己公布的数字可能不同。" } },
        { type: "benchmarks" },
        {
          type: "list",
          items: [
            { en: "**Stay inside one test.** Each test counts something different, so 60% in one and 60% in another do not mean the same.", zh: "**只在同一项测试里比较。**每项测试衡量的内容不同，两项测试里的 60% 含义并不相同。" },
            { en: "**Ignore small gaps.** Some tests have fewer than a hundred tasks. A few lucky runs can swap two neighbours.", zh: "**忽略小差距。**有的测试不到一百道题，几次偶然的成功就能让相邻两名互换位置。" },
            { en: "**Look at the settings.** Many runs use very high effort, which means the model may think for longer. That costs more and does not always score higher.", zh: "**查看设置。**很多测试用的推理强度（effort）很高，模型可以想得更久。这样成本更高，分数却不一定更高。" },
            { en: "**Check what is missing.** The long-text test stops far below the largest context windows, the PDF test is not a pure test of vision, and using a graphical desktop is not covered.", zh: "**留意没有测到的内容。**长文本测试的长度远低于最大的上下文窗口，PDF 测试也不是单纯的视觉测试，操作图形桌面则完全没有涉及。" },
            { en: "**Read cost the other way round.** For cost per task, lower is better.", zh: "**成本的比较方向相反。**每个任务的成本越低越好。" },
          ],
        },
      ],
    },
    {
      id: "test-your-own",
      kind: "practice",
      title: { en: "Test on your own task", zh: "用自己的任务测试" },
      blocks: [
        { type: "p", text: { en: "A public score helps you choose two or three candidates. Your own task decides between them. Take a small set of real tasks, write down the correct result for each before you run anything, then compare fairly:", zh: "公开分数能帮你选出两三个候选，最终选择取决于它们在你的任务上的表现。准备一小批真实任务，运行之前先写明每个任务的正确结果，再公平地比较：" } },
        {
          type: "list",
          items: [
            { en: "Keep the harness the same and change only the model.", zh: "harness 保持不变，只换模型。" },
            { en: "Run each task several times, because one success may be luck.", zh: "每个任务运行多次，因为一次成功可能只是运气。" },
            { en: "Compare the success rate, the cost per solved task and the time.", zh: "比较成功率、每解决一个任务的花费和用时。" },
          ],
        },
        {
          type: "chart",
          data: {
            title: { en: "Three models, the same 20 refund tasks", zh: "三个模型，同样的 20 道退款题" },
            note: { en: "The numbers are invented for this example.", zh: "数字为虚构示例。" },
            rows: [{ label: { en: "Large model", zh: "大模型" }, sub: { en: "$0.60 a try", zh: "每次 0.60 美元" }, tone: "model" }, { label: { en: "Medium model", zh: "中型模型" }, sub: { en: "$0.24 a try", zh: "每次 0.24 美元" }, tone: "model" }, { label: { en: "Small model", zh: "小模型" }, sub: { en: "$0.12 a try", zh: "每次 0.12 美元" }, tone: "model" }],
            steps: [
              { title: { en: "What one try costs", zh: "每次运行的花费" }, text: { en: "Each model tries 20 refund tasks 3 times each, in the same harness. The small model looks like the clear winner.", zh: "每个模型把 20 道退款题各做 3 次，harness 完全相同。只看单次花费，小模型明显最划算。" }, axis: { en: "Cost of one try, in dollars", zh: "单次花费，美元" }, max: 0.7, bars: [{ to: 0.6, shown: { en: "$0.60", zh: "$0.60" } }, { to: 0.24, shown: { en: "$0.24", zh: "$0.24" } }, { to: 0.12, shown: { en: "$0.12", zh: "$0.12" }, mark: "good" }] },
              { title: { en: "How often it succeeds", zh: "成功了多少次" }, text: { en: "Out of 60 tries, the small model solves only 9.", zh: "60 次里，小模型只成功了 9 次。" }, axis: { en: "Tries that succeeded, out of 60", zh: "60 次中的成功次数" }, max: 60, bars: [{ to: 57, shown: { en: "57", zh: "57" } }, { to: 48, shown: { en: "48", zh: "48" } }, { to: 9, shown: { en: "9", zh: "9" }, mark: "bad" }] },
              { title: { en: "What a solved task costs", zh: "每解决一个任务的花费" }, text: { en: "Divide all the money spent by the successes. Now the small model is the most expensive one, and the medium model wins.", zh: "用总花费除以成功次数。这样一算，小模型反而最贵，中型模型最划算。" }, axis: { en: "Total cost divided by successes, in dollars", zh: "总花费除以成功次数，美元" }, max: 0.9, bars: [{ to: 0.63, shown: { en: "$0.63", zh: "$0.63" } }, { to: 0.3, shown: { en: "$0.30", zh: "$0.30" }, mark: "good" }, { to: 0.8, shown: { en: "$0.80", zh: "$0.80" }, mark: "bad" }] },
            ],
          },
        },
        { type: "fold", title: { en: "Run this comparison yourself", zh: "自己运行这个对比" }, blocks: [
          {
            type: "code",
            lang: "python",
            title: { en: "A small comparison", zh: "一个小型对比" },
            code: 'models = ["claude-opus-5-6", "claude-sonnet-5-6", "claude-haiku-5-5"]\n\nfor model in models:\n    passed = cost = 0\n    for task in refund_tasks:           # your real cases\n        for _ in range(3):              # repeat: results vary\n            result = run_agent(model, task)   # same harness every time\n            passed += task.check(result)      # True counts as 1\n            cost += result.cost\n    runs = len(refund_tasks) * 3\n    print(model, passed / runs, cost / max(passed, 1))',
          },
        ] },
        { type: "p", text: { en: "Dividing the cost by the number of successes is deliberate. A cheap model that often fails can cost more per solved task. [Evals](/learn/evals) explains how to collect the tasks and grade the results.", zh: "这里特意用总花费除以成功次数：便宜的模型如果经常失败，解决一个任务的花费反而可能更高。怎样收集任务、怎样评分，见[评测](/learn/evals)一课。" } },
      ],
    },
  ],
  tools: [
    { name: "Artificial Analysis", brand: "artificial-analysis", url: "https://artificialanalysis.ai", text: { en: "Independent scores, prices and speeds for many models. This lesson links to its scores.", zh: "独立测评多家模型的分数、价格和速度，本课的分数链接都指向这里。" } },
    { name: "Claude model guide", brand: "claude", url: "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model", text: { en: "Anthropic’s advice on which Claude model to start with for which kind of work.", zh: "Anthropic 官方建议：什么样的工作，适合先从哪个 Claude 模型开始。" } },
  ],
  quiz: [
    { q: { en: "Two websites give the same model different scores on the same benchmark. What is the most likely reason?", zh: "两个网站给同一个模型在同一项测试上打出了不同的分数。最可能的原因是什么？" }, options: [{ en: "They used different harnesses or settings", zh: "使用的 harness 或设置不同" }, { en: "One of them reported a false score", zh: "其中一个网站公布了虚假分数" }, { en: "The model learned between the two runs", zh: "模型在两次测试之间又学到了内容" }], answer: 0, miss: { 1: { en: "It is possible, but look for ordinary causes first. Compare how each site ran the test.", zh: "有这种可能，但应先排查常见原因，比较两个网站各自是怎样测试的。" }, 2: { en: "A model does not learn from being tested. Its weights stay the same between runs.", zh: "模型不会从测试中学习，两次测试之间，它的权重没有变化。" } }, why: { en: "A score describes the whole setup. Tools, step limits, effort and machine size can all move it.", zh: "分数反映的是整套配置。工具、步数上限、推理强度和机器配置都会影响它。" } },
    { q: { en: "The model with the lowest price always costs the least per solved task.", zh: "价格最低的模型，每解决一个任务的花费也一定最低。" }, answer: false, why: { en: "A cheap model that often fails can cost more per solved task. Divide the total cost by the number of successes to compare.", zh: "便宜的模型如果经常失败，每解决一个任务的花费反而可能更高。比较时，应该用总花费除以成功次数。" } },
    { q: { en: "Your agent reads long contracts and answers questions. What should you look at first?", zh: "你的 agent 要阅读很长的合同并回答问题。应该先看什么？" }, options: [{ en: "The best average over all tests, then the price", zh: "所有测试的最高平均分，再看价格" }, { en: "Scores for using tools, then a trial on a public test", zh: "使用工具的分数，再用一项公开测试检验" }, { en: "Long-text and document scores, then a trial on your own contracts", zh: "长文本和文档的分数，再用自己的合同试用" }], answer: 2, miss: { 0: { en: "An average hides the abilities you need. A model can lead overall and still read long texts badly.", zh: "平均分会掩盖你需要的那项能力。总分领先的模型，也可能不擅长读长文本。" }, 1: { en: "This task is mostly reading. A public test also says little about your own contracts.", zh: "这项任务以阅读为主，而且公开测试也很难说明模型处理你的合同时表现如何。" } }, why: { en: "Those tests are closest to the job. Your own contracts are closer still.", zh: "这两项测试最接近这项工作，而你自己的合同比它们更接近。" } },
    { q: { en: "You are choosing a model for the support desk of an online shop, so you test three of them on the same refund requests. Which steps make the comparison fair? Choose all that apply.", zh: "你想为网店客服选一个模型，于是用同一批退款申请测试三个模型。哪些做法能让比较更公平？" }, options: [{ en: "Run everything first, then decide what counts as correct", zh: "先全部运行，再决定什么算正确" }, { en: "Use the same harness for every model", zh: "所有模型使用同一个 harness" }, { en: "Tune the tools separately for each model", zh: "为每个模型分别调整工具" }, { en: "Run every task several times", zh: "每个任务都运行多次" }], answer: [1, 3], miss: { 0: { en: "Once you have seen the answers, it is easy to set a rule that favours one model.", zh: "看过答案之后再定标准，很容易偏向某个模型。" }, 2: { en: "Then the tools differ too, and you cannot tell which change made the difference.", zh: "这样一来工具也不同了，无法判断差别来自哪里。" } }, why: { en: "With the same harness, only the model differs, and repeated runs reduce the effect of luck. Tuning the tools for each model sounds helpful, but then you no longer compare only the models.", zh: "harness 相同，差别就只来自模型；多次运行可以减少运气的影响。分别调整工具看似合理，但这样比较的就不只是模型了。" } },
    { q: { en: "Model A passes 41 of your 50 tasks and model B passes 40, one run each. What do you conclude?", zh: "你的 50 个任务各运行一次，模型 A 通过 41 个，模型 B 通过 40 个。能得出什么结论？" }, options: [{ en: "A is better, because it passed more tasks", zh: "A 更好，因为它通过的任务更多" }, { en: "They are too close to tell apart, so compare cost and time or run more", zh: "差距太小，无法区分，可以比较成本和用时，或者多运行几次" }, { en: "The test is useless, because the results are so similar", zh: "这个测试没有用，因为结果太接近" }], answer: 1, miss: { 0: { en: "One task out of 50 can change by chance. Run them again and the order may flip.", zh: "50 个任务里差一个，可能只是偶然。再测一次，名次就可能反过来。" }, 2: { en: "A close result is still a result: neither model is clearly worse.", zh: "结果接近也能说明问题：两个模型都没有明显落后。" } }, why: { en: "One task is within normal variation. The test still told you something: both are candidates.", zh: "相差一个任务属于正常波动。测试仍然有用，它说明两个模型都可以作为候选。" } },
  ],
  sources: [
    { label: "Artificial Analysis: Terminal-Bench 4.1", url: "https://artificialanalysis.ai/evaluations/terminalbench-4-1" },
    { label: "Anthropic: Quantifying infrastructure noise in agentic coding evals", url: "https://www.anthropic.com/engineering/infrastructure-noise" },
    { label: "Anthropic: Demystifying evals for AI agents", url: "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents" },
    { label: "Claude docs: Choosing the right model", url: "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model" },
  ],
};
