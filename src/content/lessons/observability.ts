import type { LessonBody } from "../types";

export const observability: LessonBody | null = {
  essence: {
    en: "Record every step of a run, so that when the answer is wrong you can find the step that broke.",
    zh: "把运行的每一步都记录下来，答案出错时才能找到出问题的那一步。",
  },
  sections: [
    {
      id: "wrong-without-an-error",
      kind: "idea",
      title: { en: "Wrong, and no error message", zh: "答案错了，却没有报错" },
      blocks: [
        { type: "p", text: { en: "A customer asks to return shoes that arrived 20 days ago. Your refund assistant politely says no, the limit is 14 days. The real limit is 30. No program crashed. The server log shows a successful request. So what went wrong?", zh: "客户想退 20 天前收到的鞋。你的退款助手礼貌地拒绝了，说期限是 14 天，而实际期限是 30 天。程序没有崩溃，服务器日志显示请求成功。那么问题出在哪里？" } },
        { type: "p", text: { en: "Perhaps the model misread the date. Perhaps a tool returned the wrong order. Perhaps the search found an old document. From the final answer alone you cannot tell. You need to see the steps between the question and the answer.", zh: "也许模型看错了日期，也许工具返回了别的订单，也许搜索找到了一份旧文档。只看最后的答案，无从判断。你需要看到从提问到回答之间的每一步。" } },
        { type: "p", text: { en: "**Observability** means that a system leaves enough records for you to explain what it did, even for a problem you did not expect. For an agent this matters more than usual, because the model chooses the path and each run can be different.", zh: "**可观测性**是指系统留下了足够的记录，让你能解释它做过什么，即使问题是事先没有预料到的。对 agent 来说这一点尤其重要：路线由模型选择，每次运行都可能不同。" } },
      ],
    },
    {
      id: "trace-and-spans",
      kind: "mechanism",
      title: { en: "One run is a trace, each step is a span", zh: "一次运行是一条 trace，每一步是一个 span" },
      blocks: [
        {
          type: "terms",
          items: [
            { term: { en: "Trace", zh: "Trace（追踪）" }, icon: "tree", text: { en: "The full record of one run, from the question to the answer.", zh: "一次运行的完整记录，从提问到回答。" } },
            { term: { en: "Span", zh: "Span（跨度）" }, icon: "timer", text: { en: "One step in that run, with a name, a start, an end and a status. A span can contain smaller spans.", zh: "运行中的一步，有名字、开始时间、结束时间和状态。一个 span 里还可以包含更小的 span。" } },
            { term: { en: "Attribute", zh: "Attribute（属性）" }, icon: "json", text: { en: "A detail stored on a span, such as the model name or the number of tokens.", zh: "记在 span 上的细节，例如模型名或 token 数。" } },
          ],
        },
        { type: "p", text: { en: "Drawn on a time line, a trace shows what ran inside what, and where the time went.", zh: "把 trace 画在时间轴上，就能看出各步骤的包含关系，以及时间花在哪里。" } },
        {
          type: "chart",
          data: {
            title: { en: "One refund question, from start to end", zh: "一次退款咨询，从头到尾" },
            note: { en: "Times are an example.", zh: "时间为示例。" },
            rows: [{ label: { en: "Whole run", zh: "整次运行" }, sub: { en: "refund-assistant", zh: "refund-assistant" }, tone: "harness" }, { label: { en: "Model call 1", zh: "第一次模型调用" }, sub: { en: "decides to look up the order", zh: "决定查询订单" }, tone: "model" }, { label: { en: "Order lookup", zh: "查询订单" }, sub: { en: "lookup_order", zh: "lookup_order" }, tone: "tool" }, { label: { en: "Policy search", zh: "搜索规则" }, sub: { en: "search_policy", zh: "search_policy" }, tone: "tool" }, { label: { en: "Model call 2", zh: "第二次模型调用" }, sub: { en: "writes the answer", zh: "写出回答" }, tone: "model" }],
            steps: [
              { title: { en: "The customer waits 4.1 seconds", zh: "顾客等了 4.1 秒" }, text: { en: "Without a trace, this is all you know.", zh: "没有 trace，你只知道这个数字。" }, axis: { en: "Seconds since the question", zh: "提问之后的秒数" }, max: 4.1, bars: [{ from: 0, to: 4.1, shown: { en: "4.1 s", zh: "4.1 秒" } }, null, null, null, null] },
              { title: { en: "Each step is a span", zh: "每一步是一个 span" }, text: { en: "The steps run one after another inside the whole run. Each bar starts where the one before it ended.", zh: "各个步骤在整次运行里依次进行，每一条都从上一条结束的地方开始。" }, axis: { en: "Seconds since the question", zh: "提问之后的秒数" }, max: 4.1, bars: [{ from: 0, to: 4.1, shown: { en: "4.1 s", zh: "4.1 秒" } }, { from: 0, to: 1.2, shown: { en: "1.2 s", zh: "1.2 秒" } }, { from: 1.2, to: 1.4, shown: { en: "0.2 s", zh: "0.2 秒" } }, { from: 1.4, to: 1.8, shown: { en: "0.4 s", zh: "0.4 秒" } }, { from: 1.8, to: 4.1, shown: { en: "2.3 s", zh: "2.3 秒" } }] },
              { title: { en: "Where the time went", zh: "时间花在哪里" }, text: { en: "The second model call takes more than half of the wait. A faster order lookup would save almost nothing.", zh: "第二次模型调用占了等待时间的一半以上。把查询订单做得再快，也几乎省不出时间。" }, axis: { en: "Seconds since the question", zh: "提问之后的秒数" }, max: 4.1, bars: [null, { from: 0, to: 1.2, shown: { en: "1.2 s", zh: "1.2 秒" } }, { from: 1.2, to: 1.4, shown: { en: "0.2 s", zh: "0.2 秒" } }, { from: 1.4, to: 1.8, shown: { en: "0.4 s", zh: "0.4 秒" } }, { from: 1.8, to: 4.1, shown: { en: "2.3 s", zh: "2.3 秒" }, mark: "bad" }] },
            ],
          },
        },
        { type: "p", text: { en: "The harness is the right place to record this, because every model call and every tool call passes through it.", zh: "记录这些的最佳位置是 harness，因为每次模型调用和工具调用都要经过它。" } },
        { type: "fold", title: { en: "Run it yourself: mini_trace.py", zh: "自己运行：mini_trace.py" }, blocks: [
          { type: "p", text: { en: "This program runs as it is and prints one line for each finished span.", zh: "这个程序可以直接运行，每结束一个 span 就输出一行。" } },
          { type: "code", lang: "python", title: { en: "mini_trace.py", zh: "mini_trace.py" }, code: "import json, time, uuid\nfrom contextlib import contextmanager\n\nTRACE_ID = uuid.uuid4().hex\nstack = []  # spans that are open right now\n\n@contextmanager\ndef span(name, **attributes):\n    record = {\n        \"trace_id\": TRACE_ID,\n        \"span_id\": uuid.uuid4().hex[:16],\n        \"parent_id\": stack[-1][\"span_id\"] if stack else None,\n        \"name\": name,\n        \"attributes\": attributes,\n        \"status\": \"unset\",\n    }\n    stack.append(record)\n    start = time.perf_counter()\n    try:\n        yield record[\"attributes\"]\n    except Exception as error:\n        record[\"status\"] = \"error\"\n        record[\"attributes\"][\"error.type\"] = type(error).__name__\n        raise\n    finally:\n        record[\"ms\"] = round((time.perf_counter() - start) * 1000)\n        stack.pop()\n        print(json.dumps(record))  # one line per finished span\n\nwith span(\"invoke_agent refund-assistant\"):\n    with span(\"chat\", model=\"claude-sonnet-5-6\") as info:\n        time.sleep(0.2)  # the model call goes here\n        info[\"output_tokens\"] = 41\n    with span(\"execute_tool lookup_order\", order_id=\"A1042\") as info:\n        time.sleep(0.05)  # the tool call goes here\n        info[\"delivered\"] = \"2026-12-05\"" },
        ] },
        {
          type: "table",
          head: [{ en: "Step", zh: "步骤" }, { en: "Record", zh: "要记录什么" }, { en: "It answers", zh: "能回答的问题" }],
          rows: [
            [{ en: "Whole run", zh: "整次运行" }, { en: "Run id, version of the prompt and the code, final status", zh: "运行编号、提示词和代码的版本、最终状态" }, { en: "Did this start with yesterday's change?", zh: "是不是昨天的改动引起的？" }],
            [{ en: "Model call", zh: "模型调用" }, { en: "Model, tokens in and out, time, why it stopped", zh: "模型名、输入和输出 token、耗时、停止原因" }, { en: "Why is it slow or expensive? Was the answer cut off?", zh: "为什么慢、为什么贵？回答是不是被截断了？" }],
            [{ en: "Tool call", zh: "工具调用" }, { en: "Tool, input, size and source of the result, error", zh: "工具名、输入、结果的大小和来源、错误" }, { en: "Did it ask for the right thing? What came back?", zh: "它请求的内容对吗？返回了什么？" }],
            [{ en: "Permission check", zh: "权限检查" }, { en: "Action, decision, who or which rule decided", zh: "动作、决定、由谁或哪条规则决定" }, { en: "Who allowed this?", zh: "这是谁批准的？" }],
            [{ en: "Context change", zh: "上下文变化" }, { en: "When old messages were summarised or removed", zh: "旧消息在何时被总结或删除" }, { en: "Did the summary lose something important?", zh: "摘要是否漏掉了重要的信息？" }],
          ],
        },
      ],
    },
    {
      id: "find-the-broken-step",
      kind: "example",
      title: { en: "Find the broken step", zh: "找到出错的步骤" },
      blocks: [
        { type: "p", text: { en: "Here is the recorded run with the wrong refusal. Go through it one step at a time. In each step, compare what went in with what came out, and stop at the first place where good input became bad output.", zh: "这就是那次错误拒绝的运行记录。请逐步检查，对照每一步的输入和输出，找到第一个“输入没问题、输出却错了”的地方。" } },
        {
          type: "scene",
          scene: {
            title: { en: "Why did it say 14 days?", zh: "它为什么说是 14 天？" },
            cols: 5,
            rows: 2,
            nodes: [
              { id: "customer", label: { en: "Customer", zh: "客户" }, icon: "user", tone: "human", col: 1, row: 1 },
              { id: "chat1", label: { en: "Model call 1", zh: "模型调用一" }, icon: "brain", tone: "model", col: 2, row: 1 },
              { id: "order", label: { en: "lookup_order", zh: "查订单" }, icon: "package", tone: "tool", col: 3, row: 1 },
              { id: "policy", label: { en: "search_policy", zh: "查规则" }, icon: "search", tone: "tool", col: 4, row: 1 },
              { id: "chat2", label: { en: "Model call 2", zh: "模型调用二" }, icon: "brain", tone: "model", col: 5, row: 1 },
              { id: "files", label: { en: "Policy files", zh: "规则文件" }, icon: "folder", tone: "data", col: 4, row: 2 },
            ],
            edges: [["customer", "chat1"], ["chat1", "order"], ["order", "policy"], ["policy", "chat2"], ["policy", "files"]],
            steps: [
              {
                title: { en: "Start at the wrong answer", zh: "从错误答案开始" },
                text: { en: "The last model call wrote “14 days”. Did it invent the number, or read it somewhere?", zh: "最后一次模型调用写出了“14 天”。这个数字是它编的，还是从哪里读到的？" },
                on: ["chat2"],
                card: { title: { en: "Model call 2: output", zh: "第二次模型调用：输出" }, by: "model", chat: [{ by: "model", text: { en: "Sorry, returns are only possible within 14 days of delivery.", zh: "抱歉，只能在送达后 14 天内退货。" } }], rows: [{ name: { en: "Status", zh: "状态" }, value: { en: "no error", zh: "没有错误" } }] },
              },
              {
                title: { en: "Look at what it received", zh: "检查它收到的内容" },
                text: { en: "The input already says 14 days. The model repeated what it was given, so this step is fine.", zh: "输入里已经写着 14 天。模型只是复述了收到的资料，所以这一步没有问题。" },
                on: ["policy", "chat2"],
                flow: [{ from: "policy", to: "chat2", label: { en: "“14 days”", zh: "“14 天”" } }],
                card: { title: { en: "Model call 2: input", zh: "第二次模型调用：输入" }, by: "harness", rows: [{ name: { en: "From lookup_order", zh: "来自 lookup_order" }, value: { en: "A1042, delivered 2026-12-05", zh: "A1042，送达日期 2026-12-05" } }, { name: { en: "From search_policy", zh: "来自 search_policy" }, value: { en: "Items can be returned within 14 days.", zh: "商品可在 14 天内退货。" }, mark: "bad" }] },
              },
              {
                title: { en: "Check the order", zh: "检查订单" },
                text: { en: "The right order, the right date. This step is fine too.", zh: "订单和日期都正确，这一步同样没有问题。" },
                on: ["chat1", "order"],
                flow: [{ from: "chat1", to: "order", label: { en: "A1042", zh: "A1042" } }],
                card: { title: { en: "lookup_order", zh: "lookup_order" }, by: "tool", rows: [{ name: { en: "Asked for", zh: "查询" }, value: { en: "A1042", zh: "A1042" } }, { name: { en: "Item", zh: "商品" }, value: { en: "running shoes", zh: "跑鞋" } }, { name: { en: "Delivered", zh: "送达日期" }, value: { en: "2026-12-05", zh: "2026-12-05" }, mark: "good" }, { name: { en: "Time", zh: "用时" }, value: { en: "212 ms", zh: "212 毫秒" } }, { name: { en: "Status", zh: "状态" }, value: { en: "no error", zh: "没有错误" } }] },
              },
              {
                title: { en: "Check the policy search", zh: "检查规则搜索" },
                text: { en: "The question was good. The result came from a file from 2023. Here good input became bad output.", zh: "搜索词没有问题，结果却来自 2023 年的文件。正确的输入在这一步变成了错误的输出。" },
                on: ["policy", "files"],
                flow: [{ from: "files", to: "policy", label: { en: "old file", zh: "旧文件" } }],
                card: { title: { en: "search_policy", zh: "search_policy" }, by: "tool", rows: [{ name: { en: "Searched for", zh: "搜索词" }, value: { en: "return period shoes", zh: "鞋子 退货期限" } }, { name: { en: "Found in", zh: "来自文件" }, value: { en: "returns-2023.md", zh: "returns-2023.md" }, mark: "bad" }, { name: { en: "Score", zh: "得分" }, value: { en: "0.83", zh: "0.83" } }, { name: { en: "Time", zh: "用时" }, value: { en: "388 ms", zh: "388 毫秒" } }, { name: { en: "Status", zh: "状态" }, value: { en: "no error", zh: "没有错误" } }] },
              },
              {
                title: { en: "Find the cause", zh: "找到原因" },
                text: { en: "The new file exists, but nobody added it to the search index. A better prompt or a stronger model would not have helped.", zh: "新文件已经存在，但没有人把它加入搜索索引。修改提示词或换用更强的模型都解决不了这个问题。" },
                on: ["files"],
                card: { title: { en: "Files and index", zh: "文件与索引" }, by: "data", table: { head: [{ en: "File", zh: "文件" }, { en: "In the index?", zh: "在索引里吗？" }], rows: [{ cells: [{ en: "returns-2023.md", zh: "returns-2023.md" }, { en: "yes", zh: "在" }], mark: "bad" }, { cells: [{ en: "returns-2026.md", zh: "returns-2026.md" }, { en: "no", zh: "不在" }], mark: "bad" }] } },
              },
              { title: { en: "Fix it and keep the case", zh: "修复，并保留案例" }, text: { en: "Update the index and remove the old file. Then turn this run into an eval task, so the mistake cannot return unnoticed.", zh: "更新索引，移除旧文件，再把这次运行变成一道评测题，以后同样的错误再出现就能马上发现。" }, on: ["customer", "chat1", "order", "policy", "chat2", "files"], flow: [{ from: "files", to: "policy", label: { en: "“30 days”", zh: "“30 天”" } }, { from: "policy", to: "chat2", label: { en: "“30 days”", zh: "“30 天”" } }] },
            ],
          },
        },
        { type: "note", tone: "key", title: { en: "No step reported an error", zh: "没有一步报错" }, text: { en: "All statuses were clean. What revealed the cause was the `source` recorded on the search span. Record where information came from, as well as whether the call worked.", zh: "所有状态都正常，查明原因靠的是搜索 span 上记录的 `source`。除了记录调用是否成功，还要记录信息来自哪里。" } },
      ],
    },
    {
      id: "logs-hold-secrets",
      kind: "practice",
      title: { en: "Logs contain private data", zh: "日志包含隐私信息" },
      blocks: [
        { type: "p", text: { en: "A full trace can contain everything a customer typed and everything your tools returned: names, addresses, passwords pasted by mistake. Often more people can open the logs than the original database. Decide what to keep before you switch recording on.", zh: "一条完整的 trace 可能包含客户输入的全部内容和工具返回的全部内容：姓名、地址，甚至误贴的密码。能打开日志的人，往往比能打开原始数据库的人还多。所以在开启记录之前，先决定保留什么。" } },
        {
          type: "table",
          head: [{ en: "Usually safe to keep", zh: "通常可以保留" }, { en: "Keep only with a reason, and protected", zh: "有理由才保留，并加以保护" }, { en: "Never record", zh: "绝不记录" }],
          rows: [
            [{ en: "Step names, times, token counts", zh: "步骤名、耗时、token 数" }, { en: "Full prompts and answers", zh: "完整的提示词和回答" }, { en: "Passwords and API keys", zh: "密码和 API key" }],
            [{ en: "Tool names, error types", zh: "工具名、错误类型" }, { en: "Tool inputs and results", zh: "工具的输入和结果" }, { en: "Payment card numbers", zh: "银行卡号" }],
            [{ en: "File names and versions, if they reveal nothing private", zh: "不涉及隐私的文件名和版本" }, { en: "Customer or order numbers", zh: "客户编号或订单编号" }, { en: "Login cookies and tokens", zh: "登录 cookie 和令牌" }],
          ],
        },
        {
          type: "list",
          items: [
            { en: "**Remove secrets before writing.** Once a password is in a log, it is also in the backups.", zh: "**写入之前就去掉敏感信息。** 密码一旦进了日志，也就进了备份。" },
            { en: "**Set an end date.** Delete full text sooner than plain numbers.", zh: "**设定保存期限。** 完整文字要比单纯的数字更早删除。" },
            { en: "**Limit who can read it,** and record who did.", zh: "**限制查看权限，** 并记录谁看过。" },
            { en: "**Keep all failed runs and a sample of good ones** if storing everything costs too much.", zh: "**如果全部保存成本太高，** 就保留所有失败的运行，对成功的运行只抽样保留。" },
          ],
        },
        { type: "p", text: { en: "With traces in place, start with four numbers per day: share of failed runs, time per run, cost per run, and steps per run. When one of them jumps, open a few traces from that day and read them.", zh: "有了 trace，可以先每天看四个数字：失败的比例、每次运行的耗时、费用和步数。如果某个数字突然变化，就打开当天的几条 trace 查看。" } },
      ],
    },
    {
      id: "opentelemetry",
      kind: "tools",
      title: { en: "A shared format: OpenTelemetry", zh: "通用格式：OpenTelemetry" },
      blocks: [
        { type: "p", text: { en: "If every tool stored traces in its own way, changing tools would mean recording everything anew. **OpenTelemetry** is an open standard with libraries for creating traces, metrics and logs and sending them on. You record once and choose where to view the data.", zh: "如果每个工具都用自己的格式保存 trace，更换工具就要重新实现记录。**OpenTelemetry** 是一套开放标准，并提供开发库，用来生成和发送 trace、指标和日志。记录只做一次，在哪里查看由你选择。" } },
        { type: "p", text: { en: "It also has a set of agreed names for AI steps, such as `invoke_agent`, `chat` and `execute_tool`, and attributes such as `gen_ai.request.model`. These names are still marked as in development, so they can change. The standard treats message text and tool inputs as opt-in, because they may be sensitive.", zh: "它还为 AI 相关步骤约定了统一的名称，例如 `invoke_agent`、`chat`、`execute_tool`，以及 `gen_ai.request.model` 这样的属性。这部分仍标记为开发中，名称可能会变。消息正文和工具输入可能含敏感信息，标准把它们定为主动开启才记录。" } },
        { type: "p", text: { en: "Claude Code can send its own records this way. Recording is off until you turn it on. Prompt text and tool details are left out unless you ask for them with extra settings.", zh: "Claude Code 也能这样发送自己的运行记录。默认关闭，需要你主动打开。提示词正文和工具细节默认不包含，要用额外的设置才会加入。" } },
        { type: "code", lang: "bash", title: { en: "See Claude Code's records in a collector on your computer", zh: "把 Claude Code 的记录发到本机的收集程序" }, code: "export CLAUDE_CODE_ENABLE_TELEMETRY=1\nexport OTEL_METRICS_EXPORTER=otlp\nexport OTEL_LOGS_EXPORTER=otlp\nexport OTEL_EXPORTER_OTLP_PROTOCOL=grpc\nexport OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4317\n\n# Traces are a beta feature and need two more settings\nexport CLAUDE_CODE_ENHANCED_TELEMETRY_BETA=1\nexport OTEL_TRACES_EXPORTER=otlp\n\nclaude" },
      ],
    },
  ],
  tools: [
    { name: "OpenTelemetry", brand: "opentelemetry", url: "https://opentelemetry.io/docs/", text: { en: "The open standard for recording. Use it as the base, whichever viewer you choose.", zh: "记录数据的开放标准。无论选哪种查看工具，都可以以它为基础。" } },
    { name: "Grafana Tempo", brand: "grafana", url: "https://grafana.com/oss/tempo/", text: { en: "Open-source storage for traces, viewed in Grafana beside your other charts.", zh: "开源的 trace 存储，可以在 Grafana 里和其他图表一起查看。" } },
    { name: "LangSmith", brand: "langsmith", url: "https://docs.langchain.com/langsmith/observability", text: { en: "A service made for AI apps: read traces, and turn a bad run into a test.", zh: "面向 AI 应用的服务：查看 trace，并把失败的运行变成测试。" } },
    { name: "Claude Code monitoring", brand: "claude-code", url: "https://code.claude.com/docs/en/monitoring-usage", text: { en: "Which usage, cost and tool records Claude Code can export.", zh: "说明 Claude Code 能导出哪些用量、费用和工具记录。" } },
  ],
  quiz: [
    { q: { en: "In a trace, a tool received a correct order number and returned a different customer's order. The model then answered wrongly. Which step is broken?", zh: "一条 trace 显示：工具收到了正确的订单号，却返回了另一位客户的订单，随后模型给出了错误答案。出错的是哪一步？" }, options: [{ en: "The final model call", zh: "最后一次模型调用" }, { en: "The customer's question", zh: "客户的提问" }, { en: "The tool call", zh: "工具调用" }], answer: 2, miss: { 0: { en: "Its answer matched the data it was given. Look one step earlier.", zh: "它的回答与收到的数据一致。请往前看一步。" }, 1: { en: "The right order number reached the tool, so the question was understood.", zh: "工具收到了正确的订单号，说明提问没有被误解。" } }, why: { en: "It is the first step where good input became bad output. The model only worked with what it was given.", zh: "它是第一个“输入正确、输出错误”的步骤，模型只是使用了收到的内容。" } },
    { q: { en: "A span can have a clean status although the step returned wrong information.", zh: "一个 span 的状态正常，这一步返回的信息仍有可能是错误的。" }, answer: true, why: { en: "Status tells you whether the call failed. To judge the content, look at inputs, outputs and sources, or use evals.", zh: "状态只说明调用是否失败。要判断内容是否正确，需要查看输入、输出和来源，或者使用评测。" } },
    { q: { en: "An agent quoted an outdated price. Which records help you find the step that went wrong? Choose all that apply.", zh: "一个 agent 报出了过时的价格。哪些记录能帮你找到出错的步骤？" }, options: [{ en: "The total time of the run", zh: "整次运行的总耗时" }, { en: "The source of each search result", zh: "每条搜索结果的来源" }, { en: "The input and output of each step", zh: "每一步的输入和输出" }, { en: "The number of runs on that day", zh: "当天的运行次数" }], answer: [1, 2], miss: { 0: { en: "It tells you how slow the run was. A wrong price can arrive quickly.", zh: "它只能说明快慢，而过时的价格也可以很快返回。" }, 3: { en: "It tells you how busy the agent was, and nothing about this one run.", zh: "它只能说明 agent 当天有多忙，与这一次运行无关。" } }, why: { en: "Inputs and outputs show where the old price first appeared, and the source shows which file it came from. The total time tells you about speed, which is a different problem.", zh: "输入和输出能显示旧价格最早出现在哪一步，来源能说明它出自哪份文件。总耗时只反映速度，与这个问题无关。" } },
    { q: { en: "You want to debug more easily and think about recording every full prompt. What is the best first step?", zh: "为了方便排查，你考虑记录每一条完整的提示词。最好先做什么？" }, options: [{ en: "Record everything now and remove private data later", zh: "先全部记录，以后再清除隐私数据" }, { en: "Decide what is removed, who can read it and when it is deleted", zh: "先确定去掉哪些内容、谁能查看、何时删除" }, { en: "Give the whole team access so that problems are found sooner", zh: "先让全组都能查看，以便更早发现问题" }], answer: 1, miss: { 0: { en: "By then, copies may already be in backups and other systems.", zh: "到那时，副本可能已经进入备份和其他系统。" }, 2: { en: "More people would see private data before any rule protects it.", zh: "还没有任何保护规则，就会有更多人看到隐私数据。" } }, why: { en: "Full text is useful and also sensitive. Once a secret is in a log, it is also in the backups, so the rules must come first.", zh: "完整文字很有用，也很敏感。敏感信息一旦写入日志，也会进入备份，所以要先定规则。" } },
  ],
  sources: [
    { label: "OpenTelemetry: Traces", url: "https://opentelemetry.io/docs/concepts/signals/traces/" },
    { label: "OpenTelemetry: GenAI semantic conventions", url: "https://github.com/open-telemetry/semantic-conventions-genai" },
    { label: "Claude Code: Monitoring", url: "https://code.claude.com/docs/en/monitoring-usage" },
    { label: "Anthropic: Demystifying evals for AI agents", url: "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents" },
  ],
};
