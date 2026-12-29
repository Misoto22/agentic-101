import type { LessonBody } from "../types";

export const toolCalling: LessonBody | null = {
  essence: {
    en: "The model writes down which tool it wants and with what input. The harness runs it and sends back what happened.",
    zh: "模型写下想用哪个工具、输入是什么；harness 去执行，再把发生了什么告诉它。",
  },
  sections: [
    {
      id: "a-tool-is-a-description",
      kind: "idea",
      title: { en: "What the model sees of a tool", zh: "模型眼里的工具长什么样" },
      blocks: [
        { type: "p", text: { en: "A customer writes to a shop: “Where is my order 1042?” The answer is in the shop's database. The model cannot open that database. It can only write text.", zh: "一位顾客问网店：“我的订单 1042 到哪儿了？”答案在网店的数据库里。模型打不开数据库，它只会写文字。" } },
        { type: "p", text: { en: "So you agree on a form it can fill in. That form is a **tool**. To the model, a tool has three parts, and your actual function is hidden from it.", zh: "那就约定一张它能填写的表单，这张表单就是**工具**。模型看到的工具只有三部分，至于背后的函数怎么写，它看不到。" } },
        {
          type: "terms",
          items: [
            { term: { en: "Name", zh: "名称" }, icon: "flag", text: { en: "A short label the model writes when it wants the tool, such as `get_order`.", zh: "一个短标签，模型想用工具时就写它，例如 `get_order`。" } },
            { term: { en: "Description", zh: "说明" }, icon: "text", text: { en: "Plain words: what it does, when to use it, what it does not do.", zh: "用平常的话写清楚：它做什么，什么时候用，不能做什么。" } },
            { term: { en: "Input schema", zh: "输入格式" }, icon: "json", text: { en: "The fields to fill in and their types, written in a standard format called JSON Schema.", zh: "要填哪些字段、各是什么类型，用一种叫 JSON Schema 的标准格式来写。" } },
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
        { type: "p", text: { en: "In this run the first call fails. Watch how the error message helps the model correct itself.", zh: "这次运行里，第一次调用会失败。留意报错信息是怎样帮模型改正的。" } },
        {
          type: "scene",
          scene: {
            title: { en: "“Where is my order 1042?”", zh: "“我的订单 1042 到哪儿了？”" },
            cols: 4,
            rows: 2,
            nodes: [
              { id: "customer", label: { en: "Customer", zh: "顾客" }, icon: "user", tone: "human", col: 1, row: 1 },
              { id: "harness", label: { en: "Harness", zh: "Harness" }, icon: "harness", tone: "harness", col: 2, row: 1 },
              { id: "model", label: { en: "Model", zh: "模型" }, icon: "brain", tone: "model", col: 4, row: 1 },
              { id: "orders", label: { en: "Order system", zh: "订单系统" }, icon: "database", tone: "tool", col: 2, row: 2 },
            ],
            edges: [["customer", "harness"], ["harness", "model"], ["harness", "orders"]],
            steps: [
              { title: { en: "A question arrives", zh: "收到问题" }, text: { en: "The harness puts the question in the message list.", zh: "harness 把问题放进消息列表。" }, on: ["customer", "harness"], flow: [{ from: "customer", to: "harness", label: { en: "question", zh: "问题" } }] },
              { title: { en: "Question plus tools", zh: "问题和工具一起发出" }, text: { en: "The model receives the question and the description of `get_order`.", zh: "模型收到问题，以及 `get_order` 的说明。" }, on: ["harness", "model"], flow: [{ from: "harness", to: "model", label: { en: "text + tools", zh: "问题 + 工具" } }] },
              {
                title: { en: "The model fills in the form", zh: "模型填写表单" },
                text: { en: "It copies the number the customer gave. The `id` lets the result be matched to this request.", zh: "它照抄了顾客给的号码。`id` 用来把结果和这次请求对上。" },
                on: ["model", "harness"],
                flow: [{ from: "model", to: "harness", label: { en: "get_order", zh: "get_order" } }],
                panel: { title: { en: "Request 1", zh: "第 1 次请求" }, code: '{\n  "type": "tool_use",\n  "id": "toolu_01",\n  "name": "get_order",\n  "input": { "order_id": "1042" }\n}' },
              },
              { title: { en: "The lookup fails", zh: "查询失败" }, text: { en: "The harness runs the real function. No order has the ID 1042.", zh: "harness 执行真正的函数，但没有编号为 1042 的订单。" }, on: ["harness", "orders"], flow: [{ from: "harness", to: "orders", label: { en: "find 1042", zh: "查 1042" } }, { from: "orders", to: "harness", label: { en: "not found", zh: "找不到" } }] },
              {
                title: { en: "The error goes to the model", zh: "把错误告诉模型" },
                text: { en: "The program does not crash. The error becomes an ordinary result, marked `is_error`, that says what a correct ID looks like.", zh: "程序没有崩溃。错误也作为一条结果送回去，标上 `is_error`，并说明正确的编号是什么样子。" },
                on: ["harness", "model"],
                flow: [{ from: "harness", to: "model", label: { en: "error + hint", zh: "错误和提示" } }],
                panel: { title: { en: "Result 1", zh: "第 1 次结果" }, code: '{\n  "type": "tool_result",\n  "tool_use_id": "toolu_01",\n  "is_error": true,\n  "content": "No order 1042. Try the form A-1042."\n}' },
              },
              {
                title: { en: "It tries again", zh: "它再试一次" },
                text: { en: "The model sends a corrected request, and this lookup works.", zh: "模型发出改正后的请求，这次查到了。" },
                on: ["model", "harness", "orders"],
                flow: [{ from: "model", to: "harness", label: { en: "A-1042", zh: "A-1042" } }, { from: "harness", to: "orders", label: { en: "find A-1042", zh: "查 A-1042" } }, { from: "orders", to: "harness", label: { en: "shipped", zh: "已发货" } }],
                panel: { title: { en: "Result 2", zh: "第 2 次结果" }, code: '{\n  "type": "tool_result",\n  "tool_use_id": "toolu_02",\n  "content": "status: shipped, expected: Friday"\n}' },
              },
              { title: { en: "The customer gets an answer", zh: "顾客得到答复" }, text: { en: "The model turns the data into a sentence.", zh: "模型把数据写成一句话。" }, on: ["harness", "model", "customer"], flow: [{ from: "harness", to: "model", label: { en: "order data", zh: "订单数据" } }, { from: "model", to: "harness", label: { en: "final text", zh: "最后的回答" } }, { from: "harness", to: "customer", label: { en: "“On Friday”", zh: "“周五送到”" } }] },
            ],
          },
        },
        { type: "note", tone: "key", title: { en: "An error is information", zh: "报错也是信息" }, text: { en: "“Failed” leaves the model guessing. Say what went wrong and what to try next. Set a retry limit too, because some errors cannot be fixed by trying again.", zh: "只回一句“失败”，模型就只能猜。要写清楚哪里错了、下一步可以试什么。同时限制重试次数，因为有些错误再试多少次也没用。" } },
      ],
    },
    {
      id: "your-side-of-the-call",
      kind: "example",
      title: { en: "The harness side in code", zh: "Harness 这一侧的代码" },
      blocks: [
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
        { type: "p", text: { en: "**Parallel calls.** If the customer asks about two orders, the model may put two requests in one reply. You choose whether to run them one after another or at the same time. Either way, return one result for each request, all together in the next `user` message. The `id` shows which is which.", zh: "**并行调用。** 如果顾客问的是两个订单，模型可能在一次回复里写两个请求。先后执行还是同时执行，由你决定。无论哪种，每个请求都要有一条结果，并且全部放进紧接着的同一条 `user` 消息里，靠 `id` 区分谁是谁的。" } },
        { type: "code", lang: "json", title: { en: "Two results, one message", zh: "两条结果，放在一条消息里" }, code: `{
  "role": "user",
  "content": [
    { "type": "tool_result", "tool_use_id": "toolu_03",
      "content": "A-1042: shipped, expected Friday" },
    { "type": "tool_result", "tool_use_id": "toolu_04",
      "content": "A-1077: packing, not shipped yet" }
  ]
}` },
        { type: "p", text: { en: "Running calls at the same time is safe for independent lookups. If two calls change the same thing, such as an address and a shipment, run them in order.", zh: "互不相关的查询可以放心同时执行。如果两个调用会改动同一件事，比如改地址和发货，就按顺序来。" } },
      ],
    },
    {
      id: "write-descriptions",
      kind: "practice",
      title: { en: "Write descriptions the model can use", zh: "写出模型用得上的说明" },
      blocks: [
        { type: "p", text: { en: "The model chooses a tool by reading its name and description. Write them as you would for a new colleague on the first day.", zh: "模型靠名称和说明来挑工具。写的时候，就当是写给第一天上班的新同事。" } },
        {
          type: "table",
          head: [{ en: "Write", zh: "要写清" }, { en: "Example", zh: "例子" }],
          rows: [
            [{ en: "What it does", zh: "它做什么" }, { en: "Looks up one order by ID", zh: "按编号查询一个订单" }],
            [{ en: "When to use it", zh: "什么时候用" }, { en: "The customer asks about delivery", zh: "顾客询问配送情况时" }],
            [{ en: "What it does not do", zh: "它不做什么" }, { en: "Cannot cancel or change an order", zh: "不能取消或修改订单" }],
            [{ en: "What the input looks like", zh: "输入长什么样" }, { en: "`order_id`, such as A-1042", zh: "`order_id`，例如 A-1042" }],
            [{ en: "What comes back", zh: "会返回什么" }, { en: "Status, carrier, expected date", zh: "状态、承运商、预计送达日期" }],
          ],
        },
        {
          type: "sorter",
          data: {
            prompt: { en: "A shop agent has several tools. From each description alone, can the model tell when to choose it?", zh: "一个网店 agent 有好几个工具。只看说明，模型能判断什么时候该选它吗？" },
            bins: [
              { id: "clear", label: { en: "Clear choice", zh: "能选对" }, tone: "tool" },
              { id: "guess", label: { en: "Has to guess", zh: "只能猜" }, tone: "neutral" },
            ],
            items: [
              { label: { en: "get_data: Gets data.", zh: "get_data：获取数据。" }, bin: "guess", icon: "database", why: { en: "Which data? It could be orders, products or customers.", zh: "什么数据？订单、商品、顾客，都说得通。" } },
              { label: { en: "search_products: Find products by words in the name. Use before a purchase. For past orders use get_order.", zh: "search_products：按名称里的词查找商品。用于购买之前。查已有订单请用 get_order。" }, bin: "clear", icon: "search", why: { en: "It says when to use it and points to the right tool for the similar case.", zh: "写明了使用时机，还为容易混淆的情况指出了该用的工具。" } },
              { label: { en: "order_tool: Handles orders.", zh: "order_tool：处理订单。" }, bin: "guess", icon: "package", why: { en: "“Handles” could mean look up, change or cancel. A wrong guess here could cancel an order.", zh: "“处理”可以是查询、修改，也可以是取消。猜错了，可能会把订单取消掉。" } },
              { label: { en: "start_refund: Open a refund request for a delivered order. A person reviews it. Does not send money.", zh: "start_refund：为已送达的订单提交退款申请，由人工审核。不会直接退钱。" }, bin: "clear", icon: "money", why: { en: "The condition, the effect and the limit are all stated.", zh: "条件、作用和限制都写清楚了。" } },
              { label: { en: "lookup_v2: New version of lookup, faster.", zh: "lookup_v2：新版查询，更快。" }, bin: "guess", icon: "rocket", why: { en: "This is a note for developers. It does not say what is looked up.", zh: "这是写给开发者看的备注，没有说明到底查什么。" } },
            ],
          },
        },
        {
          type: "list",
          items: [
            { en: "If a person cannot tell two tools apart, merge them or rewrite both descriptions.", zh: "如果连人都分不清两个工具，就合并它们，或者把两份说明都重写。" },
            { en: "Return only what helps the next decision. A full database row fills the conversation with noise.", zh: "只返回对下一步有用的内容。把整行数据库记录都塞回去，对话里就全是杂音。" },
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
    { q: { en: "The model returns a `tool_use` block for `start_refund`. What has happened to the refund?", zh: "模型返回了一个 `start_refund` 的 `tool_use` 块。这时退款进行到哪一步了？" }, options: [{ en: "Nothing yet", zh: "什么都还没发生" }, { en: "It has been requested in the shop system", zh: "已经在网店系统里提交了" }, { en: "The money is on its way", zh: "钱已经在退回的路上" }], answer: 0, why: { en: "The block is only text. Something happens when the harness runs the function.", zh: "这个块只是文字。等 harness 执行了函数，事情才会真的发生。" } },
    { q: { en: "A tool times out. What should the harness do?", zh: "某个工具超时了，harness 该怎么做？" }, options: [{ en: "Leave out the result and call the model again", zh: "不给结果，直接再次调用模型" }, { en: "Send an empty result so the model does not worry", zh: "送一条空结果，免得模型受影响" }, { en: "Send a result marked as an error that explains the timeout", zh: "送回一条标记为错误的结果，说明超时了" }], answer: 2, why: { en: "Every request needs a result. A clear error lets the model retry, choose another way, or tell the customer.", zh: "每个请求都要有结果。错误写清楚了，模型才能选择重试、换个办法，或如实告诉顾客。" } },
    { q: { en: "The model keeps using `search_products` when customers ask about deliveries. What do you try first?", zh: "顾客问配送，模型却总去用 `search_products`。先试什么？" }, options: [{ en: "Make the function faster", zh: "让函数跑得更快" }, { en: "Rewrite both descriptions to say when each one applies", zh: "重写两个工具的说明，写明各自的使用时机" }, { en: "Turn off parallel calls", zh: "关掉并行调用" }], answer: 1, why: { en: "The choice is made from the name and description, so that is the place to fix it.", zh: "模型是根据名称和说明来选的，所以该从这里改起。" } },
  ],
  sources: [
    { label: "Claude docs: Define tools", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools" },
    { label: "Claude docs: Handle tool calls", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls" },
    { label: "Claude docs: Parallel tool use", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use" },
    { label: "Anthropic: Writing tools for agents", url: "https://www.anthropic.com/engineering/writing-tools-for-agents" },
  ],
};
