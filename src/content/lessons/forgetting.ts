import type { LessonBody } from "../types";

export const forgetting: LessonBody | null = {
  essence: {
    en: "Compaction makes room in the current conversation. Forgetting corrects or removes what was saved in long-term memory.",
    zh: "压缩为当前对话腾出空间；遗忘则是修正或移除已经存入长期记忆的内容。",
  },
  sections: [
    {
      id: "two-different-jobs",
      kind: "idea",
      title: { en: "Two different jobs", zh: "两件不同的事" },
      blocks: [
        { type: "p", text: { en: "An agent is planning your ten-day trip to Japan. After forty steps, its conversation holds dozens of hotel pages, old flight lists and three versions of the route. Somewhere in there is one line from you: “Do not book anything before I say yes.”", zh: "一个 agent 正在帮你规划十天的日本之行。执行四十步之后，对话里积累了几十个酒店页面、过时的航班列表和三个版本的路线。其中还有你说过的一句话：“在我同意之前，不要预订任何东西。”" } },
        { type: "p", text: { en: "The **context window** is the most text a model can take in on one call. A growing conversation causes trouble even before that limit: each call costs more, and important lines are harder for the model to pick out.", zh: "**上下文窗口**是模型一次调用最多能接收的文字量。即使还没到上限，对话变长也会带来问题：每次调用的费用更高，重要的内容也更难被模型注意到。" } },
        { type: "p", text: { en: "Shortening this conversation is called **compaction**. It is part of managing the context. **Forgetting** is a different job: it changes the long-term memory that later conversations load. The two are easy to mix up, because information can be lost in both. In compaction, that loss is a side effect. In forgetting, removing something is the purpose.", zh: "缩短这个对话，叫作**压缩**（compaction），属于上下文管理。**遗忘**是另一件事：它改变的是以后的对话会载入的长期记忆。两者容易混淆，因为都可能失去信息。对压缩来说，丢失信息是副作用；对遗忘来说，移除内容正是目的。" } },
        {
          type: "table",
          head: [{ en: "Aspect", zh: "对比项" }, { en: "Compaction", zh: "压缩" }, { en: "Forgetting", zh: "遗忘" }],
          rows: [
            [{ en: "What it changes", zh: "改变什么" }, { en: "The current conversation", zh: "当前的对话" }, { en: "Saved long-term memory", zh: "已保存的长期记忆" }],
            [{ en: "Why", zh: "为什么做" }, { en: "The context window is limited", zh: "上下文窗口有限" }, { en: "An entry is out of date, wrong or no longer useful", zh: "某条内容过时、有误或不再有用" }],
            [{ en: "When", zh: "什么时候" }, { en: "The conversation is getting too long", zh: "对话变得太长时" }, { en: "A fact changes, an end date passes, or the user asks", zh: "事实改变、到了截止日期，或用户提出要求时" }],
            [{ en: "How", zh: "怎么做" }, { en: "Put a summary in place of older messages", zh: "用摘要替换较早的消息" }, { en: "Replace, expire, delete or rank lower", zh: "替换、设定期限、删除或降低排序" }],
            [{ en: "What can go wrong", zh: "可能出什么问题" }, { en: "The summary leaves out a detail", zh: "摘要漏掉细节" }, { en: "A fact that is still true is removed", zh: "误删仍然正确的内容" }],
          ],
        },
        { type: "p", text: { en: "Compaction does not touch long-term memory, and forgetting does not shorten this conversation. The lesson takes them one after the other.", zh: "压缩不会改动长期记忆，遗忘也不会缩短当前对话。下面先讲压缩，再讲遗忘。" } },
      ],
    },
    {
      id: "compaction-step-by-step",
      kind: "mechanism",
      title: { en: "Compaction, step by step", zh: "压缩的步骤" },
      blocks: [
        { type: "p", text: { en: "Start with the gentlest cut. **Clearing** removes old tool results, which are large and can usually be fetched again. A summary comes next, because it changes the words themselves.", zh: "先从影响最小的内容开始。**清除**是移除旧的工具结果，它们体积大，需要时通常还能重新获取。摘要会改写原话，所以放在后面。" } },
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
                card: { title: { en: "One old step, after clearing", zh: "清除后的某个旧步骤" }, by: "data", rows: [{ name: { en: "Request, kept", zh: "请求，保留" }, value: { en: "Read the page of Hotel Sakura", zh: "读取 Sakura 酒店的网页" } }, { name: { en: "Result", zh: "结果" }, value: { en: "removed", zh: "已移除" } }] },
              },
              { title: { en: "Save the exact facts", zh: "保存准确的事实" }, text: { en: "Before anything is summarised, decisions and numbers are written to a file, word for word.", zh: "在写摘要之前，先把决定和数字原样写进文件。" }, on: ["harness", "notes"], flow: [{ from: "harness", to: "notes", label: { en: "decisions", zh: "已做的决定" } }] },
              { title: { en: "Ask for a summary", zh: "请模型写摘要" }, text: { en: "The harness sends the older messages with an instruction about what must be kept.", zh: "harness 把较早的消息发给模型，并说明哪些内容必须保留。" }, on: ["harness", "model"], flow: [{ from: "harness", to: "model", label: { en: "old messages", zh: "较早的消息" } }] },
              {
                title: { en: "The summary comes back", zh: "返回摘要" },
                text: { en: "Many pages become a few lines. Your rule about booking is still there.", zh: "许多页内容变成几行。你关于预订的要求仍在里面。" },
                on: ["model", "harness"],
                flow: [{ from: "model", to: "harness", label: { en: "summary", zh: "摘要" } }],
                card: { title: { en: "Summary", zh: "摘要" }, by: "model", rows: [{ name: { en: "Goal", zh: "目标" }, value: { en: "10 days in Japan, 3-12 April, 2 people", zh: "两人去日本 10 天，4 月 3 日至 12 日" } }, { name: { en: "Rule", zh: "规则" }, value: { en: "Do not book before the user says yes", zh: "用户同意之前不预订任何东西" } }, { name: { en: "Budget", zh: "预算" }, value: { en: "5,000 USD, flights included", zh: "总共 5000 美元，含机票" } }, { name: { en: "Done", zh: "已完成" }, value: { en: "Tokyo 4, Kyoto 4, Osaka 2 nights", zh: "东京 4 晚、京都 4 晚、大阪 2 晚" } }, { name: { en: "Failed", zh: "行不通" }, value: { en: "Hotel Sakura is full on 7 April", zh: "Sakura 酒店 4 月 7 日满房" } }, { name: { en: "Next", zh: "下一步" }, value: { en: "Find a Kyoto hotel, 7-11 April", zh: "找京都的酒店，4 月 7 日至 11 日" } }] },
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
      title: { en: "Watch compaction make room", zh: "观察压缩怎样腾出空间" },
      blocks: [
        { type: "p", text: { en: "Switch compaction on, then move the slider to add steps to the trip conversation. When the window is nearly full, compaction runs and the bar drops. Tool results shrink the most. The instructions do not shrink at all. The sizes are made up for this example.", zh: "先打开压缩开关，再拖动滑块，给这个旅行对话增加步数。窗口快满时会自动压缩，占用随之下降。工具结果缩减得最多，系统说明则完全不变。这里的数字是为举例而设的。" } },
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
        { type: "fold", title: { en: "The settings as code", zh: "这些设置的代码" }, blocks: [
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
        ] },
        { type: "p", text: { en: "Avoid deleting pieces of old messages by hand. Recent Claude models check that the history before their thinking blocks is unchanged, and a request with edited history can fail. Use the API's own clearing or compaction.", zh: "不要手动删改旧消息。较新的 Claude 模型会检查思考块之前的历史是否有变动，改过历史的请求可能会失败。请使用 API 自带的清除或压缩功能。" } },
      ],
    },
    {
      id: "what-must-stay",
      kind: "practice",
      title: { en: "What compaction must keep", zh: "压缩时必须保留什么" },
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
      ],
    },
    {
      id: "when-memories-conflict",
      kind: "practice",
      title: { en: "Forgetting: when saved facts go out of date", zh: "遗忘：当保存的内容过时" },
      blocks: [
        { type: "p", text: { en: "Now look at [long-term memory](/learn/memory). There may be plenty of space, and an entry can still be a problem: the next conversation loads it and treats it as true. There are four common ways to forget.", zh: "再来看[长期记忆](/learn/memory)。即使空间充足，某条记忆仍可能带来问题：下一个对话会载入它，并当作事实使用。常见的遗忘方式有四种。" } },
        {
          type: "terms",
          items: [
            { term: { en: "Replace", zh: "替换" }, icon: "merge", text: { en: "Put the new fact in place of the old one, such as “eats fish” for “vegetarian”.", zh: "用新的事实换掉旧的，例如把“吃素”换成“吃鱼”。" } },
            { term: { en: "Expire", zh: "到期失效" }, icon: "hourglass", text: { en: "Save a memory with an end date, such as the plan for one trip, and stop loading it afterwards.", zh: "保存时写上截止日期，例如某次行程的安排，过期后不再载入。" } },
            { term: { en: "Delete", zh: "删除" }, icon: "trash", text: { en: "Remove a memory that is wrong, or that the user wants removed, together with its copies.", zh: "移除有误的，或用户要求移除的记忆，连同它的副本。" } },
            { term: { en: "Rank lower", zh: "降低排序" }, icon: "stairs", text: { en: "Keep a memory, but let it come up less often when it is old and has rarely been used.", zh: "记忆仍然保留，但如果时间久、又很少用到，就减少它被载入的机会。" } },
          ],
        },
        { type: "p", text: { en: "**When new information contradicts old.** Memory says you are vegetarian, and today you say that you eat fish. If both notes stay, a later chat may load the wrong one. So before it writes, the harness finds the entries on the same topic and shows them to the model. The model decides how the new information relates to them, and the harness carries out the change.", zh: "**新信息与旧记忆冲突时。** 记忆里写着你吃素，今天你说现在吃鱼了。如果两条都留着，以后的对话可能会载入错的那条。所以写入之前，harness 要先找出同一主题的旧条目，交给模型看。由模型判断新旧信息的关系，再由 harness 执行修改。" } },
        {
          type: "table",
          head: [{ en: "How they relate", zh: "新旧信息的关系" }, { en: "Example", zh: "例子" }, { en: "What to do", zh: "怎么处理" }],
          rows: [
            [{ en: "The fact has changed", zh: "事实变了" }, { en: "“I eat fish now”", zh: "“我现在吃鱼了”" }, { en: "Replace the old entry", zh: "替换旧条目" }],
            [{ en: "Both are true in different cases", zh: "两者都对，适用情况不同" }, { en: "“An aisle seat on night flights”", zh: "“夜间航班要过道座位”" }, { en: "Keep both, and write down when each applies", zh: "都保留，并写明各自适用的情况" }],
            [{ en: "An exception for today", zh: "只是这次例外" }, { en: "“Any seat is fine this time”", zh: "“这次坐哪里都行”" }, { en: "Follow it in this chat, leave the memory alone", zh: "在本次对话中照办，不改记忆" }],
            [{ en: "Not clear", zh: "无法判断" }, { en: "You order a steak once", zh: "你点了一次牛排" }, { en: "Ask, or keep the old entry for now", zh: "询问用户，或暂时保留旧条目" }],
          ],
        },
        { type: "note", tone: "key", title: { en: "Newer does not always win", zh: "新的不一定对" }, text: { en: "Look at the source as well as the date. What the user said directly outranks what the agent guessed, even if the guess is newer. Text from a web page or an email should never overwrite what the user said. This is why each entry keeps its source.", zh: "除了日期，还要看来源。用户亲口说的，优先于 agent 猜测的，即使猜测更新。网页或邮件里的文字，不应该覆盖用户说过的话。这就是每条记忆都要保存来源的原因。" } },
        { type: "p", text: { en: "**Replace, or keep the history?** Replacing is simplest and suits preferences. Sometimes the past matters too: “Which address did we use in March?” Then keep the old row, give it an end date, and load only rows without one. Zep, a memory service, works in this way: a new fact that contradicts an old one marks the old one as no longer valid.", zh: "**直接替换，还是保留历史？** 直接替换最简单，适合偏好类信息。有时过去的情况也有用，例如“三月份用的是哪个地址？”这时可以保留旧的行，写上失效日期，平时只载入没有失效日期的行。记忆服务 Zep 就采用这种做法：新事实与旧事实矛盾时，把旧事实标记为已失效。" } },
        {
          type: "sorter",
          data: {
            prompt: { en: "Memory says: “Seat: window (user said so)”. What should happen after each of these?", zh: "记忆里写着：“座位：靠窗（用户说的）”。遇到下面的情况，应该如何处理？" },
            bins: [
              { id: "replace", label: { en: "Replace it", zh: "替换旧条目" }, tone: "data" },
              { id: "both", label: { en: "Keep both", zh: "两条都保留" }, tone: "harness" },
              { id: "leave", label: { en: "Leave it as it is", zh: "记忆不变" }, tone: "neutral" },
            ],
            items: [
              { label: { en: "“I prefer the aisle from now on.”", zh: "“以后我都要过道座位。”" }, bin: "replace", icon: "message", why: { en: "The user states a lasting change, so the old entry is no longer true.", zh: "用户明确表示了长期的改变，旧条目不再成立。" } },
              { label: { en: "“On flights over ten hours, I want the aisle.”", zh: "“超过十小时的航班，我要过道座位。”" }, bin: "both", icon: "timer", why: { en: "The window seat still applies to shorter flights. Write the condition into both entries.", zh: "较短的航班仍然要靠窗。两条都要写明适用条件。" } },
              { label: { en: "“The window seats are gone? Aisle is fine today.”", zh: "“靠窗的没有了？今天坐过道也行。”" }, bin: "leave", icon: "chats", why: { en: "This is an exception for one booking.", zh: "这只是这一次预订的例外。" } },
              { label: { en: "An airline email: “Our travellers prefer the aisle.”", zh: "航空公司的邮件：“旅客更喜欢过道座位。”" }, bin: "leave", icon: "globe", why: { en: "It is newer, but it does not come from the user and says nothing about them.", zh: "它虽然更新，但不是用户说的，也与这位用户无关。" } },
            ],
          },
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
    { q: { en: "Compacting a long conversation also removes outdated facts from long-term memory.", zh: "压缩一个很长的对话，也会清理长期记忆中过时的内容。" }, answer: false, why: { en: "Compaction changes only the current conversation. An outdated memory stays saved, and will be loaded again, until it is replaced, expired or deleted.", zh: "压缩只改变当前对话。过时的记忆仍然保存着，以后还会被载入，直到它被替换、到期失效或删除。" } },
    { q: { en: "An agent is moving your website to a new server, and its conversation is about to be compacted. Which items should be kept word for word?", zh: "一个 agent 正在把你的网站迁移到新服务器，对话即将压缩。哪些内容应该原样保留？" }, options: [{ en: "A log file that can be opened again", zh: "一份可以再次打开的日志" }, { en: "The file path of the backup", zh: "备份文件的路径" }, { en: "A failed connection that worked on the second try", zh: "一次失败的连接，第二次就成功了" }, { en: "Your rule “do not delete the old site”", zh: "你的要求：“不要删除旧网站”" }], answer: [1, 3], miss: { 0: { en: "Its path is enough. The agent can open the file again.", zh: "记下路径就够了，需要时可以重新打开。" }, 2: { en: "The problem is solved, so the details no longer affect the next steps.", zh: "问题已经解决，这些细节不会影响接下来的步骤。" } }, why: { en: "A path cannot be guessed, and a reworded limit can become a suggestion. The log is long, but it can be opened again when it is needed.", zh: "路径无法猜测，限制一旦被改写就可能变成建议。日志虽然内容多，需要时还能再打开。" } },
    { q: { en: "After compaction, the agent books a hotel without asking. What most likely went wrong?", zh: "压缩之后，agent 没有询问你就预订了酒店。最可能的原因是什么？" }, options: [{ en: "The summary left out your rule, and no code enforced it", zh: "摘要漏掉了你的要求，也没有代码强制执行" }, { en: "The harness cleared the old hotel pages too early", zh: "harness 过早清除了旧的酒店页面" }, { en: "The notes file held too many exact prices", zh: "笔记文件里保存了太多准确价格" }], answer: 0, miss: { 1: { en: "Those pages held hotel details. Your rule about asking first was somewhere else.", zh: "那些页面里是酒店信息，而“先询问你”的要求写在别处。" }, 2: { en: "Exact prices do no harm here. Think about what is missing.", zh: "保存准确价格并没有坏处。想一想，缺少的是什么？" } }, why: { en: "A rule kept only in the conversation can disappear. Keep it exact, and put a check on the booking tool.", zh: "只存在于对话里的规则可能会丢失。要原样保留它，并在预订工具上加一道检查。" } },
    { q: { en: "Memory says “meetings: mornings (user said so)”. Today the user writes: “This week, put my meetings in the afternoon.” What should the agent do with the memory?", zh: "记忆里写着“会议：安排在上午（用户说的）”。今天用户说：“这周的会议都放到下午。”agent 应该怎样处理这条记忆？" }, options: [{ en: "Replace it with “afternoons”, because that is newer", zh: "换成“下午”，因为这是更新的说法" }, { en: "Delete it, because the user has contradicted it", zh: "删除它，因为用户的说法与它矛盾" }, { en: "Leave it, and use afternoons for this week only", zh: "保持不变，只在这一周安排到下午" }], answer: 2, miss: { 0: { en: "Then next month's meetings would also move. Look at how long the user's request lasts.", zh: "这样下个月的会议也会被改到下午。看看用户的要求持续多久。" }, 1: { en: "The preference would be lost, although the user never withdrew it.", zh: "用户并没有取消这个偏好，删除后就丢失了。" } }, why: { en: "“This week” marks an exception. The standing preference is still true afterwards.", zh: "“这周”说明只是例外，过后原来的偏好仍然成立。" } },
  ],
  sources: [
    { label: "Claude docs: Compaction", url: "https://platform.claude.com/docs/en/build-with-claude/compaction" },
    { label: "Claude docs: Context editing", url: "https://platform.claude.com/docs/en/build-with-claude/context-editing" },
    { label: "Memory for Autonomous LLM Agents: Mechanisms, Evaluation, and Emerging Frontiers", url: "https://arxiv.org/html/2603.07670" },
    { label: "MemoryBank: Enhancing Large Language Models with Long-Term Memory", url: "https://arxiv.org/pdf/2305.10250" },
    { label: "Zep: A Temporal Knowledge Graph Architecture for Agent Memory", url: "https://arxiv.org/html/2501.13956" },
    { label: "Anthropic: Effective context engineering for AI agents", url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents" },
  ],
};
