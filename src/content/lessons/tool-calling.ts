import type { LessonBody } from "../types";

export const toolCalling: LessonBody | null = {
  essence: {
    en: "The model writes down which tool it wants and with what input. The harness runs it and sends back what happened.",
    zh: "模型写明要用哪个工具、输入是什么；harness 负责执行，再把结果告诉它。",
  },
  sections: [
    {
      id: "a-tool-is-a-description",
      kind: "idea",
      title: { en: "What the model sees of a tool", zh: "模型看到的工具是什么样" },
      blocks: [
        { type: "p", text: { en: "A customer writes to a shop: “Where is my order 1042?” The answer is in the shop's database. The model cannot open that database. It can only write text.", zh: "一位顾客问网店：“我的订单 1042 到哪儿了？”答案在网店的数据库里。模型无法打开数据库，它只能写文字。" } },
        { type: "p", text: { en: "So you agree on a form it can fill in. That form is a **tool**. To the model, a tool has three parts, and your actual function is hidden from it.", zh: "因此，需要约定一张它能填写的表单，这张表单就是**工具**。模型看到的工具只有三部分，看不到背后的函数。" } },
        {
          type: "terms",
          items: [
            { term: { en: "Name", zh: "名称" }, icon: "flag", text: { en: "A short label the model writes when it wants the tool, such as `get_order`.", zh: "一个简短的标识，模型要用工具时会写出它，例如 `get_order`。" } },
            { term: { en: "Description", zh: "说明" }, icon: "text", text: { en: "Plain words: what it does, when to use it, what it does not do.", zh: "用平实的语言写明：它做什么，什么时候用，不能做什么。" } },
            { term: { en: "Input schema", zh: "输入格式" }, icon: "json", text: { en: "The fields to fill in and their types, written in a standard format called JSON Schema.", zh: "使用工具时要填哪些字段、各是什么类型，用一种叫 JSON Schema 的标准格式来写。" } },
          ],
        },
        {
          type: "code",
          lang: "json",
          title: { en: "One tool, as the model receives it", zh: "发给模型的一个工具" },
          code: `{
  "name": "get_order",
  "description": "Look up one order by its ID. Returns status, carrier and expected delivery date. Use it when a customer asks where an order is. It does not change the order.",
  "input_schema": {
    "type": "object",
    "properties": {
      "order_id": {
        "type": "string",
        "description": "Order ID, for example A-1042"
      }
    },
    "required": ["order_id"]
  }
}`,
        },
      ],
    },
    {
      id: "request-run-result",
      kind: "mechanism",
      title: { en: "Request, run, result", zh: "请求、执行、结果" },
      blocks: [
        { type: "p", text: { en: "In this run the first call fails. Watch how the error message helps the model correct itself.", zh: "这次运行里，第一次调用会失败。请留意报错信息怎样帮助模型改正。" } },
        {
          type: "scene",
          scene: {
            title: { en: "“Where is my order 1042?”", zh: "“我的订单 1042 到哪儿了？”" },
            cols: 3,
            rows: 2,
            nodes: [
              { id: "customer", label: { en: "Customer", zh: "顾客" }, icon: "user", tone: "human", col: 1, row: 1 },
              { id: "harness", label: { en: "Harness", zh: "Harness" }, icon: "harness", tone: "harness", col: 2, row: 1 },
              { id: "model", label: { en: "Model", zh: "模型" }, icon: "brain", tone: "model", col: 3, row: 1 },
              { id: "orders", label: { en: "Order system", zh: "订单系统" }, icon: "database", tone: "tool", col: 2, row: 2 },
            ],
            edges: [["customer", "harness"], ["harness", "model"], ["harness", "orders"]],
            steps: [
              { title: { en: "A question arrives", zh: "收到问题" }, text: { en: "The harness puts the question in the message list.", zh: "harness 把问题放进消息列表。" }, on: ["customer", "harness"], flow: [{ from: "customer", to: "harness", label: { en: "question", zh: "问题" } }], card: { title: { en: "The shop's chat window", zh: "网店的聊天窗口" }, by: "human", chat: [{ by: "human", text: { en: "Where is my order 1042?", zh: "我的订单 1042 到哪儿了？" } }] } },
              { title: { en: "Question plus tools", zh: "问题和工具一起发出" }, text: { en: "The model receives the question and the description of `get_order`.", zh: "模型收到问题，以及 `get_order` 的说明。" }, on: ["harness", "model"], flow: [{ from: "harness", to: "model", label: { en: "text + tools", zh: "问题 + 工具" } }], card: { title: { en: "A blank form comes with the question", zh: "随问题附上一张空白表单" }, by: "harness", rows: [{ name: { en: "Tool", zh: "工具" }, value: { en: "get_order", zh: "get_order" } }, { name: { en: "What it does", zh: "用途" }, value: { en: "Look up one order", zh: "查询一个订单" } }, { name: { en: "Order ID", zh: "订单号" }, value: { en: "to be filled in", zh: "待填写" } }] } },
              {
                title: { en: "The model fills in the form", zh: "模型填写表单" },
                text: { en: "It copies the number the customer gave. The `id` lets the result be matched to this request.", zh: "它照抄了顾客给的号码。`id` 用来把结果和这次请求对上。" },
                on: ["model", "harness"],
                flow: [{ from: "model", to: "harness", label: { en: "get_order", zh: "get_order" } }],
                card: { title: { en: "Request 1", zh: "第 1 次请求" }, by: "model", rows: [{ name: { en: "id", zh: "id" }, value: { en: "toolu_01", zh: "toolu_01" } }, { name: { en: "Tool", zh: "工具" }, value: { en: "get_order", zh: "get_order" } }, { name: { en: "Order ID", zh: "订单号" }, value: { en: "1042", zh: "1042" } }] },
              },
              { title: { en: "The lookup fails", zh: "查询失败" }, text: { en: "The harness runs the real function. No order has the ID 1042.", zh: "harness 执行真正的函数，但没有编号为 1042 的订单。" }, on: ["harness", "orders"], flow: [{ from: "harness", to: "orders", label: { en: "find 1042", zh: "查 1042" } }, { from: "orders", to: "harness", label: { en: "not found", zh: "找不到" }, bad: true }], card: { title: { en: "In the order system", zh: "订单系统里" }, by: "tool", rows: [{ name: { en: "Searched for", zh: "要找的编号" }, value: { en: "1042", zh: "1042" }, mark: "bad" }, { name: { en: "On file", zh: "实际的编号" }, value: { en: "A-1042", zh: "A-1042" } }] } },
              {
                title: { en: "The error goes to the model", zh: "把错误告诉模型" },
                text: { en: "The program does not crash. The error becomes an ordinary result, marked `is_error`, that says what a correct ID looks like.", zh: "程序没有崩溃。错误作为一条普通结果返回，带有 `is_error` 标记，并说明正确编号的格式。" },
                on: ["harness", "model"],
                flow: [{ from: "harness", to: "model", label: { en: "error + hint", zh: "错误和提示" }, bad: true }],
                card: { title: { en: "Result 1", zh: "第 1 次结果" }, by: "tool", rows: [{ name: { en: "For request", zh: "对应请求" }, value: { en: "toolu_01", zh: "toolu_01" } }], verdict: { good: false, text: { en: "No order 1042. Try the form A-1042.", zh: "没有订单 1042。正确格式如 A-1042。" } } },
              },
              {
                title: { en: "It tries again", zh: "它再试一次" },
                text: { en: "The model sends a corrected request, and this lookup works.", zh: "模型发出改正后的请求，这次查到了。" },
                on: ["model", "harness", "orders"],
                flow: [{ from: "model", to: "harness", label: { en: "A-1042", zh: "A-1042" } }, { from: "harness", to: "orders", label: { en: "find A-1042", zh: "查 A-1042" } }, { from: "orders", to: "harness", label: { en: "shipped", zh: "已发货" } }],
                card: { title: { en: "Request 2 and its result", zh: "第 2 次请求和结果" }, by: "model", rows: [{ name: { en: "id", zh: "id" }, value: { en: "toolu_02", zh: "toolu_02" } }, { name: { en: "Tool", zh: "工具" }, value: { en: "get_order", zh: "get_order" } }, { name: { en: "Order ID", zh: "订单号" }, value: { en: "A-1042", zh: "A-1042" }, mark: "good" }], verdict: { good: true, text: { en: "Shipped. Expected on Friday.", zh: "已发货，预计周五送达。" } } },
              },
              { title: { en: "The customer gets an answer", zh: "顾客得到答复" }, text: { en: "The model turns the data into a sentence.", zh: "模型把数据写成一句话。" }, on: ["harness", "model", "customer"], flow: [{ from: "harness", to: "model", label: { en: "order data", zh: "订单数据" } }, { from: "model", to: "harness", label: { en: "final text", zh: "最后的回答" } }, { from: "harness", to: "customer", label: { en: "“On Friday”", zh: "“周五送到”" } }], card: { title: { en: "The shop's chat window", zh: "网店的聊天窗口" }, by: "human", chat: [{ by: "human", text: { en: "Where is my order 1042?", zh: "我的订单 1042 到哪儿了？" } }, { by: "model", text: { en: "It has shipped and should arrive on Friday.", zh: "已经发货，预计周五送到。" } }] } },
            ],
          },
        },
        { type: "note", tone: "key", title: { en: "An error is information", zh: "报错也是信息" }, text: { en: "“Failed” leaves the model guessing. Say what went wrong and what to try next. Set a retry limit too, because some errors cannot be fixed by trying again.", zh: "只返回“失败”，模型就只能猜测。应该写明哪里出错、下一步可以尝试什么。同时要限制重试次数，因为有些错误无法靠重试解决。" } },
      ],
    },
    {
      id: "your-side-of-the-call",
      kind: "example",
      title: { en: "The harness side: several requests", zh: "Harness 这一侧：同时处理多个请求" },
      blocks: [
        { type: "p", text: { en: "**Parallel calls.** If the customer asks about two orders, the model may put two requests in one reply. You choose whether to run them one after another or at the same time. Either way, return one result for each request, all together in the next `user` message. The `id` shows which is which.", zh: "**并行调用。** 如果顾客问的是两个订单，模型可能在一次回复里写两个请求。先后执行还是同时执行，由你决定。无论哪种，每个请求都要有一条结果，并且全部放进紧接着的同一条 `user` 消息里，用 `id` 区分对应关系。" } },
        {
          type: "scene",
          scene: {
            title: { en: "Two requests at once", zh: "同时发出两个请求" },
            cols: 3,
            rows: 2,
            nodes: [
              { id: "customer", label: { en: "Customer", zh: "顾客" }, icon: "user", tone: "human", col: 1, row: 1 },
              { id: "model", label: { en: "Model", zh: "模型" }, icon: "brain", tone: "model", col: 1, row: 2 },
              { id: "harness", label: { en: "Harness", zh: "Harness" }, icon: "harness", tone: "harness", col: 2, row: 1 },
              { id: "a", label: { en: "Order A-1042", zh: "A-1042" }, icon: "package", tone: "tool", col: 3, row: 1 },
              { id: "b", label: { en: "Order A-1077", zh: "A-1077" }, icon: "package", tone: "tool", col: 3, row: 2 },
            ],
            edges: [["customer", "harness"], ["harness", "model"], ["harness", "a"], ["harness", "b"]],
            steps: [
              { title: { en: "One message, two requests", zh: "一次回复，两个请求" }, text: { en: "The customer asks about two orders. The model writes both requests in one reply, each with its own `id`.", zh: "顾客问的是两个订单。模型在一次回复里写了两个请求，各有自己的 `id`。" }, on: ["model", "harness"], flow: [{ from: "model", to: "harness", label: { en: "2 requests", zh: "两个请求" } }], card: { title: { en: "The model’s reply", zh: "模型的回复" }, by: "model", table: { head: [{ en: "id", zh: "id" }, { en: "Asks for", zh: "查询" }], rows: [{ cells: [{ en: "toolu_03", zh: "toolu_03" }, { en: "A-1042", zh: "A-1042" }] }, { cells: [{ en: "toolu_04", zh: "toolu_04" }, { en: "A-1077", zh: "A-1077" }] }] } } },
              { title: { en: "Both run at the same time", zh: "两个查询同时进行" }, text: { en: "Neither lookup needs the other, so nobody has to wait.", zh: "两个查询互不依赖，谁也不用等谁。" }, on: ["harness", "a", "b"], flow: [{ from: "harness", to: "a", label: { en: "look up", zh: "查询" } }, { from: "harness", to: "b", label: { en: "look up", zh: "查询" }, together: true }], card: { title: { en: "Running now", zh: "正在执行" }, by: "harness", rows: [{ name: { en: "toolu_03", zh: "toolu_03" }, value: { en: "A-1042", zh: "A-1042" } }, { name: { en: "toolu_04", zh: "toolu_04" }, value: { en: "A-1077", zh: "A-1077" } }] } },
              { title: { en: "One of them is quicker", zh: "有一个先查完" }, text: { en: "The answers can come back in any order. The `id` says which request each one belongs to.", zh: "结果返回的先后顺序不固定，靠 `id` 就能知道各自对应哪个请求。" }, on: ["a", "b", "harness"], flow: [{ from: "b", to: "harness", label: { en: "packing", zh: "正在打包" } }, { from: "a", to: "harness", label: { en: "shipped", zh: "已发货" } }], card: { title: { en: "Results so far", zh: "收到的结果" }, by: "tool", rows: [{ name: { en: "toolu_04", zh: "toolu_04" }, value: { en: "packing, not shipped yet", zh: "正在打包，尚未发货" } }, { name: { en: "toolu_03", zh: "toolu_03" }, value: { en: "shipped, expected Friday", zh: "已发货，预计周五送达" } }] } },
              { title: { en: "Both results in one message", zh: "两条结果放进同一条消息" }, text: { en: "The harness waits for both, then sends them back together.", zh: "harness 等两条结果都到齐，再一起发回给模型。" }, on: ["harness", "model"], flow: [{ from: "harness", to: "model", label: { en: "2 results", zh: "两条结果" } }], card: { title: { en: "The next user message", zh: "紧接着的 user 消息" }, by: "harness", table: { head: [{ en: "id", zh: "id" }, { en: "Result", zh: "结果" }], rows: [{ cells: [{ en: "toolu_03", zh: "toolu_03" }, { en: "shipped, expected Friday", zh: "已发货，预计周五" }] }, { cells: [{ en: "toolu_04", zh: "toolu_04" }, { en: "packing", zh: "正在打包" }] }] } } },
            ],
          },
        },
        { type: "p", text: { en: "Running calls at the same time is safe for independent lookups. If two calls change the same thing, such as an address and a shipment, run them in order.", zh: "互不相关的查询可以放心同时执行。如果两个调用会改动同一件事，例如修改地址和发货，就要按顺序执行。" } },
        { type: "fold", title: { en: "The harness side as code: tools.py", zh: "Harness 这一侧的代码：tools.py" }, blocks: [
          { type: "p", text: { en: "This function takes one model reply and runs every tool request in it. An exception becomes a result the model can read. `ORDERS` stands in for a real database.", zh: "这个函数接收模型的一次回复，执行里面的每个工具请求。出现异常时，把它变成模型能读懂的结果。`ORDERS` 代替真正的数据库。" } },
          {
            type: "code",
            lang: "python",
            title: { en: "tools.py", zh: "tools.py" },
            code: `import json

ORDERS = {"A-1042": {"status": "shipped", "expected": "Friday"}}

def get_order(order_id):
    if order_id not in ORDERS:
        raise ValueError(f"No order {order_id}. Try the form A-1042.")
    return ORDERS[order_id]

FUNCTIONS = {"get_order": get_order}

def run_tools(reply):
    results = []
    for block in reply.content:
        if block.type != "tool_use":
            continue
        result = {"type": "tool_result", "tool_use_id": block.id}
        try:
            output = FUNCTIONS[block.name](**block.input)
            result["content"] = json.dumps(output)
        except Exception as error:
            result["content"] = f"{type(error).__name__}: {error}"
            result["is_error"] = True
        results.append(result)
    return {"role": "user", "content": results}`,
          },
        ] },
      ],
    },
    {
      id: "write-descriptions",
      kind: "practice",
      title: { en: "Write descriptions the model can use", zh: "编写对模型有用的说明" },
      blocks: [
        { type: "p", text: { en: "The model chooses a tool by reading its name and description. Write them as you would for a new colleague on the first day.", zh: "模型根据名称和说明选择工具。编写时，可以把读者当作第一天上班的新同事。" } },
        {
          type: "table",
          head: [{ en: "Write", zh: "需要写明" }, { en: "Example", zh: "例子" }],
          rows: [
            [{ en: "What it does", zh: "它做什么" }, { en: "Looks up one order by ID", zh: "按编号查询一个订单" }],
            [{ en: "When to use it", zh: "什么时候用" }, { en: "The customer asks about delivery", zh: "顾客询问配送情况时" }],
            [{ en: "What it does not do", zh: "它不做什么" }, { en: "Cannot cancel or change an order", zh: "不能取消或修改订单" }],
            [{ en: "What the input looks like", zh: "输入的格式" }, { en: "`order_id`, such as A-1042", zh: "`order_id`，例如 A-1042" }],
            [{ en: "What comes back", zh: "会返回什么" }, { en: "Status, carrier, expected date", zh: "状态、承运商、预计送达日期" }],
          ],
        },
        {
          type: "sorter",
          data: {
            prompt: { en: "A shop agent has several tools. From each description alone, can the model tell when to choose it?", zh: "一个网店 agent 有好几个工具，下面是它们的说明。只看说明，模型能判断什么时候该用这个工具吗？" },
            bins: [
              { id: "clear", label: { en: "Clear choice", zh: "能选对" }, tone: "tool" },
              { id: "guess", label: { en: "Has to guess", zh: "只能猜" }, tone: "neutral" },
            ],
            items: [
              { label: { en: "get_data: Gets data.", zh: "get_data：获取数据。" }, bin: "guess", icon: "database", why: { en: "Which data? It could be orders, products or customers.", zh: "什么数据？订单、商品、顾客都有可能。" } },
              { label: { en: "search_products: Find products by words in the name. Use before a purchase. For past orders use get_order.", zh: "search_products：按名称里的词查找商品。用于购买之前。查已有订单请用 get_order。" }, bin: "clear", icon: "search", why: { en: "It says when to use it and points to the right tool for the similar case.", zh: "写明了使用时机，还为容易混淆的情况指出了该用的工具。" } },
              { label: { en: "order_tool: Handles orders.", zh: "order_tool：处理订单。" }, bin: "guess", icon: "package", why: { en: "“Handles” could mean look up, change or cancel. A wrong guess here could cancel an order.", zh: "“处理”可以是查询、修改，也可以是取消。猜错可能会导致订单被取消。" } },
              { label: { en: "start_refund: Open a refund request for a delivered order. A person reviews it. Does not send money.", zh: "start_refund：为已送达的订单提交退款申请，由人工审核。不会直接退款。" }, bin: "clear", icon: "money", why: { en: "The condition, the effect and the limit are all stated.", zh: "条件、作用和限制都写清楚了。" } },
              { label: { en: "lookup_v2: New version of lookup, faster.", zh: "lookup_v2：新版查询，更快。" }, bin: "guess", icon: "rocket", why: { en: "This is a note for developers. It does not say what is looked up.", zh: "这是写给开发者看的备注，没有说明查询的内容。" } },
            ],
          },
        },
        {
          type: "list",
          items: [
            { en: "If a person cannot tell two tools apart, merge them or rewrite both descriptions.", zh: "如果人也分不清两个工具，就把它们合并，或者重写两份说明。" },
            { en: "Return only what helps the next decision. A full database row fills the conversation with noise.", zh: "只返回对下一步有用的内容。返回整行数据库记录，会让对话中充满无关信息。" },
            { en: "Check the input in your function. A correct-looking request can still contain a wrong value, or belong to another customer.", zh: "在函数里检查输入。格式正确的请求，值也可能是错的，或者查的是别人的订单。" },
          ],
        },
      ],
    },
  ],
  tools: [
    { name: "Claude API tool use", brand: "claude", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview", text: { en: "The format used in this lesson, with some ready-made tools such as web search.", zh: "本课使用的就是这种格式，另外还有网页搜索等现成工具。" } },
    { name: "MCP", brand: "mcp", url: "https://modelcontextprotocol.io", text: { en: "A shared way to offer tools, so that one tool can serve many harnesses. It has its own lesson.", zh: "提供工具的统一方式，一个工具写好后可以给多个 harness 使用。后面有专门一课。" } },
  ],
  quiz: [
    { q: { en: "A customer asks for a refund, and the model returns a `tool_use` block that requests the `start_refund` tool. What has happened to the refund?", zh: "顾客要求退款，模型返回了一个 `tool_use` 块，请求使用 `start_refund` 工具。这时退款进行到哪一步了？" }, options: [{ en: "Nothing has happened yet", zh: "还没有任何变化" }, { en: "It has been filed in the shop system", zh: "已经在网店系统里提交" }, { en: "It has been approved by a person", zh: "已经通过人工审核" }], answer: 0, miss: { 1: { en: "Only the harness can run the function, and it has not done so yet.", zh: "只有 harness 能执行这个函数，而它还没有执行。" }, 2: { en: "The model wrote the request. No person has seen it so far.", zh: "请求是模型写的，目前还没有人看过。" } }, why: { en: "The block is only text. Something happens when the harness runs the function.", zh: "这个块只是文字。harness 执行函数之后，才会产生实际效果。" } },
    { q: { en: "When one reply contains two tool requests, the harness must run them at the same time.", zh: "一次回复里有两个工具请求时，harness 必须同时执行它们。" }, answer: false, why: { en: "You choose the order. Independent lookups can run together, and calls that change the same thing should run one after another.", zh: "执行方式由你决定。互不相关的查询可以同时执行，会改动同一件事的调用则应该按顺序执行。" } },
    { q: { en: "A tool times out. What should the harness do?", zh: "某个工具超时了，harness 应该怎么做？" }, options: [{ en: "Leave out the result and call the model again", zh: "不提供结果，直接再次调用模型" }, { en: "Send an empty result and call the model again", zh: "返回一条空结果，再次调用模型" }, { en: "Send a result marked as an error that explains the timeout", zh: "返回一条标记为错误的结果，说明已超时" }], answer: 2, miss: { 0: { en: "Every tool request needs a result. Without one, the next call to the model is rejected.", zh: "每个工具请求都必须有对应的结果，缺少结果时，下一次调用会被拒绝。" }, 1: { en: "An empty result looks like \u201cnothing found\u201d, and the model may tell the customer so.", zh: "空结果看起来像“什么都没找到”，模型可能就这样告诉顾客。" } }, why: { en: "Every request needs a result. A clear error lets the model retry, choose another way, or tell the customer.", zh: "每个请求都要有结果。错误写得明确，模型才能选择重试、换一种方法，或如实告诉顾客。" } },
    { q: { en: "You are describing a tool called `cancel_order`. Which sentences help the model decide when to use it? Select all that apply.", zh: "你在为工具 `cancel_order` 编写说明。哪些句子能帮助模型判断什么时候使用它？" }, options: [{ en: "“Rewritten this year and faster than before.”", zh: "“今年重写过，比以前更快。”" }, { en: "“Cancels one order, found by its ID.”", zh: "“按编号取消一个订单。”" }, { en: "“Maintained by the orders team.”", zh: "“由订单团队负责维护。”" }, { en: "“Cannot cancel an order that has shipped.”", zh: "“不能取消已经发货的订单。”" }], answer: [1, 3], miss: { 0: { en: "A note about its history does not help with the choice.", zh: "这句话讲的是它的历史，对选择没有帮助。" }, 2: { en: "The model does not need to know who maintains a tool in order to use it.", zh: "使用工具时，模型不需要知道由谁维护。" } }, why: { en: "What a tool does and what it cannot do both guide the choice. Speed and ownership are notes for developers and say nothing about when to use it.", zh: "工具做什么、不能做什么，都有助于选择。速度和维护团队是写给开发者的备注，没有说明什么时候使用。" } },
    { q: { en: "The model keeps using `search_products` when customers ask about deliveries. What do you try first?", zh: "顾客询问配送时，模型却总是使用 `search_products`。应该先尝试什么？" }, options: [{ en: "Make the lookup function return faster", zh: "让查询函数更快返回结果" }, { en: "State in both descriptions when each tool applies", zh: "在两个工具的说明里写明各自的使用时机" }, { en: "Run the two tools one after another", zh: "让两个工具按先后顺序执行" }], answer: 1, miss: { 0: { en: "Speed plays no part here. The model chose the wrong tool before anything ran.", zh: "这和速度无关。工具执行之前，模型就已经选错了。" }, 2: { en: "The wrong tool would still run, and every question would take longer.", zh: "不该用的工具仍然会执行，每个问题也都要等更久。" } }, why: { en: "The choice is made from the name and description, so that is the place to fix it.", zh: "模型根据名称和说明来选择，所以应该从这里修改。" } },
  ],
  sources: [
    { label: "Claude docs: Define tools", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools" },
    { label: "Claude docs: Handle tool calls", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls" },
    { label: "Claude docs: Parallel tool use", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use" },
    { label: "Anthropic: Writing tools for agents", url: "https://www.anthropic.com/engineering/writing-tools-for-agents" },
  ],
};
