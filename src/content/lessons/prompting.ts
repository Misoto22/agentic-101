import type { LessonBody } from "../types";

export const prompting: LessonBody | null = {
  essence: {
    en: "Tell the model what it cannot know: the goal, the background, the limits, and what finished looks like.",
    zh: "把模型不可能知道的事告诉它：目标、背景、限制，以及怎样才算完成。",
  },
  sections: [
    {
      id: "the-new-colleague",
      kind: "idea",
      title: { en: "A capable colleague on day one", zh: "一位能力很强的新同事" },
      blocks: [
        { type: "p", text: { en: "You ask a new colleague to “sort out lunch for Friday”. They are capable, so they order twelve pizzas. You wanted a table for eight, near the office, with something for Ana, who does not eat gluten. Nobody made a mistake with the pizzas. The request left out what mattered.", zh: "你对新来的同事说：“周五的午饭你安排一下。”他能力很强，订了十二张披萨。但你想要的是公司附近一张八人桌，还要有适合 Ana 的菜，因为她不吃麸质。订披萨本身没有错，只是你的要求漏掉了重要信息。" } },
        { type: "p", text: { en: "A model starts every job like that colleague. It knows a lot about the world and nothing about your Friday. A **prompt** is the text you give it before it answers. In an agent, that text comes from several places, and the harness, the program around the model, puts them together.", zh: "模型每次接到任务，都像这位新同事：它对世界了解很多，对你的周五一无所知。在它回答之前，你交给它的文字就叫**提示词**（prompt）。在 agent 里，这些文字来自好几个地方，由 harness，也就是模型外面的那个程序，组合在一起。" } },
        {
          type: "terms",
          items: [
            { term: { en: "System prompt", zh: "系统提示词" }, icon: "harness", text: { en: "Written by whoever builds the agent. It says what the agent is for and which rules hold in every conversation.", zh: "由开发 agent 的人编写，说明它的用途，以及哪些规则在每次对话中都有效。" } },
            { term: { en: "User message", zh: "用户消息" }, icon: "user", text: { en: "What the person wants now. It changes with every task.", zh: "用户此刻想要什么，每个任务都不一样。" } },
            { term: { en: "Tool description", zh: "工具说明" }, icon: "tool", text: { en: "A label on each tool: what it does, when to use it, what it does not return. The model picks tools by reading these.", zh: "每个工具附带的说明：它做什么，什么时候用，哪些内容它不会返回。模型根据这些说明选择工具。" } },
            { term: { en: "Project file", zh: "项目说明文件" }, icon: "file", text: { en: "Facts about one project, kept beside the code. Claude Code reads `CLAUDE.md`. `AGENTS.md` is an open format that many coding agents read.", zh: "写着某个项目的情况，和代码放在一起。Claude Code 读 `CLAUDE.md`；`AGENTS.md` 是一种开放格式，很多编程 agent 都会读。" } },
          ],
        },
      ],
    },
    {
      id: "one-request",
      kind: "mechanism",
      title: { en: "Four authors, one request", zh: "四个来源，一个请求" },
      blocks: [
        { type: "p", text: { en: "You typed one line. Watch how much text the model really receives, and who wrote each part. The order below follows Claude Code.", zh: "你只输入了一行字。下面展示模型实际收到多少内容，以及每一部分由谁编写，顺序以 Claude Code 为例。" } },
        {
          type: "scene",
          scene: {
            title: { en: "“The dates on invoices are wrong”", zh: "“发票上的日期不对”" },
            cols: 3,
            rows: 3,
            nodes: [
              { id: "system", label: { en: "System prompt", zh: "系统提示词" }, icon: "text", tone: "harness", col: 1, row: 1 },
              { id: "tools", label: { en: "Tool descriptions", zh: "工具说明" }, icon: "tool", tone: "tool", col: 2, row: 1 },
              { id: "you", label: { en: "You", zh: "你" }, icon: "user", tone: "human", col: 1, row: 2 },
              { id: "harness", label: { en: "Harness", zh: "Harness" }, icon: "harness", tone: "harness", col: 2, row: 2 },
              { id: "model", label: { en: "Model", zh: "模型" }, icon: "brain", tone: "model", col: 3, row: 2 },
              { id: "file", label: { en: "CLAUDE.md", zh: "CLAUDE.md" }, icon: "file", tone: "data", col: 2, row: 3 },
            ],
            edges: [["system", "harness"], ["tools", "harness"], ["you", "harness"], ["file", "harness"], ["harness", "model"]],
            steps: [
              {
                title: { en: "Tools are described", zh: "先说明有哪些工具" },
                text: { en: "The harness lists the tools with their descriptions. The people who built the tools wrote this text.", zh: "harness 列出工具和各自的说明。这些文字由开发工具的人编写。" },
                on: ["tools", "harness"],
                flow: [{ from: "tools", to: "harness", label: { en: "descriptions", zh: "工具说明" } }],
                panel: { title: { en: "One tool description", zh: "其中一个工具的说明" }, code: { en: "run_tests\nRuns the test suite and returns failures only.\nUse it after every code change.\nPass a file name to run one file.\nIt does not return passing tests.", zh: "run_tests\n运行测试，只返回失败的项目。\n每次改完代码后使用。\n传入文件名，可以只运行一个文件。\n通过的测试不会列出来。" } },
              },
              {
                title: { en: "The standing rules", zh: "加上长期规则" },
                text: { en: "The system prompt sets the job and how to behave. It is the same for every user of this agent.", zh: "系统提示词交代工作内容和做事方式，对使用这个 agent 的所有人都相同。" },
                on: ["system", "harness"],
                flow: [{ from: "system", to: "harness", label: { en: "rules", zh: "规则" } }],
                panel: { title: { en: "System prompt (shortened)", zh: "系统提示词（节选）" }, code: { en: "You help people change code in their project.\nRead a file before you edit it.\nAsk before you delete anything you did not create.", zh: "你帮助用户修改他们项目里的代码。\n改文件之前先读一遍。\n不是你创建的东西，删除前先询问。" } },
              },
              {
                title: { en: "Facts about this project", zh: "加上项目情况" },
                text: { en: "Claude Code sends `CLAUDE.md` as a message placed after the system prompt. Your team wrote it.", zh: "Claude Code 把 `CLAUDE.md` 作为一条消息，放在系统提示词后面。它由你的团队编写。" },
                on: ["file", "harness"],
                flow: [{ from: "file", to: "harness", label: { en: "project facts", zh: "项目情况" } }],
                panel: { title: { en: "CLAUDE.md", zh: "CLAUDE.md" }, code: { en: "- Run tests with: pnpm test\n- Dates are stored in UTC and shown in the\n  customer's time zone.\n- Never edit files in src/generated/.", zh: "- 运行测试：pnpm test\n- 日期按 UTC 存储，显示时换成客户所在时区。\n- 不要改 src/generated/ 里的文件。" } },
              },
              { title: { en: "Your request", zh: "加上你的要求" }, text: { en: "Last comes the line you typed. It is the only part about today's problem.", zh: "最后是你输入的那行字。只有它涉及今天的问题。" }, on: ["you", "harness"], flow: [{ from: "you", to: "harness", label: { en: "fix the dates", zh: "修日期" } }] },
              {
                title: { en: "Sent as one request", zh: "合成一个请求发出" },
                text: { en: "The model reads it all together. Because the project file mentions time zones, it has a good first place to look.", zh: "模型一次读完全部内容。项目文件里提到了时区，它就知道应该先从哪里查起。" },
                on: ["harness", "model"],
                flow: [{ from: "harness", to: "model", label: { en: "all of it", zh: "全部内容" } }],
                card: { title: { en: "What the model receives", zh: "模型收到的内容" }, by: "harness", rows: [{ name: { en: "Tools", zh: "工具" }, value: { en: "run_tests, read_file, edit_file", zh: "run_tests, read_file, edit_file" } }, { name: { en: "System", zh: "系统" }, value: { en: "You help people change code...", zh: "你帮助用户修改代码……" } }, { name: { en: "CLAUDE.md", zh: "CLAUDE.md" }, value: { en: "Dates are stored in UTC...", zh: "日期按 UTC 存储……" } }, { name: { en: "You", zh: "你" }, value: { en: "The dates on invoices are wrong", zh: "发票上的日期不对" } }] },
              },
            ],
          },
        },
        { type: "p", text: { en: "All of this is text the model weighs. It is guidance, and nothing here is locked. If something must never happen, such as deleting a customer record, block it in code as well.", zh: "这些都是供模型权衡的文字，只起引导作用，没有强制力。绝对不能发生的事，例如删除客户记录，还要在代码中阻止。" } },
      ],
    },
    {
      id: "before-and-after",
      kind: "example",
      title: { en: "The same task, written twice", zh: "同一个任务，两种写法" },
      blocks: [
        { type: "p", text: { en: "Here is a request to a coding agent, before and after. The project is invented. The first version forces the agent to guess which dates, wrong in what way, and when to stop.", zh: "下面是交给编程 agent 的一个任务，改写前和改写后。项目是虚构的。第一种写法中，是哪些日期、错在哪里、做到什么程度算完成，都要由 agent 猜测。" } },
        { type: "code", lang: "text", title: { en: "Before", zh: "改写前" }, code: "The dates on invoices are wrong, please fix." },
        {
          type: "code",
          lang: "text",
          title: { en: "After", zh: "改写后" },
          code: `Goal: invoices must show the date in the customer's time zone.

What happens now: a customer in Sydney paid on 3 March at 08:00
local time. The PDF says 2 March. The web page is correct.

Where to look: the PDF is made in src/invoices/pdf.ts. The web page
uses formatDate() in src/lib/dates.ts.

Limits: do not change how dates are stored. Do not add a library.

Done when: a new test covers the Sydney case, it fails before your
change and passes after it, and all other tests still pass.

Report: the cause in two sentences, then the files you changed.`,
        },
        { type: "p", text: { en: "The second version is longer because it holds facts, not because it is stricter. It does not list the steps. How to find and fix the bug is the part the model is good at.", zh: "第二种更长，是因为它提供了更多事实，语气并没有更严厉。它没有规定步骤，因为查找和修复问题是模型擅长的部分。" } },
        {
          type: "table",
          head: [{ en: "Part", zh: "内容" }, { en: "Question it answers", zh: "回答的问题" }, { en: "If you leave it out", zh: "遗漏的后果" }],
          rows: [
            [{ en: "Goal", zh: "目标" }, { en: "What should be true afterwards, and why?", zh: "完成后应该是什么样，为什么？" }, { en: "It solves a nearby problem", zh: "它解决了另一个相近的问题" }],
            [{ en: "Context", zh: "背景" }, { en: "What do you know that it cannot see?", zh: "你知道而它看不到的是什么？" }, { en: "It guesses, or searches for a long time", zh: "它只能猜测，或者花很长时间查找" }],
            [{ en: "Limits", zh: "限制" }, { en: "What must stay as it is?", zh: "什么必须保持不变？" }, { en: "The fix changes too much", zh: "改动范围过大" }],
            [{ en: "Done", zh: "完成标准" }, { en: "Which check shows it worked?", zh: "哪项检查能证明任务已完成？" }, { en: "It stops when the work looks finished", zh: "看起来完成了，它就停止" }],
            [{ en: "Examples", zh: "例子" }, { en: "What does a good answer look like?", zh: "好的结果是什么样？" }, { en: "Tone and layout vary", zh: "语气和版式每次都不同" }],
            [{ en: "Output format", zh: "输出格式" }, { en: "Who or what reads the answer?", zh: "结果由谁阅读，或由什么程序读取？" }, { en: "You reformat it by hand", zh: "你需要手动整理格式" }],
          ],
        },
        { type: "note", tone: "key", title: { en: "A quick check", zh: "一个简单的检验" }, text: { en: "Imagine giving the text to a colleague who has never seen the project. Whatever they would have to ask you, write it down now. For a small, obvious job, one line is enough.", zh: "设想把这段话交给一位没接触过项目的同事。凡是他需要问你的内容，现在就写进去。任务简单明确时，一行就够。" } },
      ],
    },
    {
      id: "answers-for-programs",
      kind: "example",
      title: { en: "When a program reads the answer", zh: "由程序读取结果时" },
      blocks: [
        { type: "p", text: { en: "A person can read an answer in any layout. A program cannot. Suppose every customer email must become a support ticket. “Reply in JSON” in the prompt usually works, and one day a field is missing and the next step breaks. JSON is a common text format for data, made of names and values.", zh: "人可以看懂任何版式的结果，程序不行。假设每封客户邮件都要变成一张工单。在提示词里写“用 JSON 回答”，多数时候有效，但只要有一次缺少某个字段，后面的步骤就会出错。JSON 是一种常见的数据文本格式，由名称和对应的值组成。" } },
        { type: "p", text: { en: "**Structured outputs** solve this in the API. You send a **schema**, a description of the fields and their types, and the reply follows it.", zh: "**结构化输出**（structured outputs）在 API 这一层解决这个问题。你随请求发去一份 **schema**，也就是对字段和类型的描述，返回的内容会符合它。" } },
        {
          type: "scene",
          scene: {
            title: { en: "From an email to a form", zh: "从邮件到表单" },
            cols: 3,
            rows: 1,
            nodes: [
              { id: "mail", label: { en: "Email", zh: "客户邮件" }, icon: "message", tone: "human", col: 1, row: 1 },
              { id: "model", label: { en: "Model", zh: "模型" }, icon: "brain", tone: "model", col: 2, row: 1 },
              { id: "program", label: { en: "Program", zh: "程序" }, icon: "code", tone: "harness", col: 3, row: 1 },
            ],
            edges: [["mail", "model"], ["model", "program"]],
            steps: [
              { title: { en: "An email arrives", zh: "收到邮件" }, text: { en: "The customer writes freely. The program needs three things from it: the topic, the order number and a summary.", zh: "客户想怎么写就怎么写。程序需要从中得到三项内容：主题、订单号和摘要。" }, on: ["mail", "model"], flow: [{ from: "mail", to: "model", label: { en: "email", zh: "邮件" } }], card: { title: { en: "Email 1", zh: "第一封邮件" }, by: "human", chat: [{ by: "human", text: { en: "Hi, order A1042 arrived with a broken lid. Can I get a new one?", zh: "你好，订单 A1042 收到了，但盖子是坏的。能换一个新的吗？" } }] } },
              { title: { en: "“Please reply in JSON” is only a request", zh: "“请用 JSON 回答”只是一句要求" }, text: { en: "Without a schema, one reply in many may leave out a field. The next step then has nothing to work with.", zh: "没有 schema 时，偶尔会有一次回答漏掉某个字段，下一步就无法继续。" }, on: ["model", "program"], flow: [{ from: "model", to: "program", label: { en: "incomplete", zh: "不完整" }, bad: true }], card: { title: { en: "Without a schema", zh: "没有 schema" }, by: "model", rows: [{ name: { en: "topic", zh: "主题 topic" }, value: { en: "delivery", zh: "delivery" } }, { name: { en: "order_id", zh: "订单号 order_id" }, value: { en: "missing", zh: "缺失" }, mark: "bad" }, { name: { en: "summary", zh: "摘要 summary" }, value: { en: "Lid is broken", zh: "盖子损坏" } }], verdict: { good: false, text: { en: "The program stops", zh: "程序中断" } } } },
              { title: { en: "A schema is a form to fill in", zh: "schema 就像一张要填写的表单" }, text: { en: "The form names each field and says what may go in it. The API makes the reply follow the form.", zh: "表单写明有哪些字段、每个字段能填什么。API 会让回答符合这张表单。" }, on: ["model"], card: { title: { en: "The empty form", zh: "空白表单" }, by: "harness", rows: [{ name: { en: "topic", zh: "主题 topic" }, value: { en: "billing, delivery or other", zh: "billing、delivery 或 other" } }, { name: { en: "order_id", zh: "订单号 order_id" }, value: { en: "text, or “not given”", zh: "文字，或“没有提供”" } }, { name: { en: "summary", zh: "摘要 summary" }, value: { en: "text", zh: "文字" } }] } },
              { title: { en: "Every field is there", zh: "字段齐全" }, text: { en: "The model fills in the form, and the program can open a ticket without a person.", zh: "模型填好表单，程序不需要人工就能建立工单。" }, on: ["model", "program"], flow: [{ from: "model", to: "program", label: { en: "full form", zh: "完整表单" } }], card: { title: { en: "Ticket 1", zh: "工单一" }, by: "model", rows: [{ name: { en: "topic", zh: "主题 topic" }, value: { en: "delivery", zh: "delivery" }, mark: "good" }, { name: { en: "order_id", zh: "订单号 order_id" }, value: { en: "A1042", zh: "A1042" }, mark: "good" }, { name: { en: "summary", zh: "摘要 summary" }, value: { en: "Lid is broken, wants a new one", zh: "盖子损坏，希望换新" }, mark: "good" }] } },
              { title: { en: "No order number in the email", zh: "邮件里没有订单号" }, text: { en: "The form allows “not given”, so the model can be honest. If it had to fill in something, it might invent a number.", zh: "表单允许填“没有提供”，模型就能如实填写。如果必须填一个，它可能会编造订单号。" }, on: ["mail", "model", "program"], flow: [{ from: "mail", to: "model", label: { en: "email", zh: "邮件" } }, { from: "model", to: "program", label: { en: "full form", zh: "完整表单" } }], card: { title: { en: "Email 2 and its ticket", zh: "第二封邮件和工单" }, by: "model", chat: [{ by: "human", text: { en: "I was charged twice!", zh: "你们多收了我一次钱！" } }], rows: [{ name: { en: "topic", zh: "主题 topic" }, value: { en: "billing", zh: "billing" } }, { name: { en: "order_id", zh: "订单号 order_id" }, value: { en: "not given", zh: "没有提供" }, mark: "good" }, { name: { en: "summary", zh: "摘要 summary" }, value: { en: "Charged twice", zh: "被重复扣款" } }] } },
            ],
          },
        },
        { type: "fold", title: { en: "The same form as code", zh: "这张表单的代码" }, blocks: [
          {
            type: "code",
            lang: "python",
            title: { en: "ticket.py", zh: "ticket.py" },
            code: `from typing import Literal

from anthropic import Anthropic
from pydantic import BaseModel

class Ticket(BaseModel):
    topic: Literal["billing", "delivery", "other"]
    order_id: str | None  # None when the email has no order number
    summary: str

email = "Hi, order A1042 arrived with a broken lid. Can I get a new one?"

client = Anthropic()  # reads ANTHROPIC_API_KEY
response = client.messages.parse(
    model="claude-opus-5-6",
    max_tokens=4000,
    system="You turn customer emails into support tickets.",
    messages=[{"role": "user", "content": f"<email>{email}</email>"}],
    output_format=Ticket,
)

if response.stop_reason != "end_turn":
    raise RuntimeError(f"No usable ticket: {response.stop_reason}")
ticket = response.parsed_output
print(ticket.topic, ticket.order_id)`,
          },
          {
            type: "list",
            items: [
              { en: "`Literal` gives a closed list, so the topic is one of three words your code knows.", zh: "`Literal` 给出一份固定的选项，所以 topic 只会是代码认识的三个词之一。" },
              { en: "`None` gives the model an honest way to say “not in the email”. Without it, the model may invent an order number.", zh: "允许 `None`，模型就能如实表示“邮件里没有”。如果不允许，它可能会编造一个订单号。" },
              { en: "Check `stop_reason`, the field that says why the model stopped. A refusal or a length limit can end the reply early. If the JSON is cut short, `parse()` itself raises an error, so catch that too.", zh: "要检查 `stop_reason`，它说明模型为什么停下。拒绝回答或达到长度上限，都可能让回答提前结束。如果 JSON 被截断，`parse()` 自己就会报错，这个错误也要处理。" },
            ],
          },
        ] },
        { type: "p", text: { en: "The schema fixes the shape. It does not make the content true. A ticket can have every field and still name the wrong topic.", zh: "schema 只规定结构，不保证内容正确。一张工单可能字段齐全，主题却分错了类。" } },
      ],
    },
    {
      id: "say-it-once",
      kind: "practice",
      title: { en: "Say it once, calmly, in the right place", zh: "语气平和，只说一次，放对位置" },
      blocks: [
        { type: "p", text: { en: "Old prompts are often full of capital letters. Earlier models sometimes skipped an instruction, so people wrote it louder. Newer models follow the system prompt more closely, and the shouting now causes a different problem: the model applies the rule where it does not belong. Anthropic's guide describes this for tools, starting with Opus 4.5, and advises plain wording.", zh: "旧的提示词里常有大量大写字母和“务必”。早期的模型有时会漏掉指令，人们的措辞便越来越重。较新的模型更严格地遵循系统提示词，过重的措辞会带来另一个问题：在不适用的地方，模型也会套用这条规则。Anthropic 的指南以工具为例，从 Opus 4.5 开始说明了这一点，并建议使用平常的语气。" } },
        {
          type: "table",
          head: [{ en: "Shouted", zh: "过重的措辞" }, { en: "Plain, with a reason", zh: "平和的措辞，并说明原因" }],
          rows: [
            [{ en: "CRITICAL: You MUST ALWAYS use search!!!", zh: "重要！！！必须始终使用搜索！" }, { en: "Use search when the answer depends on prices or stock, because both change daily.", zh: "问题涉及价格或库存时用搜索，因为这两样每天都在变。" }],
            [{ en: "NEVER write long answers", zh: "绝对不许写长" }, { en: "People read this on a phone while standing in a shop. Two or three sentences are enough.", zh: "用户站在店里用手机阅读，两三句话就够。" }],
          ],
        },
        { type: "p", text: { en: "A reason helps because the model can apply it to cases you did not list. When you move to a newer model, try deleting old rules one at a time and test whether anything gets worse.", zh: "说明原因后，模型就能把规则用到你没有列出的情况。换用新模型时，可以逐条删除旧规则，并测试结果是否变差。" } },
        { type: "p", text: { en: "The place matters as much as the wording. A **skill** in the list below is a folder of instructions that the agent opens only when a task needs it.", zh: "放在哪里和怎么写同样重要。下面选项里的 **skill** 是一个存放操作说明的文件夹，任务需要时 agent 才会打开。" } },
        {
          type: "sorter",
          data: {
            prompt: { en: "You are building a support agent for an online shop. Where does each piece of text belong?", zh: "你在为一家网店开发客服 agent。每段文字应该放在哪里？" },
            bins: [
              { id: "system", label: { en: "System prompt", zh: "系统提示词" }, tone: "harness" },
              { id: "user", label: { en: "User message", zh: "用户消息" }, tone: "human" },
              { id: "tool", label: { en: "Tool description", zh: "工具说明" }, tone: "tool" },
              { id: "skill", label: { en: "Skill", zh: "Skill" }, tone: "data" },
            ],
            items: [
              { label: { en: "“You answer customers of a small tea shop. Be brief and friendly.”", zh: "“你为一家小茶叶店回复顾客，语气友好，简短。”" }, bin: "system", icon: "message", why: { en: "It holds in every conversation.", zh: "它在每次对话中都适用。" } },
              { label: { en: "“My parcel A1042 has not arrived.”", zh: "“我的包裹 A1042 还没到。”" }, bin: "user", icon: "package", why: { en: "It is about this customer, today.", zh: "这是这位顾客今天的事。" } },
              { label: { en: "“Returns the parcel's last known location. Does not include the delivery date.”", zh: "“返回包裹最近一次的位置，不包含送达日期。”" }, bin: "tool", icon: "map", why: { en: "The model needs this at the moment it chooses a tool.", zh: "模型选择工具时，需要看到这句话。" } },
              { label: { en: "Nine steps for a parcel damaged at customs", zh: "包裹在海关受损时的九个处理步骤" }, bin: "skill", icon: "checklist", why: { en: "It is long and rarely needed. Loading it every time wastes space.", zh: "内容长，又很少用到，每次都载入会浪费空间。" } },
              { label: { en: "“If you are not sure, say so and offer to pass the question to a person.”", zh: "“不确定就直说，并提出转给人工。”" }, bin: "system", icon: "hand", why: { en: "You want this behaviour whatever the topic is.", zh: "无论话题是什么，你都希望它这样做。" } },
              { label: { en: "“Use this before you promise a refund. It needs the order number.”", zh: "“答应退款之前先用它，需要提供订单号。”" }, bin: "tool", icon: "money", why: { en: "It explains when and how to use one tool, so it belongs on that tool.", zh: "它讲的是某个工具何时用、怎么用，应该写在那个工具的说明里。" } },
            ],
          },
        },
        { type: "p", text: { en: "In a coding project, a fact needed in every session goes in `CLAUDE.md` or `AGENTS.md`. The Claude Code documentation suggests keeping `CLAUDE.md` under 200 lines, because a longer file is followed less well.", zh: "在编程项目里，每次都需要的事实写进 `CLAUDE.md` 或 `AGENTS.md`。Claude Code 的文档建议 `CLAUDE.md` 控制在 200 行以内，文件越长，遵守得越差。" } },
      ],
    },
    {
      id: "test-the-prompt",
      kind: "practice",
      title: { en: "Improve it with cases, not by feel", zh: "用测试用例改进，不凭感觉" },
      blocks: [
        { type: "p", text: { en: "You change a sentence, try one email, and the answer looks nicer. That tells you very little. The same change may have broken five other emails. Treat a prompt like code: keep cases, run all of them, compare.", zh: "你改了一句话，用一封邮件测试，回答看起来更好了。这说明不了多少问题，因为同一处改动可能让另外五封邮件的结果变差。应该像对待代码一样对待提示词：准备测试用例，全部运行一遍，再做比较。" } },
        { type: "p", text: { en: "Here a prompt that sorts customer emails was changed in one place. Both versions ran on the same 20 emails, with the right results written down beforehand.", zh: "下面的例子里，一份给客户邮件分类的提示词改了一处。新旧两版都用同样的 20 封邮件测试，正确结果事先已经写好。" } },
        {
          type: "table",
          head: [{ en: "20 emails, 3 runs each (example numbers)", zh: "20 封邮件，每封 3 遍（示例数字）" }, { en: "Old prompt", zh: "旧提示词" }, { en: "New prompt", zh: "新提示词" }],
          rows: [
            [{ en: "Right topic", zh: "主题正确" }, { en: "51 of 60", zh: "60 次中 51 次" }, { en: "57 of 60", zh: "60 次中 57 次" }],
            [{ en: "Order number invented", zh: "编造订单号" }, { en: "4 of 60", zh: "60 次中 4 次" }, { en: "0 of 60", zh: "60 次中 0 次" }],
            [{ en: "Two questions, both answered", zh: "一封问两件事，均已回答" }, { en: "6 of 6", zh: "6 次中 6 次" }, { en: "3 of 6", zh: "6 次中 3 次" }],
          ],
        },
        { type: "p", text: { en: "The new prompt is better in two rows and worse in the third. By feel, you would have shipped it. With cases, you know exactly what to repair first. Often the cause is a missing fact, so add the fact, not a warning. Before you keep the change, try some emails you did not look at while editing.", zh: "新提示词有两行变好，第三行却变差了。只凭感觉，你可能已经上线；有了测试用例，你就知道应该先修复哪里。常见的原因是缺少某个事实，这时应该补充事实，不要添加警告。保留改动之前，再用几封修改时没有看过的邮件测一次。" } },
        { type: "p", text: { en: "What you have just built is a small **eval**, a repeatable test for a model or an agent. [Evals](/learn/evals) explains how to grade the results, and [how to raise the score step by step](/learn/evals#one-change-at-a-time) without fitting the prompt to your own cases.", zh: "准备用例、反复运行、比较结果，这样一套测试就是一个小型**评测（eval）**。[评测](/learn/evals)一课会讲怎样给结果打分，以及[怎样逐步提高分数](/learn/evals#one-change-at-a-time)，又不让提示词只适应手头这几个用例。" } },
      ],
    },
  ],
  tools: [
    { name: "Claude API: structured outputs", brand: "claude", url: "https://platform.claude.com/docs/en/build-with-claude/structured-outputs", text: { en: "Makes the reply follow your schema. The Python and TypeScript SDKs turn it into a typed object.", zh: "让回答符合你给的 schema，Python 和 TypeScript 的 SDK 会直接转成带类型的对象。" } },
    { name: "Claude Code: CLAUDE.md", brand: "claude-code", url: "https://code.claude.com/docs/en/memory", text: { en: "Where project instructions live, how they are loaded, and what to leave out.", zh: "项目说明放在哪里、怎样加载、哪些不该写进去。" } },
    { name: "AGENTS.md", brand: "agents-md", url: "https://agents.md/", text: { en: "An open Markdown format for project instructions, read by many coding agents.", zh: "一种开放的 Markdown 格式，用来写项目说明，很多编程 agent 都支持。" } },
  ],
  quiz: [
    { q: { en: "An agent fixes a bug but also rewrites three files you wanted left alone. What was most likely missing from the task?", zh: "Agent 修复了问题，却同时重写了三个你不想改动的文件。任务里最可能遗漏了什么？" }, options: [{ en: "The limits", zh: "限制" }, { en: "A stricter tone", zh: "更严厉的语气" }, { en: "A list of steps", zh: "详细的步骤" }], answer: 0, miss: { 1: { en: "A stricter tone adds no information. The agent still does not know which files to leave alone.", zh: "语气再严厉，也没有增加信息，agent 仍然不知道哪些文件不能动。" }, 2: { en: "It fixed the problem, so it knew how to work. It did not know where to stop.", zh: "它已经修好了问题，说明知道该怎么做，只是不知道范围在哪里。" } }, why: { en: "It could not know those files were off limits. One sentence would have told it.", zh: "它不可能知道那几个文件不能改动，写一句话说明就够了。" } },
    { q: { en: "If a reply matches your schema, the facts in it are correct.", zh: "只要回答符合你的 schema，其中的内容就是正确的。" }, answer: false, why: { en: "A schema controls the shape, so your program can read the reply. Whether the content is right still needs checking.", zh: "schema 规定的是结构，让程序能够读取回答。内容是否正确，还需要另外检查。" } },
    { q: { en: "The model often picks the wrong one of two similar tools. Where do you look first?", zh: "有两个相似的工具，模型经常选错。应该先检查哪里？" }, options: [{ en: "The user's messages", zh: "用户发来的消息" }, { en: "The output schema", zh: "输出用的 schema" }, { en: "The two tool descriptions", zh: "这两个工具的说明" }], answer: 2, miss: { 0: { en: "Users do not know your tools. Their messages should not have to name one.", zh: "用户并不了解你的工具，不应该要求他们在消息里指明。" }, 1: { en: "The output schema shapes the final answer. It does not say which tool to use.", zh: "输出用的 schema 决定答案的格式，不会说明该用哪个工具。" } }, why: { en: "The model chooses by reading the descriptions. They should say when to use each tool and when not to.", zh: "模型根据说明来选择，说明里应该写明各自什么时候用、什么时候不用。" } },
    { q: { en: "You changed one sentence in a prompt, and one email now gets a better answer. Which steps help you decide whether to keep the change? Select all that apply.", zh: "你改了提示词里的一句话，有一封邮件的回答变好了。哪些做法有助于判断是否保留这处改动？" }, options: [{ en: "Try the same email until the answer looks right", zh: "反复测试同一封邮件，直到回答满意" }, { en: "Run all your cases several times each", zh: "把所有用例各运行几遍" }, { en: "Compare the totals of the old and new prompt", zh: "比较新旧提示词的总体结果" }, { en: "Test with cases you did not look at while editing", zh: "用修改时没有看过的用例测试" }], answer: [1, 2, 3], miss: { 0: { en: "You would be fitting the prompt to one email. Others may get worse unnoticed.", zh: "这样只是让提示词适应这一封邮件，其他邮件变差了也不会发现。" } }, why: { en: "One change can help one email and harm others, so you need all cases, a comparison and some unseen ones. Repeating a single email tells you nothing about the rest.", zh: "同一处改动可能改善一封邮件，却影响其他邮件，所以需要全部用例、前后比较和没看过的用例。反复测试一封邮件，无法说明其他邮件的情况。" } },
    { q: { en: "“ALWAYS use search!!!” makes a newer model search even for simple greetings. What do you try first?", zh: "提示词写着“必须始终使用搜索！！！”，较新的模型连简单的问候也去搜索。应该先尝试什么？" }, options: [{ en: "Repeat the rule at the end of the prompt", zh: "在提示词末尾重复这条规则" }, { en: "Say plainly when to search, and why", zh: "用平和的语气说明何时搜索及原因" }, { en: "Move the rule into each user message", zh: "把这条规则移到每条用户消息里" }], answer: 1, miss: { 0: { en: "The rule is already being followed too often. Repeating it adds more pressure.", zh: "这条规则已经被执行得过头了，再重复一遍只会更严重。" }, 2: { en: "The wording stays the same, so the model would still search for a greeting.", zh: "措辞没有变，模型遇到问候时仍然会去搜索。" } }, why: { en: "Newer models follow strong wording even where it does not belong. A plain rule with a reason tells the model which cases it covers.", zh: "措辞过重时，较新的模型在不适用的地方也会照做。语气平和并说明原因，模型才能判断规则适用于哪些情况。" } },
  ],
  sources: [
    { label: "Claude docs: Prompting best practices", url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices" },
    { label: "Anthropic: Effective context engineering for AI agents", url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents" },
    { label: "Claude docs: Structured outputs", url: "https://platform.claude.com/docs/en/build-with-claude/structured-outputs" },
    { label: "Claude docs: Troubleshooting structured outputs", url: "https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting" },
    { label: "Claude docs: Define tools", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools" },
    { label: "Claude docs: Define success criteria and build evaluations", url: "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests" },
    { label: "Claude Code: How Claude remembers your project", url: "https://code.claude.com/docs/en/memory" },
    { label: "Claude Code: Best practices", url: "https://code.claude.com/docs/en/best-practices" },
    { label: "AGENTS.md", url: "https://agents.md/" },
  ],
};
