import type { LessonBody } from "../types";

export const apiAndSdk: LessonBody = {
  essence: {
    en: "An API is the list of requests a program accepts from other programs. An SDK is a toolkit that makes those requests easier to write.",
    zh: "API 规定了别的程序可以向它提哪些请求，SDK 是帮你把这些请求写得更省事的工具包。",
  },
  sections: [
    {
      id: "a-counter-for-programs",
      kind: "idea",
      title: { en: "A service counter for programs", zh: "给程序用的服务窗口" },
      blocks: [
        { type: "p", text: { en: "A small tea shop shows “your parcel is in Melbourne” on its website. The shop does not know where the parcel is. The courier does. So the shop's backend asks the courier's backend, and gets an answer in less than a second. No person is involved.", zh: "一家小茶叶店的网站上写着“您的包裹已到墨尔本”。茶叶店自己并不知道包裹在哪儿，快递公司才知道。于是茶叶店的后端去问快递公司的后端，不到一秒就有了答案，中间没有人参与。" } },
        { type: "p", text: { en: "For this to work, the courier has to say which questions it accepts and how to ask them. That agreement is an **API**, short for Application Programming Interface. Think of a service counter with a printed form. You fill in the form correctly, you get your answer. You never walk into the back office.", zh: "要做到这一点，快递公司得先讲明：可以问哪些问题，该怎么问。这套约定就是 **API**，全称 Application Programming Interface，应用程序编程接口。可以把它想成一个服务窗口，窗口上放着固定的表格。表格填对了，就能拿到结果，后面的办公室你不用进，也进不去。" } },
        {
          type: "terms",
          items: [
            { term: { en: "Request", zh: "请求" }, icon: "message", text: { en: "The question one program sends: what it wants, plus any details needed.", zh: "一个程序发出的问题：想要什么，再附上必要的信息。" } },
            { term: { en: "Response", zh: "响应" }, icon: "package", text: { en: "What comes back: a number that says how it went, and usually some data.", zh: "对方返回的内容：一个说明结果的数字，通常还带着数据。" } },
            { term: { en: "Endpoint", zh: "端点（endpoint）" }, icon: "map", text: { en: "The address for one kind of request. A courier may have one for tracking and another for prices.", zh: "某一类请求的专用地址。查包裹是一个地址，查运费是另一个。" } },
            { term: { en: "HTTP", zh: "HTTP" }, icon: "globe", text: { en: "The set of rules browsers and servers use to exchange messages. Most APIs on the internet use it too.", zh: "浏览器和服务器收发消息所用的规则。互联网上的 API 大多也用它。" } },
          ],
        },
        { type: "note", tone: "key", title: { en: "Why it matters with an AI agent", zh: "这和 AI agent 有什么关系" }, text: { en: "When an agent checks your calendar or files a ticket in another service, a program is usually calling that service's API for it. Even the AI model itself is normally reached through an API.", zh: "Agent 帮你查日历、到别的系统里建工单，背后通常是一个程序在替它调用那项服务的 API。就连 AI 模型本身，一般也是通过 API 来用的。" } },
      ],
    },
    {
      id: "there-and-back",
      kind: "mechanism",
      title: { en: "A request goes out and comes back", zh: "一个请求，一去一回" },
      blocks: [
        { type: "p", text: { en: "You ask an agent: “Where is parcel A1042?” Follow the request to an invented courier. Three of the four tries fail, and each time a number says why.", zh: "你问 agent：“包裹 A1042 到哪儿了？”跟着这个请求，去一家虚构的快递公司走一趟。四次里有三次没成，每次都有一个数字说明原因。" } },
        {
          type: "scene",
          scene: {
            title: { en: "“Where is parcel A1042?”", zh: "“包裹 A1042 到哪儿了？”" },
            cols: 3,
            rows: 2,
            nodes: [
              { id: "agent", label: { en: "Agent", zh: "Agent" }, icon: "robot", tone: "harness", col: 1, row: 1 },
              { id: "api", label: { en: "Courier's API", zh: "快递公司的 API" }, icon: "plug", tone: "tool", col: 2, row: 1 },
              { id: "key", label: { en: "Key check", zh: "密钥检查" }, icon: "key", tone: "neutral", col: 2, row: 2 },
              { id: "database", label: { en: "Courier's database", zh: "快递公司的数据库" }, icon: "database", tone: "data", col: 3, row: 1 },
            ],
            edges: [["agent", "api"], ["api", "key"], ["api", "database"]],
            steps: [
              {
                title: { en: "Send the request", zh: "发出请求" },
                text: { en: "`GET` means “give me something”. The rest is the address: parcels, then the parcel number.", zh: "`GET` 的意思是“我要取一样东西”，后面是地址：先是包裹，再是包裹编号。" },
                on: ["agent", "api"],
                flow: [{ from: "agent", to: "api", label: { en: "parcel A1042?", zh: "A1042 在哪儿？" } }],
                panel: { title: { en: "Request 1", zh: "请求 1" }, code: "GET /parcels/A1042\nHost: api.courier.example" },
              },
              {
                title: { en: "No key: 401", zh: "没带密钥：401" },
                text: { en: "The courier does not know who is asking, so it refuses. **401** means “show me who you are”.", zh: "快递公司不知道来问的是谁，所以拒绝了。**401** 的意思是“请先证明你是谁”。" },
                on: ["key", "api", "agent"],
                flow: [{ from: "key", to: "api", label: { en: "no key", zh: "没有密钥" } }, { from: "api", to: "agent", label: { en: "401", zh: "401" } }],
                panel: { title: { en: "Response 1", zh: "响应 1" }, code: { en: '401 Unauthorized\n\n{ "error": "Missing API key" }', zh: '401 Unauthorized\n\n{ "error": "缺少 API 密钥" }' } },
              },
              {
                title: { en: "Ask again with a key", zh: "带上密钥再问" },
                text: { en: "The same question, with one more line that carries the key. This time the check passes.", zh: "问题没变，多了一行，用来放密钥。这次检查通过了。" },
                on: ["agent", "api", "key"],
                flow: [{ from: "agent", to: "api", label: { en: "question + key", zh: "问题 + 密钥" } }, { from: "api", to: "key", label: { en: "is it valid?", zh: "有效吗？" } }],
                panel: { title: { en: "Request 2", zh: "请求 2" }, code: "GET /parcels/A1042\nHost: api.courier.example\nAuthorization: Bearer FAKE-KEY-123" },
              },
              {
                title: { en: "200 and the data", zh: "200，拿到数据" },
                text: { en: "The courier's program looks in its database and answers. **200** means it worked.", zh: "快递公司的程序查了数据库，给出答案。**200** 表示成功。" },
                on: ["database", "api", "agent"],
                flow: [{ from: "database", to: "api", label: { en: "parcel record", zh: "包裹记录" } }, { from: "api", to: "agent", label: { en: "200 + data", zh: "200 + 数据" } }],
                panel: { title: { en: "Response 2", zh: "响应 2" }, code: '200 OK\n\n{\n  "parcel": "A1042",\n  "status": "in_transit",\n  "city": "Melbourne"\n}' },
              },
              {
                title: { en: "Wrong number: 404", zh: "编号写错：404" },
                text: { en: "The agent types the letter O instead of a zero. The key is fine, the question is clear, but there is no such parcel. That is **404**, “not found”.", zh: "Agent 把数字 0 写成了字母 O。密钥没问题，问题也看得懂，只是没有这个包裹。这就是 **404**，“找不到”。" },
                on: ["agent", "api", "database"],
                flow: [{ from: "agent", to: "api", label: { en: "parcel A1O42?", zh: "A1O42 呢？" } }, { from: "database", to: "api", label: { en: "nothing", zh: "查无此件" } }, { from: "api", to: "agent", label: { en: "404", zh: "404" } }],
                panel: { title: { en: "Response 3", zh: "响应 3" }, code: { en: '404 Not Found\n\n{ "error": "No parcel A1O42" }', zh: '404 Not Found\n\n{ "error": "没有包裹 A1O42" }' } },
              },
              {
                title: { en: "Too many asks: 429", zh: "问得太勤：429" },
                text: { en: "The agent asks again and again. **429** means “slow down”. A well-made program waits before it tries again.", zh: "Agent 一遍又一遍地问。**429** 的意思是“慢一点”。写得好的程序会先等一会儿，再重试。" },
                on: ["agent", "api"],
                flow: [{ from: "agent", to: "api", label: { en: "and now?", zh: "现在呢？" } }, { from: "api", to: "agent", label: { en: "429", zh: "429" } }],
                panel: { title: { en: "Response 4", zh: "响应 4" }, code: "429 Too Many Requests\nRetry-After: 30" },
              },
              {
                title: { en: "The agent tells you", zh: "Agent 转告你" },
                text: { en: "The agent already has the answer from the 200 response. It turns the data into a sentence for you.", zh: "答案在那次 200 的响应里已经拿到了。Agent 把数据变成一句话说给你听。" },
                on: ["agent"],
                panel: { title: { en: "What you read", zh: "你看到的回答" }, code: { en: "Your parcel is on its way.\nIt is in Melbourne now.", zh: "包裹正在路上，\n目前在墨尔本。" } },
              },
            ],
          },
        },
        { type: "p", text: { en: "The number is the **status code**. You do not need to learn the list. The first digit tells you who should act.", zh: "这个数字叫**状态码**。不用背，看第一位就知道该由谁来处理。" } },
        {
          type: "table",
          head: [{ en: "Code", zh: "状态码" }, { en: "Meaning", zh: "意思" }, { en: "What to do", zh: "该怎么办" }],
          rows: [
            [{ en: "2xx, such as 200", zh: "2 开头，如 200" }, { en: "It worked", zh: "成功" }, { en: "Use the answer", zh: "直接用结果" }],
            [{ en: "4xx, such as 401, 404, 429", zh: "4 开头，如 401、404、429" }, { en: "The server sees a problem with the request", zh: "服务器认为请求有问题" }, { en: "Change it: key, address, or how often you ask", zh: "改请求：检查密钥、地址，或者放慢频率" }],
            [{ en: "5xx, such as 500", zh: "5 开头，如 500" }, { en: "Something broke on the server's side", zh: "服务器那边出了故障" }, { en: "Try again later, or contact the service", zh: "稍后再试，或者联系对方" }],
          ],
        },
      ],
    },
    {
      id: "reading-json",
      kind: "example",
      title: { en: "Read a piece of JSON", zh: "读懂一段 JSON" },
      blocks: [
        { type: "p", text: { en: "The data in the response was written in **JSON**, a plain text format that programs in almost any language can read. Agents and their tools use it all the time, so it is worth two minutes. Here is a fuller answer from the same courier.", zh: "刚才响应里的数据，用的是 **JSON** 格式。它是纯文本，几乎哪种编程语言写的程序都读得懂。Agent 和它的工具之间也总在用它，值得花两分钟认识一下。下面是同一家快递公司更完整的回答。" } },
        { type: "code", lang: "json", title: { en: "Response body", zh: "响应内容" }, code: `{
  "parcel": "A1042",
  "status": "in_transit",
  "delivered": false,
  "weight_kg": 1.2,
  "stops": ["Sydney", "Melbourne"],
  "receiver": {
    "city": "Hobart",
    "signed_by": null
  }
}` },
        {
          type: "table",
          head: [{ en: "You see", zh: "你看到的" }, { en: "It means", zh: "它的意思" }],
          rows: [
            [{ en: "`{ }`", zh: "`{ }`" }, { en: "One thing with several details. Here, one parcel.", zh: "一样东西和它的各项信息。这里是一个包裹。" }],
            [{ en: "`\"parcel\": \"A1042\"`", zh: "`\"parcel\": \"A1042\"`" }, { en: "A name on the left, its value on the right. Text goes in double quotes.", zh: "左边是名称，右边是值。文字要放在双引号里。" }],
            [{ en: "`false`", zh: "`false`" }, { en: "No. The opposite is `true`.", zh: "否。反过来就是 `true`。" }],
            [{ en: "`1.2`", zh: "`1.2`" }, { en: "A number, so no quotes.", zh: "数字，不加引号。" }],
            [{ en: "`[ ]`", zh: "`[ ]`" }, { en: "A list, in order. The parcel passed through two cities.", zh: "一个有顺序的列表。包裹经过了两座城市。" }],
            [{ en: "`\"receiver\": { }`", zh: "`\"receiver\": { }`" }, { en: "A thing inside a thing. The receiver has details of its own.", zh: "一样东西里面套着另一样。收件人也有自己的信息。" }],
            [{ en: "`null`", zh: "`null`" }, { en: "Empty on purpose. Nobody has signed yet.", zh: "明确表示“没有”。还没有人签收。" }],
          ],
        },
        { type: "p", text: { en: "Try it on an agent's log. When a tool returns something odd, find the names first and then read the values. You can often spot the problem, such as `\"city\": null`, without knowing any code.", zh: "下次看 agent 的运行记录，可以试一试。工具返回的内容不对劲时，先找名称，再看值。不会写代码，也常常能看出问题，比如 `\"city\": null`。" } },
      ],
    },
    {
      id: "one-call-two-ways",
      kind: "example",
      title: { en: "The same call, with and without an SDK", zh: "同一次调用，用和不用 SDK" },
      blocks: [
        { type: "p", text: { en: "Now a real API. Both examples ask Claude, an AI model made by Anthropic, to write one sentence. The first uses `curl`, a command that sends HTTP requests from the terminal. You see every part of the request.", zh: "来看一个真实的 API。下面两段都是请 Claude（Anthropic 的 AI 模型）写一句话。第一段用的是 `curl`，一个在终端里发送 HTTP 请求的命令，请求的每个部分都摆在眼前。" } },
        { type: "code", lang: "bash", title: { en: "Raw HTTP, sent with curl", zh: "直接发 HTTP 请求（curl）" }, code: `curl https://api.anthropic.com/v1/messages \\
  -H "Authorization: Bearer $ANTHROPIC_API_KEY" \\
  -H "anthropic-version: 2026-10-21" \\
  -H "content-type: application/json" \\
  -d '{
    "model": "claude-opus-5-6",
    "max_tokens": 1000,
    "messages": [
      {"role": "user", "content": "Say in one sentence that parcel A1042 is late."}
    ]
  }'` },
        {
          type: "list",
          items: [
            { en: "The first line is the endpoint, the address for messages.", zh: "第一行是端点，也就是收发消息的地址。" },
            { en: "Each `-H` adds a **header**, a note about the request: who is asking, which version of the API, and what format the data is in.", zh: "每个 `-H` 加一条**请求头**（header），用来说明这个请求：谁在问，用哪个版本的 API，数据是什么格式。" },
            { en: "`-d` holds the data, in JSON: which model, the longest answer you accept, and your message. The length is counted in tokens, small pieces of text.", zh: "`-d` 后面是数据，用 JSON 写成：用哪个模型，回答最长多少，以及你说的话。长度按 token 算，token 就是一小段一小段的文字。" },
          ],
        },
        { type: "p", text: { en: "An **SDK**, or Software Development Kit, is a package of ready-made code, usually published by the company behind the API. Here is the same call with Anthropic's SDK for the Python language.", zh: "**SDK** 全称 Software Development Kit，软件开发工具包，里面是现成的代码，一般由提供 API 的公司发布。下面用 Anthropic 的 Python 版 SDK 做同一次调用。" } },
        { type: "code", lang: "python", title: { en: "With the SDK", zh: "使用 SDK" }, code: `import anthropic

client = anthropic.Anthropic()  # finds the key in ANTHROPIC_API_KEY

message = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=1000,
    messages=[
        {"role": "user", "content": "Say in one sentence that parcel A1042 is late."}
    ],
)

for block in message.content:
    if block.type == "text":
        print(block.text)` },
        { type: "p", text: { en: "The address and the headers are gone from your code, because the SDK adds them. It also tries again when a request fails for a passing reason: twice by default, with a short wait. The request that travels over the internet is still an HTTP request to the same API.", zh: "地址和请求头不用你写了，SDK 会补上。遇到暂时性的失败，它还会稍等片刻自动重试，默认最多两次。真正在网络上传送的，依然是发给同一个 API 的 HTTP 请求。" } },
        { type: "note", tone: "example", title: { en: "Like ordering food", zh: "好比点外卖" }, text: { en: "The API is what the restaurant accepts: these dishes, this address, this way to pay. The SDK is the ordering app that fills in most of the form for you. You could still phone the restaurant.", zh: "API 是餐馆定的规矩：有哪些菜，送到哪儿，怎么付钱。SDK 像点餐 App，大部分内容替你填好了。你想直接打电话点，也行。" } },
      ],
    },
    {
      id: "keep-the-key-secret",
      kind: "practice",
      title: { en: "Treat an API key like a bank card", zh: "像保管银行卡一样保管密钥" },
      blocks: [
        { type: "p", text: { en: "An **API key** is a long string of characters that tells the service who is calling. Whoever holds it can act as you, read what you can read, and spend on your account. The service cannot tell that it is someone else.", zh: "**API 密钥**（API key）是一长串字符，用来告诉对方是谁在调用。谁拿到它，谁就能以你的身份操作，看到你能看的数据，花你账户里的钱。对方分辨不出那不是你。" } },
        {
          type: "list",
          items: [
            { en: "**Keep it out of the code.** Programs read it from an environment variable, a named value stored outside the code. That is what `$ANTHROPIC_API_KEY` was in the example.", zh: "**别写进代码。** 程序应当从环境变量里读取它。环境变量是存在代码之外、有名字的值，上面例子里的 `$ANTHROPIC_API_KEY` 就是。" },
            { en: "**Keep it in the backend.** Anything in the frontend reaches the visitor's browser, and anyone can open it and look.", zh: "**只放在后端。** 前端里的内容都会送到访客的浏览器，谁都能打开来看。" },
            { en: "**Do not paste it into a chat with an agent.** It becomes part of the conversation and may be saved in logs. Tell the agent the name of the variable instead.", zh: "**别贴进和 agent 的对话。** 它会成为对话内容，还可能留在日志里。告诉 agent 变量名就够了。" },
            { en: "**Give each key a small reach.** If the service allows it, set a spending limit, an end date and only the access you need.", zh: "**权限给小一点。** 如果服务支持，就设好消费上限和到期时间，只开放用得到的权限。" },
            { en: "**If it leaks, replace it at once.** Turn the old key off in the service's settings. Deleting the message or the file is not enough, because someone may have copied it.", zh: "**泄露了就马上换。** 到服务的设置页停用旧密钥。只删消息或文件不够，可能已经有人抄走了。" },
          ],
        },
        { type: "code", lang: "markdown", title: { en: "A safe way to ask an agent", zh: "可以这样跟 agent 说" }, code: `Connect our order page to the courier's tracking API.

The key is in the environment variable COURIER_API_KEY.
Read it in the backend only. Never print it, never write it
into a file, and do not send it to the browser.

If the API answers 401, stop and tell me. Do not look for
another key.` },
      ],
    },
    {
      id: "five-similar-words",
      kind: "tools",
      title: { en: "Five words that get mixed up", zh: "五个容易混的词" },
      blocks: [
        { type: "p", text: { en: "When you work with an agent, it will say things like “I'll use their SDK” or “there is a CLI for that”. These words name different ways to reach other people's code.", zh: "和 agent 一起干活，你会听到它说“我用他们的 SDK 来做”，或者“这个有现成的 CLI”。这几个词，说的是使用别人代码的不同方式。" } },
        {
          type: "table",
          head: [{ en: "Word", zh: "名称" }, { en: "What it is", zh: "它是什么" }, { en: "In a kitchen", zh: "拿厨房打比方" }],
          rows: [
            [{ en: "API", zh: "API" }, { en: "The requests a program accepts, and the form they take", zh: "一个程序接受哪些请求，请求怎么写" }, { en: "The menu and how to order", zh: "菜单和点菜的规矩" }],
            [{ en: "Library", zh: "库（library）" }, { en: "Ready-made code for one kind of job. Your code calls it when needed", zh: "做某一类事的现成代码，需要时由你的代码去调用" }, { en: "A good knife you pick up", zh: "一把顺手的刀，要用就拿" }],
            [{ en: "SDK", zh: "SDK" }, { en: "A kit for building on one platform: often a library, plus examples and tools", zh: "针对某个平台的开发工具包，通常有库，还有示例和工具" }, { en: "A meal kit with a recipe", zh: "配好料、附菜谱的半成品套餐" }],
            [{ en: "Framework", zh: "框架（framework）" }, { en: "A frame for a whole app. It runs the show and calls your code at set places", zh: "整个应用的骨架。由它掌控流程，在固定的位置调用你的代码" }, { en: "A fitted kitchen: the layout is decided", zh: "装好的整体厨房，布局已经定了" }],
            [{ en: "CLI", zh: "CLI" }, { en: "A program you use by typing commands", zh: "靠输入命令来使用的程序" }, { en: "Calling orders to the cook by name", zh: "对着厨师报菜名" }],
          ],
        },
        { type: "p", text: { en: "The borders are soft. Many SDKs contain a library, and many CLIs call an API behind the scenes.", zh: "它们的边界并不严格。很多 SDK 里就包着库，很多 CLI 在背后调用的也是 API。" } },
        {
          type: "sorter",
          data: {
            prompt: { en: "Which word fits each sentence best?", zh: "每句话说的最像哪一个？" },
            bins: [
              { id: "api", label: { en: "API", zh: "API" }, tone: "tool" },
              { id: "sdk", label: { en: "SDK", zh: "SDK" }, tone: "harness" },
              { id: "framework", label: { en: "Framework", zh: "框架" }, tone: "model" },
              { id: "cli", label: { en: "CLI", zh: "CLI" }, tone: "human" },
            ],
            items: [
              { label: { en: "“Send a GET request to /parcels with the parcel number.”", zh: "“向 /parcels 发一个 GET 请求，带上包裹编号。”" }, bin: "api", icon: "plug", why: { en: "It describes a request the courier's program accepts.", zh: "它描述的是快递公司的程序接受什么样的请求。" } },
              { label: { en: "“Install the courier's Python kit, then write client.track('A1042').”", zh: "“装上快递公司的 Python 工具包，然后写 client.track('A1042')。”" }, bin: "sdk", icon: "package", why: { en: "A ready-made package from the platform's owner that hides the raw request.", zh: "平台方提供的现成工具包，把原始请求包在了里面。" } },
              { label: { en: "“Put a file in the pages folder and it becomes a web page.”", zh: "“在 pages 文件夹里放一个文件，它就成了一个网页。”" }, bin: "framework", icon: "ruler", why: { en: "It sets the structure and decides when your code runs.", zh: "结构由它定，你的代码什么时候运行也由它定。" } },
              { label: { en: "“Type courier track A1042 in the terminal.”", zh: "“在终端里输入 courier track A1042。”" }, bin: "cli", icon: "terminal", why: { en: "You use it by typing a command.", zh: "靠输入命令来用。" } },
              { label: { en: "“The service allows 60 requests a minute.”", zh: "“这项服务每分钟最多接受 60 次请求。”" }, bin: "api", icon: "gauge", why: { en: "A limit on requests is part of the agreement. Go over it and you get a 429.", zh: "请求次数的限制也是约定的一部分，超过就会收到 429。" } },
            ],
          },
        },
        { type: "p", text: { en: "Back to agents. A model only produces text. To do something in the world, it asks for a **tool**, and a program runs that tool. Some tools work on your own computer, such as reading a file or running a command. Tools that reach another company's service, such as mail, calendars or payments, are mostly thin wrappers around that service's API. So when a tool fails, the questions from this lesson help: which request was sent, which status code came back, and does the key have access?", zh: "再说回 agent。模型只会输出文字。要真的做事，它得请求使用**工具**，再由程序去执行。有些工具就在你的电脑上干活，比如读文件、运行命令。要用到别家服务的工具，比如邮件、日历、支付，大多是在对方的 API 外面包了薄薄一层。所以工具出错时，这一课的几个问题就派得上用场：发了什么请求？返回了哪个状态码？密钥有没有权限？" } },
      ],
    },
  ],
  tools: [
    { name: "Claude API", brand: "claude", url: "https://platform.claude.com/docs/en/get-started", text: { en: "Make a first call to a model, with curl or with an SDK. You need an account and a key or sign-in.", zh: "用 curl 或 SDK 完成第一次模型调用。需要一个账号，再用密钥或登录来验证身份。" } },
    { name: "Anthropic SDKs", brand: "anthropic", url: "https://platform.claude.com/docs/en/cli-sdks-libraries/overview", text: { en: "Official kits for Python, TypeScript and other languages, plus a command-line tool.", zh: "官方工具包，支持 Python、TypeScript 等多种语言，另有一个命令行工具。" } },
    { name: "Model Context Protocol", brand: "mcp", url: "https://modelcontextprotocol.io/docs/getting-started/intro", text: { en: "An open standard for connecting AI applications to outside tools and data. It has its own lesson later.", zh: "一项开放标准，用来把 AI 应用接到外部的工具和数据上。后面有专门一课讲它。" } },
  ],
  quiz: [
    { q: { en: "An agent reports “401” when it tries to read your calendar. What do you check first?", zh: "Agent 读取你的日历时报了“401”。先检查什么？" }, options: [{ en: "Whether the calendar service is down", zh: "日历服务是不是挂了" }, { en: "Whether the key or sign-in is present and still valid", zh: "密钥或登录信息有没有带上、是否还有效" }, { en: "Whether the event exists", zh: "日程是否存在" }], answer: 1, why: { en: "401 means the service does not accept who is asking. A broken service would answer with a number starting with 5, and a missing event with 404.", zh: "401 表示对方无法确认来访者的身份。服务故障会返回 5 开头的数字，日程不存在则是 404。" } },
    { q: { en: "You switch from raw HTTP requests to the company's SDK. What changes?", zh: "你把直接发 HTTP 请求改成了用官方 SDK。变的是什么？" }, options: [{ en: "You write less code. The same API answers", zh: "要写的代码少了，回答你的还是同一个 API" }, { en: "You no longer need permission to use the API", zh: "用 API 不再需要授权" }, { en: "The model now runs on your computer", zh: "模型改在你的电脑上运行了" }], answer: 0, why: { en: "The SDK fills in the address and headers and handles retries. It still sends a request to the API, and still needs a key or a sign-in.", zh: "SDK 替你填好地址和请求头，还负责重试。它依然要向 API 发请求，也依然需要密钥或登录。" } },
    { q: { en: "You pasted a real API key into a shared document by mistake. What is the right first step?", zh: "你不小心把真实的 API 密钥贴进了共享文档。第一步该做什么？" }, options: [{ en: "Delete the line and say nothing", zh: "删掉那一行，当没发生过" }, { en: "Make the document private", zh: "把文档改成私密" }, { en: "Turn the key off and create a new one", zh: "停用这个密钥，再建一个新的" }], answer: 2, why: { en: "Someone may already have copied it, and old versions of the document may keep it. A key that is turned off is useless to anyone.", zh: "可能已经有人抄走，文档的历史版本里也可能还留着。停用之后，谁拿着都没用。" } },
  ],
  sources: [
    { label: "MDN: API", url: "https://developer.mozilla.org/en-US/docs/Glossary/API" },
    { label: "MDN: SDK (Software Development Kit)", url: "https://developer.mozilla.org/en-US/docs/Glossary/SDK" },
    { label: "MDN: HTTP response status codes", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status" },
    { label: "Introducing JSON", url: "https://www.json.org/json-en.html" },
    { label: "Claude docs: Get started with Claude", url: "https://platform.claude.com/docs/en/get-started" },
    { label: "Claude docs: API overview", url: "https://platform.claude.com/docs/en/api/overview" },
    { label: "Claude docs: API errors and retries", url: "https://platform.claude.com/docs/en/api/errors" },
    { label: "Claude docs: Developer API keys", url: "https://platform.claude.com/docs/en/manage-claude/api-keys" },
    { label: "Claude docs: SDKs, CLI, and libraries", url: "https://platform.claude.com/docs/en/cli-sdks-libraries/overview" },
  ],
};
