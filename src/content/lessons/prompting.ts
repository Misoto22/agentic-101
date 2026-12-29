import type { LessonBody } from "../types";

export const prompting: LessonBody | null = {
  essence: {
    en: "Tell the model what it cannot know: the goal, the background, the limits, and what finished looks like.",
    zh: "把模型不可能知道的事告诉它：目标、背景、限制，以及怎样才算做完。",
  },
  sections: [
    {
      id: "the-new-colleague",
      kind: "idea",
      title: { en: "A capable colleague on day one", zh: "第一天上班的能干同事" },
      blocks: [
        { type: "p", text: { en: "You ask a new colleague to “sort out lunch for Friday”. They are capable, so they order twelve pizzas. You wanted a table for eight, near the office, with something for Ana, who does not eat gluten. Nobody made a mistake with the pizzas. The request left out what mattered.", zh: "你对新来的同事说：“周五的午饭你安排一下。”他很能干，订了十二张披萨。可你想要的是公司附近一张八人桌，还得有 Ana 能吃的，她不吃麸质。披萨订得没毛病，是你没把要紧的事说出来。" } },
        { type: "p", text: { en: "A model starts every job like that colleague. It knows a lot about the world and nothing about your Friday. A **prompt** is the text you give it before it answers. In an agent, that text comes from several places, and the harness, the program around the model, puts them together.", zh: "模型每次接活，都像这位新同事：世界上的事知道很多，你的周五它一无所知。在它回答之前，你交给它的文字就叫**提示词**（prompt）。在 agent 里，这些文字来自好几个地方，由 harness，也就是模型外面的那个程序，拼到一起。" } },
        {
          type: "terms",
          items: [
            { term: { en: "System prompt", zh: "系统提示词" }, icon: "harness", text: { en: "Written by whoever builds the agent. It says what the agent is for and which rules hold in every conversation.", zh: "由做 agent 的人来写，说明它是干什么的，哪些规则在每次对话里都有效。" } },
            { term: { en: "User message", zh: "用户消息" }, icon: "user", text: { en: "What the person wants now. It changes with every task.", zh: "用户此刻想要什么，每个任务都不一样。" } },
            { term: { en: "Tool description", zh: "工具说明" }, icon: "tool", text: { en: "A label on each tool: what it does, when to use it, what it does not return. The model picks tools by reading these.", zh: "贴在每个工具上的说明：它做什么，什么时候用，哪些内容它不会返回。模型就是看着这些说明来挑工具的。" } },
            { term: { en: "Project file", zh: "项目说明文件" }, icon: "file", text: { en: "Facts about one project, kept beside the code. Claude Code reads `CLAUDE.md`. `AGENTS.md` is an open format that many coding agents read.", zh: "写着某个项目的情况，和代码放在一起。Claude Code 读 `CLAUDE.md`；`AGENTS.md` 是一种开放格式，很多编程 agent 都会读。" } },
          ],
        },
      ],
    },
    {
      id: "one-request",
      kind: "mechanism",
      title: { en: "Four authors, one request", zh: "四处来的文字，合成一个请求" },
      blocks: [
        { type: "p", text: { en: "You typed one line. Watch how much text the model really receives, and who wrote each part. The order below follows Claude Code.", zh: "你只打了一行字。看看模型实际收到多少内容，每一部分又是谁写的。下面的顺序以 Claude Code 为例。" } },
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
                text: { en: "The harness lists the tools with their descriptions. The people who built the tools wrote this text.", zh: "harness 列出工具和各自的说明。这些文字是做工具的人写的。" },
                on: ["tools", "harness"],
                flow: [{ from: "tools", to: "harness", label: { en: "descriptions", zh: "工具说明" } }],
                panel: { title: { en: "One tool description", zh: "其中一个工具的说明" }, code: { en: "run_tests\nRuns the test suite and returns failures only.\nUse it after every code change.\nPass a file name to run one file.\nIt does not return passing tests.", zh: "run_tests\n运行测试，只返回失败的项目。\n每次改完代码后使用。\n传入文件名，可以只跑一个文件。\n通过的测试不会列出来。" } },
              },
              {
                title: { en: "The standing rules", zh: "加上长期规则" },
                text: { en: "The system prompt sets the job and how to behave. It is the same for every user of this agent.", zh: "系统提示词交代工作内容和做事方式，所有用这个 agent 的人看到的都一样。" },
                on: ["system", "harness"],
                flow: [{ from: "system", to: "harness", label: { en: "rules", zh: "规则" } }],
                panel: { title: { en: "System prompt (shortened)", zh: "系统提示词（节选）" }, code: { en: "You help people change code in their project.\nRead a file before you edit it.\nAsk before you delete anything you did not create.", zh: "你帮助用户修改他们项目里的代码。\n改文件之前先读一遍。\n不是你创建的东西，删除前先询问。" } },
              },
              {
                title: { en: "Facts about this project", zh: "加上项目情况" },
                text: { en: "Claude Code sends `CLAUDE.md` as a message placed after the system prompt. Your team wrote it.", zh: "Claude Code 把 `CLAUDE.md` 作为一条消息，放在系统提示词后面。它是你的团队写的。" },
                on: ["file", "harness"],
                flow: [{ from: "file", to: "harness", label: { en: "project facts", zh: "项目情况" } }],
                panel: { title: { en: "CLAUDE.md", zh: "CLAUDE.md" }, code: { en: "- Run tests with: pnpm test\n- Dates are stored in UTC and shown in the\n  customer's time zone.\n- Never edit files in src/generated/.", zh: "- 跑测试用：pnpm test\n- 日期按 UTC 存储，显示时换成客户所在时区。\n- 不要改 src/generated/ 里的文件。" } },
              },
              { title: { en: "Your request", zh: "加上你的要求" }, text: { en: "Last comes the line you typed. It is the only part about today's problem.", zh: "最后才是你打的那行字。只有它在讲今天的问题。" }, on: ["you", "harness"], flow: [{ from: "you", to: "harness", label: { en: "fix the dates", zh: "修日期" } }] },
              {
                title: { en: "Sent as one request", zh: "合成一个请求发出" },
                text: { en: "The model reads it all together. Because the project file mentions time zones, it has a good first place to look.", zh: "模型一次读完全部内容。项目文件里提到了时区，它就知道该先往哪儿查。" },
                on: ["harness", "model"],
                flow: [{ from: "harness", to: "model", label: { en: "all of it", zh: "全部内容" } }],
                panel: { title: { en: "What the model receives", zh: "模型收到的内容" }, code: { en: "[tools]    run_tests, read_file, edit_file ...\n[system]   You help people change code ...\n[message]  CLAUDE.md: Dates are stored in UTC ...\n[message]  The dates on invoices are wrong", zh: "[工具]  run_tests、read_file、edit_file……\n[系统]  你帮助用户修改他们项目里的代码……\n[消息]  CLAUDE.md：日期按 UTC 存储……\n[消息]  发票上的日期不对" } },
              },
            ],
          },
        },
        { type: "p", text: { en: "All of this is text the model weighs. It is guidance, and nothing here is locked. If something must never happen, such as deleting a customer record, block it in code as well.", zh: "这些全是供模型权衡的文字，起的是引导作用，没有一条是锁死的。绝对不能发生的事，比如删除客户记录，还要在代码里拦住。" } },
      ],
    },
    {
      id: "before-and-after",
      kind: "example",
      title: { en: "The same task, written twice", zh: "同一个任务，两种写法" },
      blocks: [
        { type: "p", text: { en: "Here is a request to a coding agent, before and after. The project is invented. The first version forces the agent to guess which dates, wrong in what way, and when to stop.", zh: "下面是交给编程 agent 的一个任务，改写前和改写后。项目是虚构的。第一种写法里，哪些日期、怎么个不对法、做到什么程度算完，都得靠 agent 猜。" } },
        { type: "code", lang: "markdown", title: { en: "Before", zh: "改写前" }, code: "The dates on invoices are wrong, please fix." },
        {
          type: "code",
          lang: "markdown",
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
        { type: "p", text: { en: "The second version is longer because it holds facts, not because it is stricter. It does not list the steps. How to find and fix the bug is the part the model is good at.", zh: "第二种更长，长在事实，不在语气。它也没有规定步骤：怎么找出问题、怎么改，正是模型擅长的部分。" } },
        {
          type: "table",
          head: [{ en: "Part", zh: "内容" }, { en: "Question it answers", zh: "回答的问题" }, { en: "If you leave it out", zh: "漏掉会怎样" }],
          rows: [
            [{ en: "Goal", zh: "目标" }, { en: "What should be true afterwards, and why?", zh: "做完之后应该是什么样，为什么？" }, { en: "It solves a nearby problem", zh: "它解决了旁边的另一个问题" }],
            [{ en: "Context", zh: "背景" }, { en: "What do you know that it cannot see?", zh: "你知道而它看不到的是什么？" }, { en: "It guesses, or searches for a long time", zh: "它靠猜，或者找上半天" }],
            [{ en: "Limits", zh: "限制" }, { en: "What must stay as it is?", zh: "什么不能动？" }, { en: "The fix changes too much", zh: "改动范围过大" }],
            [{ en: "Done", zh: "完成标准" }, { en: "Which check shows it worked?", zh: "靠哪项检查证明做成了？" }, { en: "It stops when the work looks finished", zh: "看着差不多，它就停了" }],
            [{ en: "Examples", zh: "例子" }, { en: "What does a good answer look like?", zh: "好的结果长什么样？" }, { en: "Tone and layout vary", zh: "语气和版式每次都不同" }],
            [{ en: "Output format", zh: "输出格式" }, { en: "Who or what reads the answer?", zh: "结果给谁看，还是给程序读？" }, { en: "You reformat it by hand", zh: "还得自己动手整理" }],
          ],
        },
        { type: "note", tone: "key", title: { en: "A quick check", zh: "一个简单的检验" }, text: { en: "Imagine giving the text to a colleague who has never seen the project. Whatever they would have to ask you, write it down now. For a small, obvious job, one line is enough.", zh: "设想把这段话交给一位没接触过项目的同事。他会回头问你什么，现在就写进去。如果是一目了然的小事，一行就够。" } },
      ],
    },
    {
      id: "answers-for-programs",
      kind: "example",
      title: { en: "When a program reads the answer", zh: "当读结果的是程序" },
      blocks: [
        { type: "p", text: { en: "A person can read an answer in any layout. A program cannot. Suppose every customer email must become a support ticket. “Reply in JSON” in the prompt usually works, and one day a field is missing and the next step breaks. JSON is a common text format for data, made of names and values.", zh: "人看结果，什么版式都能看懂，程序不行。假设每封客户邮件都要变成一张工单。在提示词里写“用 JSON 回答”，多数时候管用，直到哪天少了一个字段，后面的步骤就断了。JSON 是一种常见的数据文本格式，由名称和对应的值组成。" } },
        { type: "p", text: { en: "**Structured outputs** solve this in the API. You send a **schema**, a description of the fields and their types, and the reply follows it. In Python you can write the schema as a class.", zh: "**结构化输出**（structured outputs）在 API 这一层解决这个问题。你随请求发去一份 **schema**，也就是对字段和类型的描述，返回的内容会照着它来。在 Python 里，写一个类就行。" } },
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
            { en: "`None` gives the model an honest way to say “not in the email”. Without it, the model may invent an order number.", zh: "允许 `None`，模型就能如实表示“邮件里没有”。不给这条路，它可能会编一个订单号。" },
            { en: "Check `stop_reason`, the field that says why the model stopped. A refusal or a length limit can end the reply early. If the JSON is cut short, `parse()` itself raises an error, so catch that too.", zh: "要检查 `stop_reason`，它说明模型为什么停下。拒绝回答或达到长度上限，都可能让回答提前结束。如果 JSON 被截断，`parse()` 自己就会报错，这个错误也要处理。" },
          ],
        },
        { type: "p", text: { en: "The schema fixes the shape. It does not make the content true. A ticket can have every field and still name the wrong topic.", zh: "schema 只管形状，不保证内容正确。一张工单可以字段齐全，主题却归错了类。" } },
      ],
    },
    {
      id: "say-it-once",
      kind: "practice",
      title: { en: "Say it once, calmly, in the right place", zh: "说一遍，好好说，放对地方" },
      blocks: [
        { type: "p", text: { en: "Old prompts are often full of capital letters. Earlier models sometimes skipped an instruction, so people wrote it louder. Newer models follow the system prompt more closely, and the shouting now causes a different problem: the model applies the rule where it does not belong. Anthropic's guide describes this for tools, starting with Opus 4.5, and advises plain wording.", zh: "旧的提示词里常有大段的大写和“务必”。早先的模型有时会漏掉指令，人们就越写越重。新一些的模型更听系统提示词的话，喊得太重反而带来另一个问题：不该用这条规则的地方，它也用上了。Anthropic 的指南以工具为例讲过这一点，从 Opus 4.5 说起，建议改回平常的语气。" } },
        {
          type: "table",
          head: [{ en: "Shouted", zh: "喊出来的" }, { en: "Plain, with a reason", zh: "平常说，并讲明原因" }],
          rows: [
            [{ en: "CRITICAL: You MUST ALWAYS use search!!!", zh: "重要！！！必须始终使用搜索！" }, { en: "Use search when the answer depends on prices or stock, because both change daily.", zh: "问题涉及价格或库存时用搜索，因为这两样每天都在变。" }],
            [{ en: "NEVER write long answers", zh: "绝对不许写长" }, { en: "People read this on a phone while standing in a shop. Two or three sentences are enough.", zh: "用户是站在店里用手机看的，两三句话就够。" }],
          ],
        },
        { type: "p", text: { en: "A reason helps because the model can apply it to cases you did not list. When you move to a newer model, try deleting old rules one at a time and test whether anything gets worse.", zh: "讲明原因，模型就能用到你没列出的情况上。换用新模型时，可以把旧规则一条条删掉试试，测一测结果有没有变差。" } },
        { type: "p", text: { en: "The place matters as much as the wording. A **skill** in the list below is a folder of instructions that the agent opens only when a task needs it.", zh: "放在哪儿，和怎么写同样重要。下面选项里的 **skill** 是一个装着做事说明的文件夹，任务用得上时 agent 才会打开。" } },
        {
          type: "sorter",
          data: {
            prompt: { en: "You are building a support agent for an online shop. Where does each piece of text belong?", zh: "你在给一家网店做客服 agent。每段文字该放在哪里？" },
            bins: [
              { id: "system", label: { en: "System prompt", zh: "系统提示词" }, tone: "harness" },
              { id: "user", label: { en: "User message", zh: "用户消息" }, tone: "human" },
              { id: "tool", label: { en: "Tool description", zh: "工具说明" }, tone: "tool" },
              { id: "skill", label: { en: "Skill", zh: "Skill" }, tone: "data" },
            ],
            items: [
              { label: { en: "“You answer customers of a small tea shop. Be brief and friendly.”", zh: "“你为一家小茶叶店回复顾客，语气友好，简短。”" }, bin: "system", icon: "message", why: { en: "It holds in every conversation.", zh: "每次对话都用得上。" } },
              { label: { en: "“My parcel A1042 has not arrived.”", zh: "“我的包裹 A1042 还没到。”" }, bin: "user", icon: "package", why: { en: "It is about this customer, today.", zh: "这是这位顾客今天的事。" } },
              { label: { en: "“Returns the parcel's last known location. Does not include the delivery date.”", zh: "“返回包裹最近一次的位置，不包含送达日期。”" }, bin: "tool", icon: "map", why: { en: "The model needs this at the moment it chooses a tool.", zh: "模型挑选工具的那一刻，需要看到这句话。" } },
              { label: { en: "Nine steps for a parcel damaged at customs", zh: "包裹在海关受损时的九个处理步骤" }, bin: "skill", icon: "checklist", why: { en: "It is long and rarely needed. Loading it every time wastes space.", zh: "内容长，又很少用到，每次都带上是浪费。" } },
              { label: { en: "“If you are not sure, say so and offer to pass the question to a person.”", zh: "“不确定就直说，并提出转给人工。”" }, bin: "system", icon: "hand", why: { en: "You want this behaviour whatever the topic is.", zh: "不管聊什么，都希望它这样做。" } },
              { label: { en: "“Use this before you promise a refund. It needs the order number.”", zh: "“答应退款之前先用它，需要提供订单号。”" }, bin: "tool", icon: "money", why: { en: "It explains when and how to use one tool, so it belongs on that tool.", zh: "它讲的是某个工具何时用、怎么用，就该写在那个工具上。" } },
            ],
          },
        },
        { type: "p", text: { en: "In a coding project, a fact needed in every session goes in `CLAUDE.md` or `AGENTS.md`. The Claude Code documentation suggests keeping `CLAUDE.md` under 200 lines, because a longer file is followed less well.", zh: "在编程项目里，每次都用得上的事实写进 `CLAUDE.md` 或 `AGENTS.md`。Claude Code 的文档建议 `CLAUDE.md` 控制在 200 行以内，文件越长，遵守得越差。" } },
      ],
    },
    {
      id: "test-the-prompt",
      kind: "practice",
      title: { en: "Improve it with cases, not by feel", zh: "用题目来改，别凭感觉" },
      blocks: [
        { type: "p", text: { en: "You change a sentence, try one email, and the answer looks nicer. That tells you very little. The same change may have broken five other emails. Treat a prompt like code: keep cases, run all of them, compare.", zh: "你改了一句话，拿一封邮件试了试，回答顺眼多了。这说明不了什么，同一处改动也许弄坏了另外五封。把提示词当代码对待：备好题目，全部跑一遍，再比较。" } },
        {
          type: "list",
          ordered: true,
          items: [
            { en: "Collect 20 or so real inputs. Include awkward ones: two questions in one email, no order number, an angry customer. Remove personal details first.", zh: "先收集 20 来个真实的输入，难缠的也要有：一封邮件问两件事、没写订单号、顾客在发火。记得先去掉个人信息。" },
            { en: "Write down the right result for each, before you see the model's answer.", zh: "在看到模型的回答之前，写好每道题的正确结果。" },
            { en: "Start with a short prompt and run every case. Read the failures.", zh: "从一份简短的提示词开始，跑完所有题目，仔细看失败的那些。" },
            { en: "Fix one cause at a time. Often a missing fact is the cause, so add the fact, not a warning.", zh: "一次只解决一个原因。常见的原因是少了某个事实，那就补上事实，别加警告。" },
            { en: "Run all cases again, several times each, since answers vary. Keep the change only if the total improves.", zh: "所有题目重新跑，每道跑几遍，因为回答会有波动。总成绩变好才保留改动。" },
            { en: "Finish with cases you never looked at while editing. They show whether the prompt works beyond your own list.", zh: "最后用改提示词时没看过的题目再考一次，看它离开你那份题单还灵不灵。" },
          ],
        },
        {
          type: "table",
          head: [{ en: "20 emails, 3 runs each (example numbers)", zh: "20 封邮件，每封 3 遍（示例数字）" }, { en: "Old prompt", zh: "旧提示词" }, { en: "New prompt", zh: "新提示词" }],
          rows: [
            [{ en: "Right topic", zh: "主题正确" }, { en: "51 of 60", zh: "60 次中 51 次" }, { en: "57 of 60", zh: "60 次中 57 次" }],
            [{ en: "Order number invented", zh: "编造订单号" }, { en: "4 of 60", zh: "60 次中 4 次" }, { en: "0 of 60", zh: "60 次中 0 次" }],
            [{ en: "Two questions, both answered", zh: "一封问两件事，都答到" }, { en: "6 of 6", zh: "6 次中 6 次" }, { en: "3 of 6", zh: "6 次中 3 次" }],
          ],
        },
        { type: "p", text: { en: "The new prompt is better in two rows and worse in the third. By feel, you would have shipped it. With cases, you know exactly what to repair first.", zh: "新提示词有两行变好，第三行却变差了。凭感觉，你大概已经上线了；有了题目，你清楚该先补哪里。" } },
      ],
    },
  ],
  tools: [
    { name: "Claude API: structured outputs", brand: "claude", url: "https://platform.claude.com/docs/en/build-with-claude/structured-outputs", text: { en: "Makes the reply follow your schema. The Python and TypeScript SDKs turn it into a typed object.", zh: "让回答符合你给的 schema，Python 和 TypeScript 的 SDK 会直接转成带类型的对象。" } },
    { name: "Claude Code: CLAUDE.md", brand: "claude-code", url: "https://code.claude.com/docs/en/memory", text: { en: "Where project instructions live, how they are loaded, and what to leave out.", zh: "项目说明放在哪里、怎样加载、哪些不该写进去。" } },
    { name: "AGENTS.md", url: "https://agents.md/", text: { en: "An open Markdown format for project instructions, read by many coding agents.", zh: "一种开放的 Markdown 格式，用来写项目说明，很多编程 agent 都支持。" } },
  ],
  quiz: [
    { q: { en: "An agent fixes a bug but also rewrites three files you wanted left alone. What was most likely missing from the task?", zh: "agent 修好了问题，却顺手重写了三个你不想动的文件。任务里最可能漏了什么？" }, options: [{ en: "The limits", zh: "限制" }, { en: "More capital letters", zh: "更重的语气" }, { en: "A longer list of steps", zh: "更详细的步骤" }], answer: 0, why: { en: "It could not know those files were off limits. One sentence would have told it.", zh: "它不可能知道那几个文件不能动，说一句就够了。" } },
    { q: { en: "The model often picks the wrong one of two similar tools. Where do you look first?", zh: "有两个相似的工具，模型常常选错。先检查哪里？" }, options: [{ en: "The user's messages", zh: "用户的消息" }, { en: "The two tool descriptions", zh: "这两个工具的说明" }, { en: "The output schema", zh: "输出的 schema" }], answer: 1, why: { en: "The model chooses by reading the descriptions. They should say when to use each tool and when not to.", zh: "模型是看说明来选的，说明里应该写清楚各自什么时候用、什么时候不用。" } },
    { q: { en: "A reply matches your schema perfectly. What do you know?", zh: "回答完全符合你的 schema，这说明什么？" }, options: [{ en: "The facts in it are correct", zh: "里面的内容都是对的" }, { en: "The prompt needs no more testing", zh: "提示词不用再测了" }, { en: "Your program can read it", zh: "你的程序能读懂它" }], answer: 2, why: { en: "A schema controls the shape. Whether the content is right still needs checking.", zh: "schema 管的是形状，内容对不对，还得另外检查。" } },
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
