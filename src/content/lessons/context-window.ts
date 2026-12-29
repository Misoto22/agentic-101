import type { LessonBody } from "../types";

export const contextWindow: LessonBody | null = {
  essence: {
    en: "On each call the model knows its training and the text in front of it. The harness chooses that text.",
    zh: "每次调用时，模型能依靠的只有训练中学到的东西和眼前的文字，而眼前放哪些文字，由 harness 决定。",
  },
  sections: [
    {
      id: "the-desk",
      kind: "idea",
      title: { en: "A desk of limited size", zh: "一张大小有限的书桌" },
      blocks: [
        { type: "p", text: { en: "You ask an agent to plan a trip: “Three days in Kyoto in April, budget $900, and I am vegetarian.” Ten minutes later it suggests a famous beef restaurant. Did it forget? For the model, the question is simpler: was the word “vegetarian” in the text it read this time, and was it easy to notice?", zh: "你让 agent 安排旅行：“四月去京都玩三天，预算 900 美元，我吃素。”十分钟后，它却推荐了一家有名的牛肉店。它忘记了吗？对模型来说，问题更简单：这次发给它的文字里有没有“吃素”两个字？如果有，够不够显眼？" } },
        {
          type: "terms",
          items: [
            { term: { en: "Context", zh: "上下文" }, icon: "stack", text: { en: "Everything the model reads in one call. Picture the papers on a desk.", zh: "模型在一次调用里读到的全部内容，可以想成摊在书桌上的纸。" } },
            { term: { en: "Context window", zh: "上下文窗口" }, icon: "ruler", text: { en: "The most tokens the context can hold, counting the answer as well. If the context is paper on a desk, this is the size of the desk. Each model has its own limit.", zh: "上下文最多能放下多少 token，模型写出的回答也算在内。如果上下文是书桌上的纸，它就是书桌的大小。每个模型的上限不同。" } },
            { term: { en: "Context engineering", zh: "上下文工程" }, icon: "funnel", text: { en: "Deciding what the model sees in each call: what goes into the context, what is stored until needed, and what is thrown away.", zh: "决定每次调用给模型看什么：哪些内容放进上下文，哪些先存着、用到再取，哪些直接丢掉。" } },
          ],
        },
      ],
    },
    {
      id: "sent-again",
      kind: "mechanism",
      title: { en: "Everything is read again, every time", zh: "每次调用都从头读取" },
      blocks: [
        { type: "p", text: { en: "The model [keeps nothing between calls](/learn/how-a-model-works). So the harness holds the conversation, adds the newest part, and gives the model the whole thing again.", zh: "模型[两次调用之间什么都不留](/learn/how-a-model-works)。所以由 harness 保存对话，加上最新的内容，再把整份交给模型。" } },
        {
          type: "scene",
          scene: {
            title: { en: "Two turns of planning a trip", zh: "安排旅行的前两轮" },
            cols: 3,
            rows: 2,
            nodes: [
              { id: "you", label: { en: "You", zh: "你" }, icon: "user", tone: "human", col: 1, row: 1 },
              { id: "harness", label: { en: "Harness", zh: "Harness" }, icon: "harness", tone: "harness", col: 2, row: 1 },
              { id: "model", label: { en: "Model", zh: "模型" }, icon: "brain", tone: "model", col: 3, row: 1 },
              { id: "history", label: { en: "History", zh: "对话记录" }, icon: "chats", tone: "data", col: 1, row: 2 },
              { id: "hotels", label: { en: "Hotel search", zh: "酒店搜索" }, icon: "search", tone: "tool", col: 2, row: 2 },
            ],
            edges: [["you", "harness"], ["harness", "model"], ["harness", "history"], ["harness", "hotels"]],
            steps: [
              { title: { en: "You ask", zh: "你提出要求" }, text: { en: "The harness stores your message in the history.", zh: "harness 把这句话存进对话记录。" }, on: ["you", "harness", "history"], flow: [{ from: "you", to: "harness", label: { en: "“3 days, Kyoto”", zh: "“京都三天”" } }, { from: "harness", to: "history", label: { en: "save", zh: "保存" } }] },
              {
                title: { en: "Call 1", zh: "第 1 次调用" },
                text: { en: "The model gets the instructions, the tool list and your message.", zh: "模型收到说明、工具清单和你的消息。" },
                on: ["harness", "model"],
                flow: [{ from: "harness", to: "model", label: { en: "3 parts", zh: "3 部分" } }],
                panel: { title: { en: "Context of call 1", zh: "第 1 次的上下文" }, code: { en: "[tools]     search_hotels, search_trains\n[system]    You plan trips. Respect the budget.\n[user]      3 days in Kyoto in April, $900,\n            I am vegetarian", zh: "[工具]   search_hotels, search_trains\n[说明]   你负责安排旅行，注意预算。\n[用户]   四月去京都三天，900 美元，我吃素" } },
              },
              { title: { en: "The model asks for a search", zh: "模型请求搜索" }, text: { en: "The harness runs it. Forty hotels come back as one long text.", zh: "harness 执行搜索，返回四十家酒店，是很长的一段文字。" }, on: ["model", "harness", "hotels"], flow: [{ from: "model", to: "harness", label: { en: "search hotels", zh: "搜酒店" } }, { from: "hotels", to: "harness", label: { en: "40 hotels", zh: "40 家酒店" } }] },
              {
                title: { en: "Call 2 contains call 1", zh: "第 2 次包含第 1 次" },
                text: { en: "The earlier parts are there again, followed by the model’s own request and the result. The search result now takes most of the space.", zh: "前面的内容原样重复，后面加上模型自己的请求和搜索结果。此时占用空间最多的是搜索结果。" },
                on: ["harness", "model", "history"],
                flow: [{ from: "history", to: "harness", label: { en: "full history", zh: "完整记录" } }, { from: "harness", to: "model", label: { en: "5 parts", zh: "5 部分" } }],
                panel: { title: { en: "Context of call 2", zh: "第 2 次的上下文" }, code: { en: "[tools]     (same)\n[system]    (same)\n[user]      (same) ... I am vegetarian\n[assistant] search_hotels(city=\"Kyoto\")   NEW\n[result]    1. Hotel Kamo ... 40. ...     NEW", zh: "[工具]   （同上）\n[说明]   （同上）\n[用户]   （同上）……我吃素\n[模型]   search_hotels(city=\"Kyoto\")   新增\n[结果]   1. Hotel Kamo …… 40. ……      新增" } },
              },
              { title: { en: "And so on", zh: "此后每轮如此" }, text: { en: "Every turn adds a request and a result. Your three wishes stay the same size while the pile around them grows.", zh: "每一轮都会增加一个请求和一份结果。你最初的三个要求长度不变，周围的内容却越来越多。" }, on: ["harness", "model", "history"] },
            ],
          },
        },
        { type: "note", tone: "example", title: { en: "What if the API stores the history?", zh: "由 API 保存对话记录的情况" }, text: { en: "Some APIs can keep the conversation on their server, so your program sends only the new messages. Claude offers this in beta as message threads. The model still reads the full conversation on each call, and it still counts toward the window.", zh: "有的 API 可以在服务器上保存对话，你的程序只需发送新消息。Claude 的 message threads（测试版）就是这样。但每次调用时，模型读的仍是完整的对话，同样占用窗口。" } },
      ],
    },
    {
      id: "watch-it-fill",
      kind: "example",
      title: { en: "Watch the window fill up", zh: "窗口怎样被填满" },
      blocks: [
        { type: "p", text: { en: "Add turns and see which part grows fastest. The window here is set to 100,000 tokens so that it fills quickly. Many current models allow far more, and the pattern is the same. The sizes are examples.", zh: "逐轮增加对话，观察哪一部分增长最快。为了尽快看到效果，这里把窗口设成 10 万 token。现在很多模型的上限大得多，但规律一样。各部分的大小只是示例。" } },
        {
          type: "context",
          data: {
            limit: 100, // thousands of tokens
            segments: [
              { id: "system", label: { en: "Instructions", zh: "说明" }, tone: "harness", base: 3, perTurn: 0 },
              { id: "tools", label: { en: "Tool list", zh: "工具清单" }, tone: "neutral", base: 7, perTurn: 0 },
              { id: "memory", label: { en: "Saved notes", zh: "存下的笔记" }, tone: "data", base: 1, perTurn: 0 },
              { id: "messages", label: { en: "Your messages", zh: "你的消息" }, tone: "human", base: 0.5, perTurn: 0.2, compactTo: 0.5 },
              { id: "replies", label: { en: "Model replies", zh: "模型的回复" }, tone: "model", base: 0, perTurn: 0.8, compactTo: 1 },
              { id: "results", label: { en: "Tool results", zh: "工具结果" }, tone: "tool", base: 0, perTurn: 5, compactTo: 3 },
            ],
          },
        },
        { type: "p", text: { en: "Tool results take most of the space: one search or one opened file can be longer than everything you typed. Compacting replaces old turns with a short summary. It frees space, and some details are lost, which is the subject of [Forgetting](/learn/forgetting).", zh: "占用空间最多的是工具结果：一次搜索或一个打开的文件，就可能比你输入的所有文字还长。压缩（compact）用一段简短的摘要替换旧的对话，可以释放空间，但会丢失一些细节。[遗忘](/learn/forgetting)一课专门讲这件事。" } },
        { type: "p", text: { en: "Two different problems appear as the window fills:", zh: "随着窗口逐渐填满，会出现两个不同的问题：" } },
        {
          type: "table",
          head: [{ en: "Problem", zh: "问题" }, { en: "When", zh: "什么时候出现" }, { en: "What you see", zh: "你会看到什么" }],
          rows: [
            [{ en: "Hard limit", zh: "硬上限" }, { en: "The text no longer fits", zh: "内容放不下了" }, { en: "The call is refused, or the answer is cut off", zh: "调用被拒绝，或者回答写到一半被截断" }],
            [{ en: "Quality loss, often called **context rot**", zh: "质量下降，常叫 **context rot**" }, { en: "Gradually, well before the limit", zh: "逐渐出现，远不用等到上限" }, { en: "The model misses details that are really there, such as “vegetarian”", zh: "内容明明还在，模型却漏看了，比如“吃素”" }],
          ],
        },
        { type: "p", text: { en: "A larger window moves the first problem further away. The second one remains, so a big window is still worth keeping tidy.", zh: "窗口变大，第一个问题会来得更晚，第二个问题依然存在。所以窗口再大，也应该保持内容精简。" } },
      ],
    },
    {
      id: "choose-what-goes-in",
      kind: "practice",
      title: { en: "Choose what goes in", zh: "选择放入的内容" },
      blocks: [
        { type: "p", text: { en: "For each piece of text, ask: would the next decision get worse without it? If the answer is no, leave it out or make it easy to fetch later.", zh: "对每一段内容都可以问：没有它，下一步的决定会变差吗？如果不会，就不放入，或者留下线索，需要时再取。" } },
        {
          type: "table",
          head: [{ en: "Technique", zh: "做法" }, { en: "In the trip example", zh: "在旅行的例子中" }],
          rows: [
            [{ en: "Return less from tools", zh: "减少工具返回的内容" }, { en: "Give the five best hotels with name, price and link. Leave out the other 35.", zh: "只返回最合适的五家，带上名称、价格和链接，省略另外 35 家" }],
            [{ en: "Fetch when needed", zh: "用到时再取" }, { en: "Keep the path of the travel guide, and read only the Kyoto page", zh: "上下文里只放旅行指南的路径，需要时只读京都那一页" }],
            [{ en: "Keep key facts in one place", zh: "把关键事实放在固定位置" }, { en: "A short list: April, $900, vegetarian. The harness adds it on every call.", zh: "一份短清单：四月、900 美元、吃素。harness 每次都带上它" }],
            [{ en: "Remove finished work", zh: "清除已经用完的内容" }, { en: "After the hotel is booked, drop the search results and keep the booking number", zh: "酒店订好后，删掉搜索结果，只留预订号" }],
            [{ en: "Use a separate window", zh: "另开一个窗口" }, { en: "Send [a subagent](/learn/subagents) to read 60 restaurant reviews and return three names", zh: "由一个[子 agent](/learn/subagents) 读 60 条餐厅评价，只返回三家店名" }],
          ],
        },
        { type: "p", text: { en: "The first technique is often the easiest win. It is a few lines in your own tool:", zh: "第一种往往最容易见效，只要在你自己的工具里改几行：" } },
        {
          type: "code",
          lang: "python",
          title: { en: "A tool that returns only what is needed", zh: "只返回必要内容的工具" },
          code: 'def search_hotels(city, max_price, limit=5):\n    hotels = hotel_api.search(city)          # 40 long records\n    fits = [h for h in hotels if h["price"] <= max_price]\n    fits.sort(key=lambda h: h["rating"], reverse=True)\n    return {\n        "total_matches": len(fits),          # tells the model there is more\n        "hotels": [\n            {"id": h["id"], "name": h["name"], "price": h["price"]}\n            for h in fits[:limit]\n        ],\n    }',
        },
        { type: "note", tone: "key", title: { en: "First question when an agent goes wrong", zh: "Agent 出错时首先检查上下文" }, text: { en: "Print the exact context of the failing call and read it as if you were the model. Very often the needed fact is missing, buried or contradicted.", zh: "把出错那次调用的上下文原样打印出来，从模型的角度读一遍。很多时候，需要的事实并不在其中，或者被其他内容淹没，或者前后矛盾。" } },
      ],
    },
  ],
  tools: [
    { name: "Claude Code /context", brand: "claude-code", url: "https://code.claude.com/docs/en/context-window", text: { en: "Shows what is using the window in your current session. The page has a step-by-step simulation.", zh: "显示当前会话里窗口被什么占用。这个页面还有一步步的模拟演示。" } },
    { name: "Token counting API", brand: "claude", url: "https://platform.claude.com/docs/en/build-with-claude/token-counting", text: { en: "Measures a request before you send it, so your harness can shorten it in time.", zh: "在发送前测量请求的大小，让 harness 能及时精简。" } },
  ],
  quiz: [
    { q: { en: "Which change usually frees the most space in an agent that searches a lot?", zh: "对一个经常搜索的 agent，哪种改动通常最节省空间？" }, options: [{ en: "Shorter user messages", zh: "缩短用户的消息" }, { en: "Shorter system instructions", zh: "缩短系统说明" }, { en: "Smaller tool results", zh: "缩小工具返回的结果" }], answer: 2, miss: { 0: { en: "User messages are usually short, so there is little to save.", zh: "用户的消息通常很短，能节省的空间有限。" }, 1: { en: "They are sent on every call, but they do not grow. Something else does.", zh: "系统说明每次都会发送，但长度不变。真正在增长的是另一部分。" } }, why: { en: "Tool results are added on every turn and are usually the longest part. Instructions stay the same size.", zh: "工具结果每轮都会增加，通常也最长。系统说明的大小则一直不变。" } },
    { q: { en: "When an API stores the conversation for you, the model still reads all of it on each call.", zh: "即使由 API 保存对话，模型每次调用时读到的仍是完整的对话。" }, answer: true, why: { en: "Your program uploads less, but the server gives the model the full conversation, which still counts toward the window.", zh: "你的程序上传的内容少了，但服务器仍会把完整对话交给模型，同样占用窗口。" } },
    { q: { en: "At turn 30 an agent ignores a wish from turn 1. The window is only half full. What is a likely cause?", zh: "第 30 轮时，agent 忽略了你在第 1 轮提出的要求，而窗口只用了一半。可能的原因是什么？" }, options: [{ en: "The model deleted the message to save space", zh: "模型为了节省空间删除了那条消息" }, { en: "The wish is still there, but buried under tool results", zh: "要求还在，但被工具结果淹没了" }, { en: "The window reached its hard limit", zh: "窗口已经达到硬上限" }], answer: 1, miss: { 0: { en: "The model cannot delete messages. Only the harness changes the list.", zh: "模型不能删除消息，只有 harness 能改动消息列表。" }, 2: { en: "The window is only half used, so the limit is still far away.", zh: "窗口只用了一半，离上限还很远。" } }, why: { en: "Quality can drop long before the limit. Put key facts in a fixed, short place and trim the results.", zh: "远未达到上限时，质量就可能下降。应该把关键事实放在固定的短清单里，并精简工具结果。" } },
    { q: { en: "The hotel is booked, and the agent now has to find restaurants. What should stay in the context? Select all that apply.", zh: "酒店已经订好，agent 接下来要找餐厅。哪些内容应该留在上下文里？" }, options: [{ en: "The full search results for 40 hotels", zh: "40 家酒店的完整搜索结果" }, { en: "The booking number of the hotel", zh: "酒店的预订号" }, { en: "The budget and the vegetarian diet", zh: "预算和吃素的要求" }, { en: "The full text of the travel guide", zh: "旅行指南的全文" }], answer: [1, 2], miss: { 0: { en: "The hotel is booked. The other 39 results only take up space now.", zh: "酒店已经订好，其余 39 家的结果现在只会占用空间。" }, 3: { en: "A whole book fills the window for the sake of a few pages.", zh: "只为了其中几页，却让整本指南占满窗口。" } }, why: { en: "Key facts and the result of finished work are short and still needed. The guide may be useful later, but its path is enough, and one page can be read when needed.", zh: "关键事实和已完成工作的结果都很短，而且仍然需要。旅行指南以后可能有用，但保留路径就够了，需要时再读其中一页。" } },
  ],
  sources: [
    { label: "Claude docs: Context windows", url: "https://platform.claude.com/docs/en/build-with-claude/context-windows" },
    { label: "Anthropic: Effective context engineering for AI agents", url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents" },
    { label: "Claude Code: Explore the context window", url: "https://code.claude.com/docs/en/context-window" },
    { label: "Claude docs: Message threads", url: "https://platform.claude.com/docs/en/build-with-claude/message-threads" },
  ],
};
