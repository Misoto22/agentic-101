import type { LessonBody } from "../types";

export const costAndLatency: LessonBody | null = {
  essence: {
    en: "Each turn makes the model read everything so far, so twice the turns costs more than twice as much. Reading less, reusing a cache and taking fewer turns bring it down.",
    zh: "每一轮，模型都要把之前的内容重读一遍，所以轮数翻倍，费用不止翻倍。减少读取量、利用缓存、减少轮数，都能降低费用。",
  },
  sections: [
    {
      id: "what-you-pay-for",
      kind: "idea",
      title: { en: "What you pay for, and what you wait for", zh: "费用和等待时间从何而来" },
      blocks: [
        { type: "p", text: { en: "An agent fixes a failing test in 10 turns. A harder bug takes 20. You might expect the second bill to be double. It is about three times as high. This lesson shows where the extra cost comes from and how to avoid most of it.", zh: "一个 agent 用 10 轮修好了一个失败的测试，另一个更难的 bug 用了 20 轮。你可能以为第二次的费用是两倍，实际上大约是三倍。这一课解释增加的费用来自哪里，以及怎样省下其中的大部分。" } },
        {
          type: "terms",
          items: [
            { term: { en: "Input tokens", zh: "输入 token" }, icon: "file", text: { en: "What the model reads: instructions, tools, history, results. A lower price each, but there are many of them.", zh: "模型读的内容：说明、工具、历史、结果。单价较低，数量很大。" } },
            { term: { en: "Output tokens", zh: "输出 token" }, icon: "text", text: { en: "What the model writes, including its thinking. A higher price each, and produced one after another, so they take time.", zh: "模型写的内容，思考过程也算。单价较高，而且要逐个生成，所以耗时较长。" } },
            { term: { en: "Latency", zh: "延迟" }, icon: "timer", text: { en: "How long you wait for a response.", zh: "等待一次响应所需的时间。" } },
            { term: { en: "Time to first token", zh: "首个 token 的时间" }, icon: "hourglass", text: { en: "The wait before the first piece of the answer appears, often written TTFT. A long input makes it longer.", zh: "回答的第一小块出现之前的等待时间，常写作 TTFT。输入越长，等待越久。" } },
          ],
        },
      ],
    },
    {
      id: "why-it-grows",
      kind: "mechanism",
      title: { en: "Why the bill grows faster than the work", zh: "为什么费用比工作量增长得快" },
      blocks: [
        { type: "p", text: { en: "Take simple numbers. The first call reads 10,000 tokens: instructions, tools and your request. Each turn then adds 2,000 tokens: 500 the model wrote and 1,500 of tool results. So the calls read 10,000, then 12,000, then 14,000, and so on. You pay for the sum.", zh: "以简单的数字为例。第一次调用读 10,000 个 token：说明、工具和你的请求。之后每一轮增加 2,000 个：模型写的 500 个，加上工具结果 1,500 个。于是每次调用依次读 10,000、12,000、14,000……你付的是它们的总和。" } },
        {
          type: "chart",
          data: {
            title: { en: "Twice the turns, three times the reading", zh: "轮数翻倍，读取量变成三倍" },
            rows: [{ label: { en: "10 turns", zh: "10 轮" }, tone: "model" }, { label: { en: "20 turns", zh: "20 轮" }, tone: "model" }, { label: { en: "40 turns", zh: "40 轮" }, tone: "model" }],
            steps: [
              { title: { en: "A short job", zh: "一个短任务" }, text: { en: "Ten turns. The first call reads 10,000 tokens and the last one 28,000.", zh: "十轮。第一次调用读 10,000 个 token，最后一次读 28,000 个。" }, axis: { en: "Tokens read in the whole job", zh: "整个任务读取的 token 总数" }, max: 2000000, bars: [{ to: 190000, shown: { en: "190,000", zh: "190,000" } }, null, null] },
              { title: { en: "Twice as long", zh: "长度翻倍" }, text: { en: "Twenty turns read about 3.1 times as much, because the later calls are the long ones.", zh: "二十轮的读取量约为 3.1 倍，因为越往后的调用越长。" }, axis: { en: "Tokens read in the whole job", zh: "整个任务读取的 token 总数" }, max: 2000000, bars: [{ to: 190000, shown: { en: "190,000", zh: "190,000" } }, { to: 580000, shown: { en: "580,000", zh: "580,000" } }, null] },
              { title: { en: "Twice as long again", zh: "再翻一倍" }, text: { en: "Four times the turns of the short job, more than ten times the reading. This is why long jobs need the methods below.", zh: "轮数是短任务的四倍，读取量超过十倍。所以长任务需要用到下面的方法。" }, axis: { en: "Tokens read in the whole job", zh: "整个任务读取的 token 总数" }, max: 2000000, bars: [{ to: 190000, shown: { en: "190,000", zh: "190,000" } }, { to: 580000, shown: { en: "580,000", zh: "580,000" } }, { to: 1960000, shown: { en: "1,960,000", zh: "1,960,000" }, mark: "bad" }] },
            ],
          },
        },
        { type: "p", text: { en: "Most of those tokens are the same text, read again and again. **Prompt caching** makes use of that. The provider keeps its work on the beginning of your prompt for a short time. If the next call starts with exactly the same text, that part is read from the cache at a much lower price, and faster.", zh: "这些 token 大部分是同一段文字，被反复读取。**提示词缓存**（prompt caching）利用了这一点：服务商把处理过的开头部分短暂保留下来。下一次调用的开头如果完全相同，这部分就直接从缓存读取，价格低得多，速度也更快。" } },
        {
          type: "scene",
          scene: {
            title: { en: "Three calls with a cache", zh: "带缓存的三次调用" },
            cols: 3,
            rows: 2,
            nodes: [
              { id: "harness", label: { en: "Harness", zh: "Harness" }, icon: "harness", tone: "harness", col: 1, row: 1 },
              { id: "model", label: { en: "Model", zh: "模型" }, icon: "brain", tone: "model", col: 3, row: 1 },
              { id: "cache", label: { en: "Cache", zh: "缓存" }, icon: "database", tone: "data", col: 3, row: 2 },
            ],
            edges: [["harness", "model"], ["model", "cache"]],
            steps: [
              {
                title: { en: "Call 1: nothing is cached yet", zh: "第 1 次：还没有缓存" },
                text: { en: "The model reads all 10,000 tokens, and the work is saved. On Claude, saving costs a little more than a normal read.", zh: "模型读完全部 10,000 个 token，并把处理结果存下来。在 Claude 上，写入缓存比普通读取稍贵一点。" },
                on: ["harness", "model", "cache"],
                flow: [{ from: "harness", to: "model", label: { en: "10,000 tokens", zh: "1 万个" } }, { from: "model", to: "cache", label: { en: "save", zh: "存入" } }],
                card: { title: { en: "What is charged for, in tokens", zh: "计费的 token" }, by: "model", bars: [{ name: { en: "Read at the full price", zh: "按原价或更高价处理" }, value: 10000, shown: { en: "10,000", zh: "10,000" } }, { name: { en: "Read from the cache, cheap", zh: "从缓存读取，便宜" }, value: 0, shown: { en: "0", zh: "0" } }, { name: { en: "Written by the model", zh: "模型写出" }, value: 500, shown: { en: "500", zh: "500" } }] },
              },
              {
                title: { en: "Call 2: the beginning matches", zh: "第 2 次：开头一致" },
                text: { en: "The first 10,000 tokens are the same, so they come from the cache. Only 2,000 are new.", zh: "前 10,000 个 token 完全相同，从缓存里读，新的只有 2,000 个。" },
                on: ["harness", "model", "cache"],
                flow: [{ from: "harness", to: "model", label: { en: "12,000 tokens", zh: "1.2 万" } }, { from: "cache", to: "model", label: { en: "10,000 reused", zh: "复用 1 万" }, together: true }],
                card: { title: { en: "What is charged for, in tokens", zh: "计费的 token" }, by: "model", bars: [{ name: { en: "Read at the full price", zh: "按原价或更高价处理" }, value: 2000, shown: { en: "2,000", zh: "2,000" } }, { name: { en: "Read from the cache, cheap", zh: "从缓存读取，便宜" }, value: 10000, shown: { en: "10,000", zh: "10,000" }, mark: "good" }, { name: { en: "Written by the model", zh: "模型写出" }, value: 500, shown: { en: "500", zh: "500" } }] },
              },
              {
                title: { en: "Call 3: someone put the time at the top", zh: "第 3 次：有人在开头加了时间" },
                text: { en: "The first line changed, so nothing after it matches. All 14,000 tokens are processed again at the higher saving price.", zh: "第一行变了，后面的内容就都无法匹配。14,000 个 token 要重新处理，并按较高的写入价付费。" },
                on: ["harness", "model", "cache"],
                flow: [{ from: "harness", to: "model", label: { en: "“It is 10:03…”", zh: "加了时间" } }],
                card: { title: { en: "What is charged for, in tokens", zh: "计费的 token" }, by: "model", bars: [{ name: { en: "Read at the full price", zh: "按原价或更高价处理" }, value: 14000, shown: { en: "14,000", zh: "14,000" }, mark: "bad" }, { name: { en: "Read from the cache, cheap", zh: "从缓存读取，便宜" }, value: 0, shown: { en: "0", zh: "0" } }, { name: { en: "Written by the model", zh: "模型写出" }, value: 500, shown: { en: "500", zh: "500" } }] },
              },
              { title: { en: "The fix: changing text goes last", zh: "改法：会变的内容放最后" }, text: { en: "Put tools and instructions first and leave them alone. Add new messages at the end. Now every call can reuse the one before.", zh: "工具和说明放在最前面并保持不变，新消息都加在末尾。这样每次调用都能复用上一次的内容。" }, on: ["harness", "model", "cache"], flow: [{ from: "cache", to: "model", label: { en: "reused again", zh: "又能复用" } }] },
            ],
          },
        },
      ],
    },
    {
      id: "a-worked-bill",
      kind: "example",
      title: { en: "The bill for one bug, worked out", zh: "修一个 bug 的账单" },
      blocks: [
        { type: "p", text: { en: "Same numbers as before, with the list prices of Opus 5.6 on 29 December 2026, per million tokens: $4 for input, $20 for output, $5 to write to the cache for five minutes, $0.20 to read from it. Check the [current prices](https://platform.claude.com/docs/en/about-claude/pricing) before you plan a budget.", zh: "数字和前面一样，价格用 Opus 5.6 在 2026 年 12 月 29 日的官方标价，按每百万 token 计：输入 4 美元，输出 20 美元，写入 5 分钟缓存 5 美元，读取缓存 0.20 美元。做预算前请先查[最新价格](https://platform.claude.com/docs/en/about-claude/pricing)。" } },
        {
          type: "table",
          head: [{ en: "Turns", zh: "轮数" }, { en: "Tokens read", zh: "读入 token" }, { en: "Tokens written", zh: "写出 token" }, { en: "Without cache", zh: "不用缓存" }, { en: "With cache", zh: "用缓存" }],
          rows: [
            [{ en: "10", zh: "10" }, { en: "190,000", zh: "190,000" }, { en: "5,000", zh: "5,000" }, { en: "$0.86", zh: "$0.86" }, { en: "$0.27", zh: "$0.27" }],
            [{ en: "20", zh: "20" }, { en: "580,000", zh: "580,000" }, { en: "10,000", zh: "10,000" }, { en: "$2.52", zh: "$2.52" }, { en: "$0.55", zh: "$0.55" }],
            [{ en: "40", zh: "40" }, { en: "1,960,000", zh: "1,960,000" }, { en: "20,000", zh: "20,000" }, { en: "$8.24", zh: "$8.24" }, { en: "$1.21", zh: "$1.21" }],
          ],
        },
        {
          type: "list",
          items: [
            { en: "**20 turns, no cache:** 580,000 × $4 per million = $2.32, plus 10,000 × $20 per million = $0.20. Total $2.52.", zh: "**20 轮，不用缓存：**580,000 × 每百万 4 美元 = 2.32 美元，加上 10,000 × 每百万 20 美元 = 0.20 美元，合计 2.52 美元。" },
            { en: "**20 turns, with cache:** 48,000 tokens are new and get saved, $0.24. The other 532,000 are read from the cache, about $0.11. Output is still $0.20. Total about $0.55.", zh: "**20 轮，用缓存：**48,000 个新 token 写入缓存，0.24 美元；其余 532,000 个从缓存读，约 0.11 美元；输出还是 0.20 美元。合计约 0.55 美元。" },
          ],
        },
        { type: "p", text: { en: "The cache column assumes every call matches and follows within five minutes. It also shows what caching leaves alone: output costs the same, and the cached tokens still take up [the context window](/learn/context-window).", zh: "“用缓存”这一列假设每次都能命中，而且相邻两次调用间隔不超过五分钟。有两件事缓存改变不了：输出的费用不变，缓存的 token 照样占用[上下文窗口](/learn/context-window)。" } },
      ],
    },
    {
      id: "bring-it-down",
      kind: "practice",
      title: { en: "Cheaper and faster, in a sensible order", zh: "按合理的顺序降低费用和延迟" },
      blocks: [
        { type: "p", text: { en: "First make the agent work well. Then measure, and change one thing at a time while [your evals](/learn/evals) check that quality holds.", zh: "先让 agent 正确完成任务，再测量，然后一次只改一处，同时用[评测](/learn/evals)确认质量没有下降。" } },
        {
          type: "table",
          head: [{ en: "Change", zh: "改动" }, { en: "Cost", zh: "费用" }, { en: "Waiting time", zh: "等待时间" }, { en: "Watch out for", zh: "要注意" }],
          rows: [
            [{ en: "Turn on caching and keep the start of the prompt fixed", zh: "打开缓存，并让提示词开头固定不变" }, { en: "Much lower on long tasks", zh: "长任务明显降低" }, { en: "First token comes sooner", zh: "首个 token 来得更早" }, { en: "Changing the tool list also breaks the match", zh: "改动工具清单同样会让缓存失效" }],
            [{ en: "Return shorter tool results", zh: "缩短工具返回的结果" }, { en: "Lower on every later turn", zh: "之后每一轮都降低" }, { en: "Shorter", zh: "缩短" }, { en: "Do not cut what the model needs", zh: "不要删掉模型需要的内容" }],
            [{ en: "Run independent calls in parallel", zh: "互不依赖的调用并行执行" }, { en: "Lower, because there are fewer turns", zh: "降低，因为轮数减少" }, { en: "Shorter", zh: "缩短" }, { en: "Actions that depend on each other must stay in order", zh: "有先后依赖的动作仍要按顺序来" }],
            [{ en: "Use a smaller model or less effort", zh: "换小一点的模型，或调低推理强度" }, { en: "Lower per token", zh: "单价更低" }, { en: "Usually shorter", zh: "通常缩短" }, { en: "More failures and more turns can cancel the saving", zh: "失败和轮数增加，可能抵消省下的费用" }],
            [{ en: "Stream the answer", zh: "流式显示回答" }, { en: "The same", zh: "不变" }, { en: "Feels shorter, total unchanged", zh: "感觉更短，总时间不变" }, { en: "Only helps when a person is watching", zh: "有人在看时才有意义" }],
          ],
        },
        { type: "p", text: { en: "**Parallel calls.** Suppose the agent needs three files, each adding 2,000 tokens. One at a time, it takes four calls: 10,000 + 12,000 + 14,000 + 16,000 = 52,000 tokens read. If the model asks for all three at once, it takes two calls: 10,000 + 16,000 = 26,000. Half the reading and two waits fewer.", zh: "**并行调用。**假设 agent 需要三个文件，每个会增加 2,000 个 token。逐个读取，要调用四次：10,000 + 12,000 + 14,000 + 16,000 = 52,000 个输入 token。如果模型一次请求三个，只要调用两次：10,000 + 16,000 = 26,000。读取量减少一半，等待也少两次。" } },
        { type: "p", text: { en: "**Model choice.** Compare the cost per solved task. Say a small model costs $0.30 per attempt and solves 40% of your tasks, while a larger one costs $0.55 and solves 90%. Then a solved task costs $0.75 with the small one and about $0.61 with the larger one. On an easy task the small model may cost less, so test both.", zh: "**模型选择。**要比较的是解决一个任务的花费。假设小模型每次 0.30 美元，能解决 40% 的任务；大模型每次 0.55 美元，能解决 90%。算下来，每解决一个任务，小模型要 0.75 美元，大模型约 0.61 美元。对于简单的任务，小模型的成本可能更低，所以两个都要测试。" } },
        { type: "p", text: { en: "**Waiting time.** An agent’s total time is roughly the sum over all turns: time to first token, plus writing the output, plus running the tool. With 1 second, 5 seconds and 2 seconds, 20 turns take 160 seconds. Fewer turns and shorter output usually help more than a faster tool.", zh: "**等待时间。**Agent 的总用时大致是各轮用时之和：等首个 token 的时间，加上写输出的时间，再加上工具执行的时间。如果分别是 1 秒、5 秒、2 秒，20 轮就是 160 秒。通常，减少轮数、缩短输出，比加快工具更有效。" } },
        { type: "note", tone: "warn", title: { en: "Set a ceiling", zh: "设定上限" }, text: { en: "An agent stuck in a loop keeps spending. Give every run a limit on turns and on money, and log the token usage of each call so you can see which step costs the most.", zh: "陷入循环的 agent 会持续产生费用。为每次运行设定轮数和金额的上限，并记录每次调用的 token 用量，这样才知道哪一步最贵。" } },
      ],
    },
  ],
  tools: [
    { name: "Claude prompt caching", brand: "claude", url: "https://platform.claude.com/docs/en/build-with-claude/prompt-caching", text: { en: "How to switch caching on, what breaks a match, and which usage fields to check.", zh: "怎样打开缓存、哪些改动会让它失效、应查看哪些用量字段。" } },
    { name: "Claude Code cost guide", brand: "claude-code", url: "https://code.claude.com/docs/en/costs", text: { en: "Ways to see and reduce token usage while you work in Claude Code.", zh: "使用 Claude Code 时，怎样查看和减少 token 用量。" } },
  ],
  quiz: [
    { q: { en: "Caching is on, but `cache_read_input_tokens` is 0 on every call. What do you check first?", zh: "缓存已经打开，但每次调用的 `cache_read_input_tokens` 都是 0。应该先检查什么？" }, options: [{ en: "Whether the model writes answers that are too long", zh: "模型写出的回答是否太长" }, { en: "Whether the tools ran one after another", zh: "工具是否一个接一个地执行" }, { en: "Whether something near the start of the prompt changes each time", zh: "提示词靠前的位置是否每次都在变" }], answer: 2, miss: { 0: { en: "The length of the answer has no effect on reading from the cache.", zh: "回答的长度不影响能否读取缓存。" }, 1: { en: "That makes a run slower. The cache compares only the text of the prompt.", zh: "这只会让运行变慢，而缓存只比较提示词的内容。" } }, why: { en: "A match needs an identical beginning. A time, a random id or a reordered tool list at the top breaks it.", zh: "命中缓存要求开头完全一致。开头有时间、随机编号，或者工具顺序变了，都会让缓存失效。" } },
    { q: { en: "Caching the start of a prompt frees up space in the context window.", zh: "缓存提示词的开头，可以腾出上下文窗口的空间。" }, answer: false, why: { en: "Caching changes the price and the speed of reading. The cached tokens still take up the context window.", zh: "缓存改变的是读取的价格和速度，缓存的 token 照样占用上下文窗口。" } },
    { q: { en: "Users say the agent “hangs” before it answers. The total time is fine. What helps most?", zh: "用户说 agent 回答前“像卡住了”，但总用时没有问题。哪种做法最有效？" }, options: [{ en: "Showing output as it is written, and shortening the prompt", zh: "边写边显示，并缩短提示词" }, { en: "Raising the limit on turns, so that it can work longer", zh: "调高轮数上限，让它能工作更久" }, { en: "Asking for longer answers, so that users have more to read", zh: "要求更长的回答，让用户有更多内容可读" }], answer: 0, miss: { 1: { en: "The total time is fine. More turns would not fill the silence at the start.", zh: "总用时没有问题，增加轮数也填补不了开头的空白。" }, 2: { en: "A longer answer adds time at the end. The wait before the first word stays.", zh: "更长的回答只会延长后面的时间，第一个字出现之前的等待没有变短。" } }, why: { en: "The problem is the silence at the start. Streaming fills it, and a shorter prompt brings the first token sooner.", zh: "问题在于开头没有任何显示的那段时间。流式显示能填补它，更短的提示词能让首个 token 更早出现。" } },
    { q: { en: "A long task costs too much. Which changes lower the bill? Choose all that apply.", zh: "一个长任务的费用太高。哪些改动能降低费用？" }, options: [{ en: "Return only the part of a tool result that is needed", zh: "工具只返回需要的那部分结果" }, { en: "Stream the answer to the screen", zh: "把回答流式显示在屏幕上" }, { en: "Put the current time in the first line of the prompt", zh: "把当前时间写在提示词第一行" }, { en: "Run independent tool calls in parallel", zh: "并行执行互不依赖的工具调用" }], answer: [0, 3], miss: { 1: { en: "The same tokens are produced and paid for. Only the wait feels shorter.", zh: "生成和计费的 token 数量没有变，只是感觉等得更短。" }, 2: { en: "The start of the prompt then changes every time, and the cache is never used.", zh: "这样提示词的开头每次都不同，缓存就用不上了。" } }, why: { en: "Shorter results lower the cost of every later turn, and parallel calls reduce the number of turns. Streaming only feels faster, and a changing first line breaks the cache.", zh: "更短的结果能降低之后每一轮的费用，并行调用能减少轮数。流式显示只是感觉更快，而每次变化的第一行会让缓存失效。" } },
    { q: { en: "A tool returns 6,000 unneeded tokens on turn 2 of a 20-turn task, with no cache. How many times do you pay for reading them?", zh: "一个 20 轮的任务没有使用缓存，工具在第 2 轮返回了 6,000 个多余的 token。你要为读取它们付几次费？" }, options: [{ en: "Once, when the tool returns them", zh: "1 次，即工具返回时" }, { en: "18 times, once on each later turn", zh: "18 次，之后每一轮各一次" }, { en: "Never, since the tool wrote them", zh: "不用付费，因为是工具写的" }], answer: 1, miss: { 0: { en: "The result stays in the message list, and the whole list is sent again on each turn.", zh: "结果会留在消息列表里，而每一轮都要重新发送整个列表。" }, 2: { en: "You pay for all text the model reads, whoever wrote it.", zh: "只要是模型读取的内容，无论由谁写出，都要付费。" } }, why: { en: "They are in the context from call 3 to call 20, which is 18 calls. That adds 108,000 tokens of reading.", zh: "从第 3 次到第 20 次调用，它们一直在上下文里，一共 18 次，合计多读了 108,000 个 token。" } },
  ],
  sources: [
    { label: "Claude docs: Prompt caching", url: "https://platform.claude.com/docs/en/build-with-claude/prompt-caching" },
    { label: "Claude docs: Models overview (prices)", url: "https://platform.claude.com/docs/en/models/overview" },
    { label: "Claude docs: Reducing latency", url: "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency" },
    { label: "Claude docs: Parallel tool use", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use" },
  ],
};
