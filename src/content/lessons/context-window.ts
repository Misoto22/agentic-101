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
          type: "reread",
          data: {
            title: { en: "Planning three days in Kyoto", zh: "安排京都三日游" },
            pieces: [
              { label: { en: "Tool list", zh: "工具清单" }, k: 1.2, tone: "neutral", call: 1 },
              { label: { en: "Instructions", zh: "说明" }, k: 0.6, tone: "harness", call: 1 },
              { label: { en: "You: 3 days, $900, vegetarian", zh: "你：玩三天，900 美元，吃素" }, k: 0.03, tone: "human", call: 1, mine: true },
              { label: { en: "Search result: 40 hotels", zh: "搜索结果：40 家酒店" }, k: 8, tone: "tool", call: 2 },
              { label: { en: "60 restaurant reviews", zh: "60 条餐厅评价" }, k: 12, tone: "tool", call: 3 },
              { label: { en: "Train times", zh: "列车时刻" }, k: 5, tone: "tool", call: 4 },
            ],
            steps: [
              { title: { en: "Call 1", zh: "第 1 次调用" }, text: { en: "The model reads from top to bottom: the tool list, the instructions and your message. It asks for a hotel search.", zh: "模型从头读到尾：工具清单、说明和你的消息。读完后，它请求搜索酒店。" }, call: 1 },
              { title: { en: "Call 2 contains call 1", zh: "第 2 次包含第 1 次" }, text: { en: "Forty hotels join the pile. The model starts at the top again, because it kept nothing from call 1.", zh: "这一摞里多了 40 家酒店。模型又从第一行读起，因为第 1 次读过的内容它一点都没留下。" }, call: 2 },
              { title: { en: "Reviews come in", zh: "加入餐厅评价" }, text: { en: "Now 60 restaurant reviews are added. Everything before them is read a third time.", zh: "这次加入 60 条餐厅评价，前面的内容被读了第三遍。" }, call: 3 },
              { title: { en: "The reading adds up", zh: "阅读量越积越多" }, text: { en: "The pile holds about 27k tokens. Over four calls the model has read more than twice that.", zh: "这一摞大约有 27k token，而四次调用加起来，模型读过的是它的两倍多。" }, call: 4 },
              { title: { en: "Where is “vegetarian”?", zh: "“吃素”在哪里？" }, text: { en: "It never left the pile. Your request stayed the same size while everything around it grew, so it is now easy to overlook.", zh: "它一直都在。你的要求长度没变，周围的内容却越来越多，所以现在很容易被忽略。" }, call: 4, find: true },
            ],
          },
        },
        { type: "note", tone: "example", title: { en: "What if the API stores the history?", zh: "由 API 保存对话记录的情况" }, text: { en: "Some APIs can keep the conversation on their server, so your program sends only the new messages. Claude offers this in beta as message threads. The model still reads the full conversation on each call, and it still counts toward the window.", zh: "有的 API 可以在服务器上保存对话，你的程序只需发送新消息。Claude 的 message threads（测试版）就是这样。但每次调用时，模型读的仍是完整的对话，同样占用窗口。" } },
      ],
    },
    {
      id: "watch-it-fill",
      kind: "example",
      title: { en: "Why the window fills up", zh: "窗口为什么会满" },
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
              { id: "messages", label: { en: "Your messages", zh: "你的消息" }, tone: "human", base: 0.5, perTurn: 0.2 },
              { id: "replies", label: { en: "Model replies", zh: "模型的回复" }, tone: "model", base: 0, perTurn: 0.8 },
              { id: "results", label: { en: "Tool results", zh: "工具结果" }, tone: "tool", base: 0, perTurn: 5 },
            ],
          },
        },
        { type: "p", text: { en: "Tool results take most of the space: one search or one opened file can be longer than everything you typed. How to make room again is the subject of [Compaction and forgetting](/learn/forgetting).", zh: "占用空间最多的是工具结果：一次搜索或一个打开的文件，就可能比你输入的所有文字还长。怎样重新腾出空间，见[压缩与遗忘](/learn/forgetting)一课。" } },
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
        { type: "p", text: { en: "The first technique is often the easiest win, because you change only your own tool. Watch one search result shrink.", zh: "第一种往往最容易见效，因为只需要改你自己的工具。看看一次搜索结果怎样变小。" } },
        {
          type: "chart",
          data: {
            title: { en: "Forty hotels, or five?", zh: "返回四十家，还是五家？" },
            note: { en: "Token counts are examples.", zh: "token 数量仅为示意。" },
            rows: [{ label: { en: "All 40 records", zh: "全部 40 条记录" }, sub: { en: "photos, reviews, rules, prices", zh: "图片、评价、规则、价格" }, tone: "tool" }, { label: { en: "14 within the budget", zh: "预算内的 14 家" }, sub: { en: "still every detail", zh: "仍带全部细节" }, tone: "tool" }, { label: { en: "Best 5 in full", zh: "最合适的 5 家，完整记录" }, tone: "tool" }, { label: { en: "Best 5: name, price, link", zh: "最合适的 5 家：名称、价格、链接" }, tone: "tool" }],
            steps: [
              { title: { en: "Everything goes in", zh: "全部放入" }, text: { en: "The hotel search returns 40 long records. The model reads them on this call and on every call after it.", zh: "酒店搜索返回 40 条很长的记录。模型这次要读，之后每次调用都要再读。" }, axis: { en: "Size of the tool result, in tokens", zh: "工具结果的大小，单位 token" }, max: 8000, bars: [{ to: 8000, shown: { en: "8,000", zh: "8,000" }, mark: "bad" }, null, null, null] },
              { title: { en: "Drop what cannot win", zh: "去掉不可能入选的" }, text: { en: "Only 14 hotels cost less than the limit. The tool can check that without a model.", zh: "只有 14 家没有超出预算。这种检查由工具自己完成，用不着模型。" }, axis: { en: "Size of the tool result, in tokens", zh: "工具结果的大小，单位 token" }, max: 8000, bars: [{ to: 8000, shown: { en: "8,000", zh: "8,000" }, mark: "bad" }, { to: 2800, shown: { en: "2,800", zh: "2,800" } }, null, null] },
              { title: { en: "Keep the best five", zh: "只留最好的五家" }, text: { en: "Sort by rating and keep five. Add the total, so that the model knows there is more.", zh: "按评分排序，留下五家，再附上总数，让模型知道还有其他选择。" }, axis: { en: "Size of the tool result, in tokens", zh: "工具结果的大小，单位 token" }, max: 8000, bars: [{ to: 8000, shown: { en: "8,000", zh: "8,000" }, mark: "bad" }, { to: 2800, shown: { en: "2,800", zh: "2,800" } }, { to: 1000, shown: { en: "1,000", zh: "1,000" } }, null] },
              { title: { en: "Send only the useful fields", zh: "只返回有用的信息" }, text: { en: "A name, a price and a link are enough to choose from. The result is 40 times smaller.", zh: "名称、价格和链接就足够用来挑选。结果只有原来的四十分之一。" }, axis: { en: "Size of the tool result, in tokens", zh: "工具结果的大小，单位 token" }, max: 8000, bars: [{ to: 8000, shown: { en: "8,000", zh: "8,000" }, mark: "bad" }, { to: 2800, shown: { en: "2,800", zh: "2,800" } }, { to: 1000, shown: { en: "1,000", zh: "1,000" } }, { to: 200, shown: { en: "200", zh: "200" }, mark: "good" }] },
            ],
          },
        },
        { type: "fold", title: { en: "The same tool as code", zh: "这个工具的代码" }, blocks: [
          {
            type: "code",
            lang: "python",
            title: { en: "A tool that returns only what is needed", zh: "只返回必要内容的工具" },
            code: 'def search_hotels(city, max_price, limit=5):\n    hotels = hotel_api.search(city)          # 40 long records\n    fits = [h for h in hotels if h["price"] <= max_price]\n    fits.sort(key=lambda h: h["rating"], reverse=True)\n    return {\n        "total_matches": len(fits),          # tells the model there is more\n        "hotels": [\n            {"id": h["id"], "name": h["name"], "price": h["price"]}\n            for h in fits[:limit]\n        ],\n    }',
          },
        ] },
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
