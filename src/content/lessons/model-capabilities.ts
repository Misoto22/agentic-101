import type { LessonBody } from "../types";

export const modelCapabilities: LessonBody | null = {
  essence: {
    en: "A model has several separate abilities. Compare models on the ones your task needs, using your own task as the final test.",
    zh: "模型有好几种互相独立的能力。先看任务需要哪几种，再拿自己的任务做最后的检验。",
  },
  sections: [
    {
      id: "many-abilities",
      kind: "idea",
      title: { en: "“Which model is best?” is missing a word", zh: "“哪个模型最好？”少说了半句" },
      blocks: [
        { type: "p", text: { en: "Best at what? Imagine an agent that handles refund requests for a shop. It reads a long email thread, opens a PDF invoice, looks up the order, applies the refund policy and calls the payment tool. Each step leans on a different ability, and a model can be strong in one and average in another.", zh: "最好，是指做什么最好？设想一个替网店处理退款的 agent：它要读一长串邮件，打开 PDF 发票，查订单，套用退款规则，再调用付款工具。每一步靠的能力都不同，而一个模型完全可能这项很强、那项一般。" } },
        {
          type: "terms",
          items: [
            { term: { en: "Following instructions", zh: "听懂并照做" }, icon: "checklist", text: { en: "Keeps every rule you gave, even late in a long task. Weak: it refunds an item the policy excludes.", zh: "你给的每条规则都遵守，任务做到后面也不走样。弱的表现：把规则里写明不退的商品也退了。" } },
            { term: { en: "Using tools", zh: "用工具" }, icon: "tool", text: { en: "Picks the right tool, fills in the right values, and reads the result properly. Weak: it calls the payment tool with the wrong order number.", zh: "选对工具，填对参数，看懂返回的结果。弱的表现：拿着错的订单号去调付款工具。" } },
            { term: { en: "Reasoning", zh: "推理" }, icon: "brain", text: { en: "Combines facts and rules over several steps. Weak: it misses that two discounts cannot be used together.", zh: "把事实和规则一步步推到结论。弱的表现：没发现两种折扣不能同时用。" } },
            { term: { en: "Long tasks", zh: "做长任务" }, icon: "stairs", text: { en: "Keeps the goal in view over many steps and corrects its own mistakes. Weak: it stops halfway and reports success.", zh: "很多步之后仍记得目标，还能自己纠错。弱的表现：做到一半就停下，还说完成了。" } },
            { term: { en: "Long texts", zh: "读长文本" }, icon: "books", text: { en: "Finds and connects facts spread across a lot of text. Weak: it overlooks the one email where the customer changed the address.", zh: "从大量文字里找出分散的事实并联系起来。弱的表现：漏看了顾客改地址的那封邮件。" } },
            { term: { en: "Images and documents", zh: "看图和文档" }, icon: "file", text: { en: "Reads tables, scans and screenshots. Weak: it takes a number from the wrong row of the invoice.", zh: "能读表格、扫描件和截图。弱的表现：从发票上抄错了一行的数字。" } },
            { term: { en: "Speed and price", zh: "速度和价格" }, icon: "gauge", text: { en: "How long and how much for one finished task. Weak: a correct answer that arrives after the customer has left.", zh: "做完一件事要多久、花多少钱。弱的表现：答案是对的，但顾客早就走了。" } },
          ],
        },
      ],
    },
    {
      id: "how-a-score-is-made",
      kind: "mechanism",
      title: { en: "How a score is made", zh: "分数是怎么来的" },
      blocks: [
        { type: "p", text: { en: "A **benchmark** is a fixed set of tasks with a fixed way of grading. Watch where the harness enters.", zh: "**基准测试**（benchmark）就是一组固定的题目，加上固定的评分办法。注意看 harness 是在哪一步进来的。" } },
        {
          type: "scene",
          scene: {
            title: { en: "One benchmark run", zh: "跑一次基准测试" },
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
                panel: { title: { en: "A task", zh: "题目示例" }, code: '{\n  "id": 17,\n  "prompt": "Refund order 1042 under the policy",\n  "setup": "shop-database-v3",\n  "check": "refund == 49.00 and emails_sent == 1"\n}' },
              },
              { title: { en: "The harness runs the model", zh: "Harness 让模型开始做" }, text: { en: "It supplies the instructions, the tools and the limit on steps. A different harness gives the same model a different chance.", zh: "说明、工具、步数上限都由它提供。换一个 harness，同一个模型的发挥就可能不同。" }, on: ["harness", "model"], flow: [{ from: "harness", to: "model", label: { en: "prompt + tools", zh: "说明和工具" } }] },
              { title: { en: "Actions happen on a clean machine", zh: "在干净的机器上执行" }, text: { en: "Each attempt starts from the same state. Memory and time limits matter here too: a run can fail because the machine was too small.", zh: "每次尝试都从相同的状态开始。机器的内存和限时也有影响，配置太小，任务可能因此失败。" }, on: ["harness", "sandbox"], flow: [{ from: "harness", to: "sandbox", label: { en: "commands", zh: "执行命令" } }] },
              {
                title: { en: "The result is graded", zh: "给结果评分" },
                text: { en: "A program checks facts it can test. For open answers, people or another model judge against written criteria.", zh: "能用程序验证的就用程序查。开放式的回答，由人或另一个模型按写好的标准来判。" },
                on: ["sandbox", "grader"],
                flow: [{ from: "sandbox", to: "grader", label: { en: "final state", zh: "最终状态" } }],
                panel: { title: { en: "Grading log", zh: "评分日志" }, code: "task 17  attempt 1  refund=49.00 emails=1  PASS\ntask 17  attempt 2  refund=49.00 emails=2  FAIL\ntask 17  attempt 3  refund=49.00 emails=1  PASS" },
              },
              { title: { en: "Average everything", zh: "全部取平均" }, text: { en: "Models vary from run to run, so tasks are often repeated. The average over all tasks becomes the score.", zh: "模型每次的表现会有波动，所以常常一题跑好几遍。所有题目平均下来，就是最后的分数。" }, on: ["grader", "score"], flow: [{ from: "grader", to: "score", label: { en: "average", zh: "取平均" } }] },
            ],
          },
        },
        { type: "note", tone: "key", title: { en: "Whose score is it?", zh: "这是谁的分数？" }, text: { en: "The score belongs to the whole setup: model, harness, settings and machine. A fair comparison changes the model and keeps the rest the same.", zh: "分数属于整套配置：模型、harness、设置和机器。想公平地比较模型，就只换模型，其他都保持不变。" } },
      ],
    },
    {
      id: "read-the-scores",
      kind: "example",
      title: { en: "Read real scores with care", zh: "看真实分数时要留心什么" },
      blocks: [
        { type: "p", text: { en: "Pick the ability you care about, then compare the models inside that one test. All of these scores were measured by Artificial Analysis, an independent tester. The vendors’ own numbers can differ.", zh: "先选你关心的能力，再在同一项测试里比较各个模型。这里的分数都由独立评测机构 Artificial Analysis 测得，厂商自己公布的数字可能不同。" } },
        { type: "benchmarks" },
        {
          type: "list",
          items: [
            { en: "**Stay inside one test.** Each test counts something different, so 60% in one and 60% in another do not mean the same.", zh: "**只在同一项测试里比。**每项测试数的东西不一样，这边的 60% 和那边的 60% 不是一回事。" },
            { en: "**Ignore small gaps.** Some tests have fewer than a hundred tasks. A few lucky runs can swap two neighbours.", zh: "**别在意小差距。**有的测试不到一百道题，运气好几次，相邻两名就会换位置。" },
            { en: "**Look at the settings.** These runs use very high effort, which means the model may think for longer. That costs more and does not always score higher.", zh: "**看清设置。**这些测试用的推理强度（effort）很高，模型可以想得更久。这样更花钱，分数却不一定更高。" },
            { en: "**Check what is missing.** The long-text test stops far below the largest context windows, the PDF test is not a pure test of vision, and using a graphical desktop is not covered.", zh: "**想想没测什么。**长文本测试的长度远没到最大的上下文窗口，PDF 测试也不单纯考看图，操作图形桌面则完全没有测。" },
            { en: "**Read cost the other way round.** For cost per task, lower is better.", zh: "**成本要反着看。**每个任务的成本，越低越好。" },
          ],
        },
      ],
    },
    {
      id: "test-your-own",
      kind: "practice",
      title: { en: "Test on your own task", zh: "用自己的任务来测" },
      blocks: [
        { type: "p", text: { en: "A public score helps you choose two or three candidates. Your own task decides between them. You can start small.", zh: "公开分数能帮你挑出两三个候选，最后选哪个，要看它们在你的任务上表现如何。一开始不用做得很大。" } },
        {
          type: "list",
          ordered: true,
          items: [
            { en: "Collect 20 to 50 real tasks, especially ones that went wrong before.", zh: "收集 20 到 50 个真实任务，优先选以前出过错的。" },
            { en: "Write down what a correct result is before you run anything.", zh: "开始跑之前，先写清楚什么样的结果算对。" },
            { en: "Keep the harness the same and change only the model.", zh: "harness 保持不变，只换模型。" },
            { en: "Run each task several times, because one success may be luck.", zh: "每个任务多跑几次，成功一次可能只是运气。" },
            { en: "Compare the success rate, the cost per solved task and the time. Then read some failures yourself.", zh: "比较成功率、每解决一个任务的花费和用时，再亲自读几个失败的案例。" },
          ],
        },
        {
          type: "code",
          lang: "python",
          title: { en: "A small comparison", zh: "一个小型对比" },
          code: 'models = ["claude-opus-5-6", "claude-sonnet-5-6", "claude-haiku-5-5"]\n\nfor model in models:\n    passed = cost = 0\n    for task in refund_tasks:           # your real cases\n        for _ in range(3):              # repeat: results vary\n            result = run_agent(model, task)   # same harness every time\n            passed += task.check(result)      # True counts as 1\n            cost += result.cost\n    runs = len(refund_tasks) * 3\n    print(model, passed / runs, cost / max(passed, 1))',
        },
        { type: "p", text: { en: "Dividing the cost by the number of successes is deliberate. A cheap model that often fails can cost more per solved task. [Evals](/learn/evals) shows how to grow this into a proper test set.", zh: "这里特意用总花费除以成功次数：便宜的模型如果经常失败，解决一个任务的花费反而可能更高。[评测](/learn/evals)一课会讲怎样把它扩展成完整的测试集。" } },
      ],
    },
  ],
  tools: [
    { name: "Artificial Analysis", url: "https://artificialanalysis.ai", text: { en: "Independent scores, prices and speeds for many models. The scores in this lesson come from here.", zh: "独立测评多家模型的分数、价格和速度，本课的分数就来自这里。" } },
    { name: "Claude model guide", brand: "claude", url: "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model", text: { en: "Anthropic’s advice on which Claude model to start with for which kind of work.", zh: "Anthropic 官方建议：什么样的工作，先从哪个 Claude 模型试起。" } },
  ],
  quiz: [
    { q: { en: "Two websites give the same model different scores on the same benchmark. What is the most likely reason?", zh: "两个网站给同一个模型在同一项测试上打出了不同的分数，最可能的原因是什么？" }, options: [{ en: "They used different harnesses or settings", zh: "用的 harness 或设置不同" }, { en: "One of them must be lying", zh: "肯定有一家在造假" }, { en: "The model learned between the two runs", zh: "两次测试之间模型又学到了东西" }], answer: 0, why: { en: "A score describes the whole setup. Tools, step limits, effort and machine size can all move it.", zh: "分数反映的是整套配置。工具、步数上限、推理强度、机器大小都会影响它。" } },
    { q: { en: "Your agent reads long contracts and answers questions. What should you look at first?", zh: "你的 agent 要读很长的合同并回答问题，应该先看什么？" }, options: [{ en: "The model with the best average over all tests", zh: "所有测试平均分最高的模型" }, { en: "Terminal scores, since agents use terminals", zh: "终端操作的分数，因为 agent 都用终端" }, { en: "Long-text and document scores, then a trial on your own contracts", zh: "长文本和文档的分数，然后拿自己的合同试" }], answer: 2, why: { en: "Those tests are closest to the job. Your own contracts are closer still.", zh: "这两项最接近你的工作，而你自己的合同比它们更接近。" } },
    { q: { en: "Model A passes 41 of your 50 tasks and model B passes 40, one run each. What do you conclude?", zh: "你的 50 个任务各跑一遍，模型 A 通过 41 个，模型 B 通过 40 个。能得出什么结论？" }, options: [{ en: "A is better", zh: "A 更好" }, { en: "They are too close to tell apart, so compare cost and time or run more", zh: "差距太小，分不出高下，可以比较成本和用时，或者多跑几遍" }, { en: "The test is useless", zh: "这个测试没有用" }], answer: 1, why: { en: "One task is within normal variation. The test still told you something: both are candidates.", zh: "差一个任务属于正常波动。但测试仍然有用：它说明两个都可以考虑。" } },
  ],
  sources: [
    { label: "Artificial Analysis: Terminal-Bench 4.1", url: "https://artificialanalysis.ai/evaluations/terminalbench-4-1" },
    { label: "Anthropic: Quantifying infrastructure noise in agentic coding evals", url: "https://www.anthropic.com/engineering/infrastructure-noise" },
    { label: "Anthropic: Demystifying evals for AI agents", url: "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents" },
    { label: "Claude docs: Choosing the right model", url: "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model" },
  ],
};
