import type { LessonBody } from "../types";

export const forgetting: LessonBody | null = {
  essence: {
    en: "An agent forgets for two reasons: the model can only read so much at once, and some of what was saved is no longer true.",
    zh: "Agent 需要遗忘，原因有两个：模型一次能读的内容有限；保存过的内容，有些已经不再正确。",
  },
  sections: [
    {
      id: "why-forget",
      kind: "idea",
      title: { en: "Why forget on purpose", zh: "为什么要主动遗忘" },
      blocks: [
        { type: "p", text: { en: "An agent is planning your ten-day trip to Japan. After forty steps, its conversation holds dozens of hotel pages, old flight lists and three versions of the route. Somewhere in there is one line from you: “Do not book anything before I say yes.”", zh: "一个 agent 正在帮你规划十天的日本之行。执行四十步之后，对话里积累了几十个酒店页面、过时的航班列表和三个版本的路线。其中还有你说过的一句话：“在我同意之前，不要预订任何东西。”" } },
        { type: "p", text: { en: "The **context window** is the most text a model can take in on one call. A growing conversation causes trouble even before that limit: each call costs more, and important lines are harder for the model to pick out.", zh: "**上下文窗口**是模型一次调用最多能接收的文字量。即使还没到上限，对话变长也会带来问题：每次调用的费用更高，重要的内容也更难被模型注意到。" } },
        {
          type: "terms",
          items: [
            { term: { en: "Clear", zh: "清除" }, icon: "trash", text: { en: "Remove old tool results, such as a hotel page already read. Leave a short mark where each one was.", zh: "移除旧的工具结果，比如已经看过的酒店页面，并在原处留一个简短标记。" } },
            { term: { en: "Compact", zh: "压缩" }, icon: "scissors", text: { en: "Replace older messages with a summary of them. The chat continues.", zh: "用一份摘要替换较早的消息，对话继续。" } },
            { term: { en: "Start fresh", zh: "重新开始" }, icon: "rocket", text: { en: "Write notes to a file, open a new conversation, and read the notes there.", zh: "把笔记写进文件，新开一个对话，再从笔记读起。" } },
            { term: { en: "Expire", zh: "过期" }, icon: "hourglass", text: { en: "Correct or delete long-term memories that are no longer true.", zh: "修正或删除已经不成立的长期记忆。" } },
          ],
        },
        { type: "p", text: { en: "The first three make room in one conversation. The last one keeps long-term memory correct, and it matters even when there is plenty of room: a new fact can contradict an old one. Most of this lesson is about making room. The end returns to memories that are out of date.", zh: "前三种是为当前对话腾出空间。最后一种是让长期记忆保持正确，即使空间充足也需要，因为新的事实可能与旧记忆冲突。本课主要讲如何腾出空间，最后再谈过时的记忆。" } },
      ],
    },
    {
      id: "compaction-step-by-step",
      kind: "mechanism",
      title: { en: "Compaction, step by step", zh: "压缩的步骤" },
      blocks: [
        { type: "p", text: { en: "Start with the gentlest cut. Old tool results are large, and the agent can usually fetch them again. A summary comes next, because it changes the words themselves.", zh: "先从影响最小的内容开始。旧的工具结果体积大，需要时通常还能重新获取。摘要会改写原话，所以放在后面。" } },
        {
          type: "scene",
          scene: {
            title: { en: "Making room in a long chat", zh: "为长对话腾出空间" },
            cols: 4,
            rows: 2,
            nodes: [
              { id: "harness", label: { en: "Harness", zh: "Harness" }, icon: "harness", tone: "harness", col: 2, row: 1 },
              { id: "model", label: { en: "Model", zh: "模型" }, icon: "brain", tone: "model", col: 4, row: 1 },
              { id: "old", label: { en: "Long chat", zh: "长对话" }, icon: "stack", tone: "data", col: 1, row: 2 },
              { id: "notes", label: { en: "Notes file", zh: "笔记文件" }, icon: "notebook", tone: "data", col: 2, row: 2 },
              { id: "short", label: { en: "Short chat", zh: "短对话" }, icon: "message", tone: "data", col: 3, row: 2 },
            ],
            edges: [["harness", "model"], ["harness", "old"], ["harness", "notes"], ["harness", "short"]],
            steps: [
              { title: { en: "The chat is nearly full", zh: "对话接近上限" }, text: { en: "The harness counts tokens, the small pieces of text a model reads, and sees that its limit is near.", zh: "模型读到的文字由一个个小片段组成，叫作 token。harness 统计 token 的数量，发现已接近自己设定的上限。" }, on: ["harness", "old"], flow: [{ from: "old", to: "harness", label: { en: "160k tokens", zh: "16 万 token" } }] },
              {
                title: { en: "Clear old results", zh: "清除旧结果" },
                text: { en: "Hotel pages from early steps go. The request that fetched each page stays, so the agent knows it has looked.", zh: "清掉前面几步取回的酒店页面。当初的请求还留着，agent 就知道自己查过。" },
                on: ["harness", "old"],
                flow: [{ from: "harness", to: "old", label: { en: "clear results", zh: "清除旧结果" } }],
                panel: { title: { en: "One old step, after clearing", zh: "清除后的某个旧步骤" }, code: { en: "assistant  read_page(hotel-sakura.example)\nuser       [old tool result removed]", zh: "assistant  read_page(hotel-sakura.example)\nuser       [旧的工具结果已移除]" } },
              },
              { title: { en: "Save the exact facts", zh: "保存准确的事实" }, text: { en: "Before anything is summarised, decisions and numbers are written to a file, word for word.", zh: "在写摘要之前，先把决定和数字原样写进文件。" }, on: ["harness", "notes"], flow: [{ from: "harness", to: "notes", label: { en: "decisions", zh: "已做的决定" } }] },
              { title: { en: "Ask for a summary", zh: "请模型写摘要" }, text: { en: "The harness sends the older messages with an instruction about what must be kept.", zh: "harness 把较早的消息发给模型，并说明哪些内容必须保留。" }, on: ["harness", "model"], flow: [{ from: "harness", to: "model", label: { en: "old messages", zh: "较早的消息" } }] },
              {
                title: { en: "The summary comes back", zh: "返回摘要" },
                text: { en: "Many pages become a few lines. Your rule about booking is still there.", zh: "许多页内容变成几行。你关于预订的要求仍在里面。" },
                on: ["model", "harness"],
                flow: [{ from: "model", to: "harness", label: { en: "summary", zh: "摘要" } }],
                panel: { title: { en: "Summary", zh: "摘要" }, code: { en: "GOAL    10 days in Japan, 3-12 April, 2 people\nRULE    Do not book before the user says yes\nBUDGET  5,000 USD in total, flights included\nDONE    Route: Tokyo 4, Kyoto 4, Osaka 2 nights\nFAILED  Hotel Sakura is full on 7 April\nNEXT    Find a Kyoto hotel, 7-11 April", zh: "目标    两人去日本 10 天，4 月 3 日至 12 日\n规则    用户同意之前不预订任何东西\n预算    总共 5000 美元，含机票\n已完成  路线：东京 4 晚、京都 4 晚、大阪 2 晚\n行不通  Sakura 酒店 4 月 7 日满房\n下一步  找京都的酒店，4 月 7 日至 11 日" } },
              },
              { title: { en: "Continue with less", zh: "用较短的对话继续" }, text: { en: "The next call contains the instructions, the summary and your new message. The rest is no longer sent.", zh: "下一次调用只带上系统说明、摘要和你的新消息，其余的不再发送。" }, on: ["harness", "short", "model"], flow: [{ from: "harness", to: "short", label: { en: "summary", zh: "摘要" } }, { from: "harness", to: "model", label: { en: "short chat", zh: "短对话" } }] },
              { title: { en: "Look up what is missing", zh: "查询缺少的信息" }, text: { en: "Later the agent needs an exact price. It opens the notes file instead of trusting the summary.", zh: "后来 agent 需要准确的价格，它会打开笔记文件，不凭摘要猜测。" }, on: ["harness", "notes", "model"], flow: [{ from: "notes", to: "harness", label: { en: "exact price", zh: "准确价格" } }, { from: "harness", to: "model", label: { en: "exact price", zh: "准确价格" } }] },
            ],
          },
        },
      ],
    },
    {
      id: "watch-it-fill",
      kind: "example",
      title: { en: "Watch the window fill", zh: "观察窗口怎样被填满" },
      blocks: [
        { type: "p", text: { en: "Move the slider to add steps to the trip conversation, then switch compaction on. It runs when the window is nearly full. Tool results grow fastest and shrink the most. The instructions do not shrink at all. The sizes are made up for this example.", zh: "拖动滑块，给这个旅行对话增加步数，再打开压缩开关；窗口快满时，它就会自动压缩。工具结果增长最快，也缩减得最多；系统说明则完全不变。这里的数字是为举例而设的。" } },
        {
          type: "context",
          data: {
            limit: 200, // thousands of tokens
            segments: [
              { id: "instructions", label: { en: "Instructions and tools", zh: "系统说明和工具" }, tone: "harness", base: 9, perTurn: 0 },
              { id: "decisions", label: { en: "Your goal and rules", zh: "你的目标和规则" }, tone: "human", base: 1.5, perTurn: 0.1 },
              { id: "replies", label: { en: "Model replies", zh: "模型的回复" }, tone: "model", base: 0, perTurn: 1.5, compactTo: 3 },
              { id: "results", label: { en: "Tool results", zh: "工具结果" }, tone: "tool", base: 0, perTurn: 7, compactTo: 8 },
            ],
          },
        },
        { type: "note", tone: "warn", title: { en: "A summary loses things", zh: "摘要会丢失信息" }, text: { en: "Each round of compaction summarises an earlier summary as well, so small losses add up. After several rounds, starting fresh from good notes is often cleaner.", zh: "再次压缩时，连之前的摘要也会被再概括一遍，小的遗漏会逐渐累积。压缩过几次之后，依据一份好的笔记重新开始，往往更清楚。" } },
        { type: "p", text: { en: "**Clearing with the Claude API.** This beta option clears old tool results on the server once the input passes a size you set. Your own copy of the messages stays complete. `tools` and `messages` come from your agent loop.", zh: "**用 Claude API 清除。** 下面是一个测试版选项：输入超过你设定的大小后，服务器会清除旧的工具结果，你手里的消息列表仍然完整。`tools` 和 `messages` 来自你的 agent 循环。" } },
        {
          type: "code",
          lang: "python",
          title: { en: "Keep the last 3 tool results", zh: "保留最近 3 次工具结果" },
          code: `reply = client.beta.messages.create(
    model="claude-opus-5-6",
    max_tokens=16000,
    betas=["context-management-2025-06-27"],
    context_management={"edits": [{
        "type": "clear_tool_uses_20250919",
        "trigger": {"type": "input_tokens", "value": 100000},
        "keep": {"type": "tool_uses", "value": 3},
    }]},
    tools=tools,
    messages=messages,
)`,
        },
        { type: "p", text: { en: "Avoid deleting pieces of old messages by hand. Recent Claude models check that the history before their thinking blocks is unchanged, and a request with edited history can fail. Use the API's own clearing or compaction.", zh: "不要手动删改旧消息。较新的 Claude 模型会检查思考块之前的历史是否有变动，改过历史的请求可能会失败。请使用 API 自带的清除或压缩功能。" } },
      ],
    },
    {
      id: "what-must-stay",
      kind: "practice",
      title: { en: "What must never be dropped", zh: "哪些内容必须保留" },
      blocks: [
        {
          type: "list",
          items: [
            { en: "The goal, and how to tell that it is reached.", zh: "目标，以及怎样算达成。" },
            { en: "Limits and prohibitions: the budget, and “do not book before I say yes”.", zh: "限制和禁令：预算，以及“在我同意之前不要预订”。" },
            { en: "Decisions the user has made, and permission that was given or refused.", zh: "用户做过的决定，以及批准过、拒绝过的事。" },
            { en: "Exact values that cannot be guessed: names, dates, booking numbers, file paths.", zh: "猜不出来的准确信息：名称、日期、预订号、文件路径。" },
            { en: "What failed and why, or the agent will try it again.", zh: "哪些做法行不通、原因是什么，否则 agent 会再试一遍。" },
            { en: "Work in progress and the next step.", zh: "尚未完成的工作，以及下一步。" },
          ],
        },
        {
          type: "sorter",
          data: {
            prompt: { en: "The trip chat is about to be compacted. What happens to each piece?", zh: "旅行对话即将压缩，下面这些内容该怎么处理？" },
            bins: [
              { id: "exact", label: { en: "Keep exactly", zh: "原样保留" }, tone: "human" },
              { id: "summary", label: { en: "Summarise", zh: "写进摘要" }, tone: "data" },
              { id: "drop", label: { en: "Drop", zh: "移除" }, tone: "neutral" },
            ],
            items: [
              { label: { en: "“Never spend more than 5,000 USD.”", zh: "“总共不能超过 5000 美元。”" }, bin: "exact", icon: "money", why: { en: "A limit that is reworded can become a suggestion.", zh: "限制一旦被改写，就可能变成“建议”。" } },
              { label: { en: "Full text of a hotel page read 30 steps ago", zh: "30 步之前看过的酒店页面全文" }, bin: "drop", icon: "globe", why: { en: "It is long, it may be out of date, and it can be opened again.", zh: "内容很长，可能已经过时，需要时还能再打开。" } },
              { label: { en: "A long discussion that ended in choosing Kyoto over Nara", zh: "一长段讨论，最后决定去京都，不去奈良" }, bin: "summary", icon: "chats", why: { en: "Keep the choice and the reason. The back and forth can go.", zh: "留下结论和理由，来回讨论的过程可以去掉。" } },
              { label: { en: "Booking number JX-88213", zh: "预订号 JX-88213" }, bin: "exact", icon: "key", why: { en: "One wrong character makes it useless.", zh: "错一个字符就会失效。" } },
              { label: { en: "A failed page load that worked on the second try", zh: "一次加载失败，第二次就成功了" }, bin: "drop", icon: "wrong", why: { en: "The problem is over and teaches nothing for later.", zh: "问题已经过去，对后面也没有帮助。" } },
            ],
          },
        },
        { type: "p", text: { en: "**Long-term memories need care too.** Suppose memory says “the user is vegetarian”, and today you say you eat fish again. The agent should edit that entry. If it only adds a second one, a later chat may load either. The memory lesson shows [how to decide when new and old disagree](/learn/memory#when-memories-conflict).", zh: "**长期记忆也需要维护。** 假设记忆里写着“用户吃素”，今天你说又开始吃鱼了。agent 应该修改那一条。如果只是再加一条，以后的对话可能载入其中任何一条。具体如何判断，见记忆一课的[新信息与旧记忆冲突时](/learn/memory#when-memories-conflict)。" } },
        {
          type: "table",
          head: [{ en: "Kind of memory", zh: "记忆类型" }, { en: "How to keep it accurate", zh: "怎样保持准确" }],
          rows: [
            [{ en: "Changes often (prices, opening hours)", zh: "经常变（价格、营业时间）" }, { en: "Do not save it, or save where to look it up", zh: "不保存，或只保存查询的位置" }],
            [{ en: "True until a date (this trip's plan)", zh: "到某天为止有效（这次的行程）" }, { en: "Save an end date and delete it afterwards", zh: "写上截止日期，过后删除" }],
            [{ en: "Can be checked (a file path, a setting)", zh: "可以核对（文件路径、某项设置）" }, { en: "Check it again before acting on it", zh: "使用之前重新核对" }],
            [{ en: "Contradicted by the user", zh: "和用户的新说法冲突" }, { en: "Replace the old entry at once", zh: "立刻替换旧条目" }],
          ],
        },
      ],
    },
  ],
  tools: [
    { name: "Claude API compaction", brand: "claude", url: "https://platform.claude.com/docs/en/build-with-claude/compaction", text: { en: "The API writes the summary for you, either when you ask or at a size you set (beta).", zh: "由 API 替你写摘要，可以在你要求时进行，也可以在达到设定大小时自动进行（测试版）。" } },
    { name: "Claude Code", brand: "claude-code", url: "https://code.claude.com/docs/en/context-window", text: { en: "It compacts by itself when a session gets long. `/compact` does it now and accepts a focus. `/clear` starts fresh for a new task.", zh: "会话变长时会自动压缩。`/compact` 可以立即压缩，还能指定重点；`/clear` 清空对话，适合换新任务时用。" } },
  ],
  quiz: [
    { q: { en: "The window is filling up. What is usually the safest thing to remove first?", zh: "窗口快满了，通常先移除什么最稳妥？" }, options: [{ en: "The user's first message", zh: "用户的第一条消息" }, { en: "The system instructions", zh: "系统说明" }, { en: "Old tool results that can be fetched again", zh: "可以重新获取的旧工具结果" }], answer: 2, miss: { 0: { en: "It usually states the goal. Without it, the agent may drift.", zh: "第一条消息通常写着目标，删掉之后，agent 可能会偏离任务。" }, 1: { en: "They hold the rules for the whole run and take up a fixed, small space.", zh: "系统说明是整次运行都要遵守的规则，而且占用的空间小而固定。" } }, why: { en: "They take the most space, and nothing is lost for good. The first message often holds the goal.", zh: "它们占用的空间最多，而且需要时可以重新获取。第一条消息里往往写着目标。" } },
    { q: { en: "After an old tool result is cleared, the agent no longer knows that it opened that page.", zh: "清除一条旧的工具结果之后，agent 就不再知道自己打开过那个页面。" }, answer: false, why: { en: "Only the result is removed. The request that fetched the page stays, with a short mark where the result was.", zh: "移除的只是结果。当初的请求仍然保留，结果的位置也留有简短标记。" } },
    { q: { en: "An agent is moving your website to a new server, and its conversation is about to be compacted. Which items should be kept word for word?", zh: "一个 agent 正在把你的网站迁移到新服务器，对话即将压缩。哪些内容应该原样保留？" }, options: [{ en: "A log file that can be opened again", zh: "一份可以再次打开的日志" }, { en: "The file path of the backup", zh: "备份文件的路径" }, { en: "A failed connection that worked on the second try", zh: "一次失败的连接，第二次就成功了" }, { en: "Your rule “do not delete the old site”", zh: "你的要求：“不要删除旧网站”" }], answer: [1, 3], miss: { 0: { en: "Its path is enough. The agent can open the file again.", zh: "记下路径就够了，需要时可以重新打开。" }, 2: { en: "The problem is solved, so the details no longer affect the next steps.", zh: "问题已经解决，这些细节不会影响接下来的步骤。" } }, why: { en: "A path cannot be guessed, and a reworded limit can become a suggestion. The log is long, but it can be opened again when it is needed.", zh: "路径无法猜测，限制一旦被改写就可能变成建议。日志虽然内容多，需要时还能再打开。" } },
    { q: { en: "After compaction, the agent books a hotel without asking. What most likely went wrong?", zh: "压缩之后，agent 没有询问你就预订了酒店。最可能的原因是什么？" }, options: [{ en: "The summary left out your rule, and no code enforced it", zh: "摘要漏掉了你的要求，也没有代码强制执行" }, { en: "The harness cleared the old hotel pages too early", zh: "harness 过早清除了旧的酒店页面" }, { en: "The notes file held too many exact prices", zh: "笔记文件里保存了太多准确价格" }], answer: 0, miss: { 1: { en: "Those pages held hotel details. Your rule about asking first was somewhere else.", zh: "那些页面里是酒店信息，而“先询问你”的要求写在别处。" }, 2: { en: "Exact prices do no harm here. Think about what is missing.", zh: "保存准确价格并没有坏处。想一想，缺少的是什么？" } }, why: { en: "A rule kept only in the conversation can disappear. Keep it exact, and put a check on the booking tool.", zh: "只存在于对话里的规则可能会丢失。要原样保留它，并在预订工具上加一道检查。" } },
  ],
  sources: [
    { label: "Claude docs: Compaction", url: "https://platform.claude.com/docs/en/build-with-claude/compaction" },
    { label: "Claude docs: Context editing", url: "https://platform.claude.com/docs/en/build-with-claude/context-editing" },
    { label: "Claude Code: Explore the context window", url: "https://code.claude.com/docs/en/context-window" },
    { label: "Anthropic: Effective context engineering for AI agents", url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents" },
  ],
};
