import type { LessonBody } from "../types";

export const costAndLatency: LessonBody | null = {
  essence: {
    en: "Each turn makes the model read everything so far, so twice the turns costs more than twice as much. Reading less, reusing a cache and taking fewer turns bring it down.",
    zh: "每一圈模型都要把之前的内容重读一遍，所以圈数翻倍，费用不止翻倍。少读一点、用好缓存、少走几圈，费用就能降下来。",
  },
  sections: [
    {
      id: "what-you-pay-for",
      kind: "idea",
      title: { en: "What you pay for, and what you wait for", zh: "钱花在哪里，时间花在哪里" },
      blocks: [
        { type: "p", text: { en: "An agent fixes a failing test in 10 turns. A harder bug takes 20. You might expect the second bill to be double. It is about three times as high. This lesson shows where the extra money goes and how to get most of it back.", zh: "一个 agent 用 10 圈修好了一个失败的测试，另一个更难的 bug 用了 20 圈。你可能以为第二次的费用是两倍，实际上大约是三倍。这一课就来看多出来的钱花在哪里，以及怎样把大部分省回来。" } },
        {
          type: "terms",
          items: [
            { term: { en: "Input tokens", zh: "输入 token" }, icon: "file", text: { en: "What the model reads: instructions, tools, history, results. A lower price each, but there are many of them.", zh: "模型读的内容：说明、工具、历史、结果。单价较低，数量很大。" } },
            { term: { en: "Output tokens", zh: "输出 token" }, icon: "text", text: { en: "What the model writes, including its thinking. A higher price each, and produced one after another, so they take time.", zh: "模型写的内容，思考过程也算。单价较高，而且要一个接一个地写，所以花时间。" } },
            { term: { en: "Latency", zh: "延迟" }, icon: "timer", text: { en: "How long you wait for a response.", zh: "等一次响应要多久。" } },
            { term: { en: "Time to first token", zh: "首个 token 的时间" }, icon: "hourglass", text: { en: "The wait before the first piece of the answer appears, often written TTFT. A long input makes it longer.", zh: "回答的第一小块出现之前要等的时间，常写作 TTFT。输入越长，等得越久。" } },
          ],
        },
      ],
    },
    {
      id: "why-it-grows",
      kind: "mechanism",
      title: { en: "Why the bill grows faster than the work", zh: "为什么费用比工作量涨得快" },
      blocks: [
        { type: "p", text: { en: "Take simple numbers. The first call reads 10,000 tokens: instructions, tools and your request. Each turn then adds 2,000 tokens: 500 the model wrote and 1,500 of tool results. So the calls read 10,000, then 12,000, then 14,000, and so on. You pay for the sum.", zh: "用简单的数字来算。第一次调用读 10,000 个 token：说明、工具和你的请求。之后每一圈多 2,000 个：模型写的 500 个，加上工具结果 1,500 个。于是每次调用依次读 10,000、12,000、14,000……你付的是它们的总和。" } },
        {
          type: "code",
          lang: "python",
          title: { en: "Add it up", zh: "加起来看看" },
          code: 'def tokens_read(turns, start=10_000, added=2_000):\n    return sum(start + added * i for i in range(turns))\n\ntokens_read(10)   #   190,000\ntokens_read(20)   #   580,000   about 3.1 times as many\ntokens_read(40)   # 1,960,000   about 3.4 times as many again',
        },
        { type: "p", text: { en: "Most of those tokens are the same text, read again and again. **Prompt caching** makes use of that. The provider keeps its work on the beginning of your prompt for a short time. If the next call starts with exactly the same text, that part is read from the cache at a much lower price, and faster.", zh: "这些 token 大部分是同一段文字，被一遍又一遍地重读。**提示词缓存**（prompt caching）正是利用了这一点：服务商把处理过的开头部分短暂保留下来。下一次调用如果开头一字不差，这部分就直接从缓存里读，便宜得多，也更快。" } },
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
                panel: { title: { en: "Usage of call 1", zh: "第 1 次的用量" }, code: '{\n  "cache_creation_input_tokens": 10000,\n  "cache_read_input_tokens": 0,\n  "output_tokens": 500\n}' },
              },
              {
                title: { en: "Call 2: the beginning matches", zh: "第 2 次：开头一致" },
                text: { en: "The first 10,000 tokens are the same, so they come from the cache. Only 2,000 are new.", zh: "前 10,000 个 token 完全相同，从缓存里读，新的只有 2,000 个。" },
                on: ["harness", "model", "cache"],
                flow: [{ from: "harness", to: "model", label: { en: "12,000 tokens", zh: "1.2 万" } }, { from: "cache", to: "model", label: { en: "10,000 reused", zh: "复用 1 万" } }],
                panel: { title: { en: "Usage of call 2", zh: "第 2 次的用量" }, code: '{\n  "cache_creation_input_tokens": 2000,\n  "cache_read_input_tokens": 10000,\n  "output_tokens": 500\n}' },
              },
              {
                title: { en: "Call 3: someone put the time at the top", zh: "第 3 次：有人在开头加了时间" },
                text: { en: "The first line changed, so nothing after it matches. All 14,000 tokens are processed again at the higher saving price.", zh: "第一行变了，后面的就全都对不上了。14,000 个 token 要重新处理，还得按较贵的写入价付费。" },
                on: ["harness", "model", "cache"],
                flow: [{ from: "harness", to: "model", label: { en: "“It is 10:03…”", zh: "加了时间" } }],
                panel: { title: { en: "Usage of call 3", zh: "第 3 次的用量" }, code: '{\n  "cache_creation_input_tokens": 14000,\n  "cache_read_input_tokens": 0,\n  "output_tokens": 500\n}' },
              },
              { title: { en: "The fix: changing text goes last", zh: "改法：会变的放最后" }, text: { en: "Put tools and instructions first and leave them alone. Add new messages at the end. Now every call can reuse the one before.", zh: "工具和说明放在最前面，不去动它们，新消息都加在末尾。这样每次调用都能复用上一次的内容。" }, on: ["harness", "model", "cache"], flow: [{ from: "cache", to: "model", label: { en: "reused again", zh: "又能复用" } }] },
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
          head: [{ en: "Turns", zh: "圈数" }, { en: "Tokens read", zh: "读入 token" }, { en: "Tokens written", zh: "写出 token" }, { en: "Without cache", zh: "不用缓存" }, { en: "With cache", zh: "用缓存" }],
          rows: [
            [{ en: "10", zh: "10" }, { en: "190,000", zh: "190,000" }, { en: "5,000", zh: "5,000" }, { en: "$0.86", zh: "$0.86" }, { en: "$0.27", zh: "$0.27" }],
            [{ en: "20", zh: "20" }, { en: "580,000", zh: "580,000" }, { en: "10,000", zh: "10,000" }, { en: "$2.52", zh: "$2.52" }, { en: "$0.55", zh: "$0.55" }],
            [{ en: "40", zh: "40" }, { en: "1,960,000", zh: "1,960,000" }, { en: "20,000", zh: "20,000" }, { en: "$8.24", zh: "$8.24" }, { en: "$1.21", zh: "$1.21" }],
          ],
        },
        {
          type: "list",
          items: [
            { en: "**20 turns, no cache:** 580,000 × $4 per million = $2.32, plus 10,000 × $20 per million = $0.20. Total $2.52.", zh: "**20 圈，不用缓存：**580,000 × 每百万 4 美元 = 2.32 美元，加上 10,000 × 每百万 20 美元 = 0.20 美元，合计 2.52 美元。" },
            { en: "**20 turns, with cache:** 48,000 tokens are new and get saved, $0.24. The other 532,000 are read from the cache, about $0.11. Output is still $0.20. Total about $0.55.", zh: "**20 圈，用缓存：**48,000 个新 token 写入缓存，0.24 美元；其余 532,000 个从缓存读，约 0.11 美元；输出还是 0.20 美元。合计约 0.55 美元。" },
          ],
        },
        { type: "p", text: { en: "The cache column assumes every call matches and follows within five minutes. It also shows what caching leaves alone: output costs the same, and the cached tokens still take up [the context window](/learn/context-window).", zh: "“用缓存”这一列假设每次都能命中，而且相邻两次调用间隔不超过五分钟。它也说明缓存改变不了什么：输出的费用不变，缓存的 token 照样占用[上下文窗口](/learn/context-window)。" } },
      ],
    },
    {
      id: "bring-it-down",
      kind: "practice",
      title: { en: "Cheaper and faster, in a sensible order", zh: "按顺序来：更省，也更快" },
      blocks: [
        { type: "p", text: { en: "First make the agent work well. Then measure, and change one thing at a time while [your evals](/learn/evals) check that quality holds.", zh: "先让 agent 把事情做好，再测量，然后一次只改一处，同时用[评测](/learn/evals)确认质量没有下降。" } },
        {
          type: "table",
          head: [{ en: "Change", zh: "改动" }, { en: "Cost", zh: "费用" }, { en: "Waiting time", zh: "等待时间" }, { en: "Watch out for", zh: "要注意" }],
          rows: [
            [{ en: "Turn on caching and keep the start of the prompt fixed", zh: "打开缓存，并让提示词开头固定不变" }, { en: "Much lower on long tasks", zh: "长任务明显降低" }, { en: "First token comes sooner", zh: "首个 token 来得更早" }, { en: "Changing the tool list also breaks the match", zh: "改动工具清单同样会让缓存失效" }],
            [{ en: "Return shorter tool results", zh: "缩短工具返回的结果" }, { en: "Lower on every later turn", zh: "后面每一圈都更省" }, { en: "Shorter", zh: "缩短" }, { en: "Do not cut what the model needs", zh: "别把模型需要的内容也删了" }],
            [{ en: "Run independent calls in parallel", zh: "互不依赖的调用并行执行" }, { en: "Lower, because there are fewer turns", zh: "降低，因为圈数少了" }, { en: "Shorter", zh: "缩短" }, { en: "Actions that depend on each other must stay in order", zh: "有先后依赖的动作仍要按顺序来" }],
            [{ en: "Use a smaller model or less effort", zh: "换小一点的模型，或调低推理强度" }, { en: "Lower per token", zh: "单价更低" }, { en: "Usually shorter", zh: "通常缩短" }, { en: "More failures and more turns can cancel the saving", zh: "失败和圈数变多，可能把省下的又赔回去" }],
            [{ en: "Stream the answer", zh: "流式显示回答" }, { en: "The same", zh: "不变" }, { en: "Feels shorter, total unchanged", zh: "感觉更短，总时间不变" }, { en: "Only helps when a person is watching", zh: "有人在看时才有意义" }],
          ],
        },
        { type: "p", text: { en: "**Parallel calls.** Suppose the agent needs three files, each adding 2,000 tokens. One at a time, it takes four calls: 10,000 + 12,000 + 14,000 + 16,000 = 52,000 tokens read. If the model asks for all three at once, it takes two calls: 10,000 + 16,000 = 26,000. Half the reading and two waits fewer.", zh: "**并行调用。**假设 agent 需要三个文件，每个会增加 2,000 个 token。一个一个读，要调用四次：10,000 + 12,000 + 14,000 + 16,000 = 52,000 个输入 token。如果模型一次请求三个，只要调用两次：10,000 + 16,000 = 26,000。读的量少一半，还少等两次。" } },
        { type: "p", text: { en: "**Model choice.** Compare the cost per solved task. Say a small model costs $0.30 per attempt and solves 40% of your tasks, while a larger one costs $0.55 and solves 90%. Then a solved task costs $0.75 with the small one and about $0.61 with the larger one. On an easy task the small model may win, so test both.", zh: "**模型选择。**要比较的是解决一个任务的花费。假设小模型每次 0.30 美元，能解决 40% 的任务；大模型每次 0.55 美元，能解决 90%。算下来，每解决一个任务，小模型要 0.75 美元，大模型约 0.61 美元。换成简单的任务，小模型可能更划算，所以两个都测一测。" } },
        { type: "p", text: { en: "**Waiting time.** An agent’s total time is roughly the sum over all turns: time to first token, plus writing the output, plus running the tool. With 1 second, 5 seconds and 2 seconds, 20 turns take 160 seconds. Fewer turns and shorter output usually help more than a faster tool.", zh: "**等待时间。**Agent 的总用时大致是每一圈相加：等首个 token 的时间，加上写输出的时间，再加上工具执行的时间。如果分别是 1 秒、5 秒、2 秒，20 圈就是 160 秒。通常，减少圈数、缩短输出，比把工具做快更有效。" } },
        { type: "note", tone: "warn", title: { en: "Set a ceiling", zh: "设一个上限" }, text: { en: "An agent stuck in a loop keeps spending. Give every run a limit on turns and on money, and log the token usage of each call so you can see which step costs the most.", zh: "陷在循环里的 agent 会一直花钱。给每次运行设好圈数和金额的上限，并记录每次调用的 token 用量，这样才知道哪一步最贵。" } },
      ],
    },
  ],
  tools: [
    { name: "Claude prompt caching", brand: "claude", url: "https://platform.claude.com/docs/en/build-with-claude/prompt-caching", text: { en: "How to switch caching on, what breaks a match, and which usage fields to check.", zh: "怎样打开缓存、哪些改动会让它失效、该看哪些用量字段。" } },
    { name: "Claude Code cost guide", brand: "claude-code", url: "https://code.claude.com/docs/en/costs", text: { en: "Ways to see and reduce token usage while you work in Claude Code.", zh: "使用 Claude Code 时，怎样查看和减少 token 用量。" } },
  ],
  quiz: [
    { q: { en: "Caching is on, but `cache_read_input_tokens` is 0 on every call. What do you check first?", zh: "缓存已经打开，但每次调用的 `cache_read_input_tokens` 都是 0。先查什么？" }, options: [{ en: "Whether the output is too long", zh: "输出是不是太长" }, { en: "Whether the tools ran in parallel", zh: "工具有没有并行执行" }, { en: "Whether something near the start of the prompt changes each time", zh: "提示词靠前的位置是否每次都在变" }], answer: 2, why: { en: "A match needs an identical beginning. A time, a random id or a reordered tool list at the top breaks it.", zh: "命中缓存要求开头完全一致。开头有时间、随机编号，或者工具顺序变了，都会失效。" } },
    { q: { en: "A tool returns 6,000 unneeded tokens on turn 2 of a 20-turn task, with no cache. How many times do you pay for reading them?", zh: "一个 20 圈的任务没有用缓存，工具在第 2 圈返回了 6,000 个多余的 token。你要为读它们付几次钱？" }, options: [{ en: "18 times", zh: "18 次" }, { en: "Once", zh: "1 次" }, { en: "Never, since the tool wrote them", zh: "不用付，因为是工具写的" }], answer: 0, why: { en: "They are in the context from call 3 to call 20, which is 18 calls. That is 108,000 tokens for one careless result.", zh: "从第 3 次到第 20 次调用，它们一直在上下文里，一共 18 次。一次没控制好的返回，就多读了 108,000 个 token。" } },
    { q: { en: "Users say the agent “hangs” before it answers. The total time is fine. What helps most?", zh: "用户说 agent 回答前“像卡住了”，但总用时没问题。最有效的是什么？" }, options: [{ en: "A higher limit on turns", zh: "调高圈数上限" }, { en: "Showing output as it is written, and a shorter time to first token", zh: "边写边显示，并缩短首个 token 的时间" }, { en: "Longer answers", zh: "让回答更长" }], answer: 1, why: { en: "The problem is the silence at the start. Streaming and a cached, shorter prompt both shorten it.", zh: "问题出在开头那段没有动静的时间。流式显示、更短且能命中缓存的提示词，都能缩短它。" } },
  ],
  sources: [
    { label: "Claude docs: Prompt caching", url: "https://platform.claude.com/docs/en/build-with-claude/prompt-caching" },
    { label: "Claude docs: Models overview (prices)", url: "https://platform.claude.com/docs/en/models/overview" },
    { label: "Claude docs: Reducing latency", url: "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency" },
    { label: "Claude docs: Parallel tool use", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use" },
  ],
};
