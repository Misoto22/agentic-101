import type { LessonBody } from "../types";

export const memory: LessonBody | null = {
  essence: {
    en: "The model remembers nothing between calls. Memory is text the harness saves, finds again, and puts back in front of it.",
    zh: "两次调用之间，模型什么都不记得。所谓记忆，就是 harness 把文字存下来，需要时找出来，再放到模型面前。",
  },
  sections: [
    {
      id: "why-it-forgets",
      kind: "idea",
      title: { en: "Why the model has no memory", zh: "模型为什么没有记忆" },
      blocks: [
        { type: "p", text: { en: "On Monday you tell a travel agent program: “I always want a window seat, and I am vegetarian.” On Thursday you open a new chat and ask for a flight to Tokyo. It offers you an aisle seat.", zh: "周一，你告诉旅行助手：“我每次都要靠窗的座位，而且我吃素。”周四你新开一个对话，让它订去东京的机票，它却给你选了过道座位。" } },
        { type: "p", text: { en: "Using a model does not change it. What it learned in training stays fixed while you use it, and each call starts from zero. Within one chat it seems to remember, only because the harness sends the earlier messages again every time.", zh: "使用模型并不会改变模型。它在训练中学到的东西，在你使用时是固定的，每次调用都从零开始。同一个对话里它好像记得前面的话，那是因为 harness 每次都把之前的消息重新发了一遍。" } },
        {
          type: "table",
          head: [{ en: "Aspect", zh: "对比项" }, { en: "Short-term", zh: "短期记忆" }, { en: "Long-term", zh: "长期记忆" }],
          rows: [
            [{ en: "What it is", zh: "是什么" }, { en: "The current conversation", zh: "当前的对话" }, { en: "Files or a database", zh: "文件或数据库" }],
            [{ en: "How long it lasts", zh: "能留多久" }, { en: "Until the chat ends or is shortened", zh: "到对话结束或被压缩为止" }, { en: "Until someone deletes it", zh: "直到有人删掉它" }],
            [{ en: "What the model sees", zh: "模型能看到多少" }, { en: "Usually all of it", zh: "通常是全部" }, { en: "Only the part that is loaded", zh: "只有被载入的部分" }],
            [{ en: "Like", zh: "好比" }, { en: "Papers on your desk", zh: "桌上摊开的纸" }, { en: "Folders in a cabinet", zh: "柜子里的文件夹" }],
          ],
        },
      ],
    },
    {
      id: "write-find-load",
      kind: "mechanism",
      title: { en: "Write, find, load", zh: "写入、查找、载入" },
      blocks: [
        { type: "p", text: { en: "Long-term memory is three small jobs. See which part does each one, across two separate chats.", zh: "长期记忆由三件小事组成。看看在前后两个对话里，每件事是谁做的。" } },
        {
          type: "scene",
          scene: {
            title: { en: "From Monday to Thursday", zh: "从周一到周四" },
            cols: 4,
            rows: 2,
            nodes: [
              { id: "you", label: { en: "You", zh: "你" }, icon: "user", tone: "human", col: 1, row: 1 },
              { id: "harness", label: { en: "Harness", zh: "Harness" }, icon: "harness", tone: "harness", col: 2, row: 1 },
              { id: "model", label: { en: "Model", zh: "模型" }, icon: "brain", tone: "model", col: 4, row: 1 },
              { id: "files", label: { en: "Memory files", zh: "记忆文件" }, icon: "notebook", tone: "data", col: 2, row: 2 },
              { id: "chat", label: { en: "This chat", zh: "当前对话" }, icon: "chats", tone: "data", col: 3, row: 2 },
            ],
            edges: [["you", "harness"], ["harness", "model"], ["harness", "files"], ["harness", "chat"]],
            steps: [
              { title: { en: "Monday: you say it", zh: "周一：你说出偏好" }, text: { en: "Your words are added to this chat. For now they exist only here.", zh: "你的话进入当前对话。此时，它们只存在于这里。" }, on: ["you", "harness", "chat"], flow: [{ from: "you", to: "harness", label: { en: "window seat", zh: "靠窗，吃素" } }, { from: "harness", to: "chat", label: { en: "message", zh: "消息" } }] },
              {
                title: { en: "The model asks to save", zh: "模型请求保存" },
                text: { en: "It judges that this will matter later and writes a request, like any other tool call.", zh: "它判断这件事以后还用得上，于是写下一个请求，和别的工具调用一样。" },
                on: ["model", "harness"],
                flow: [{ from: "model", to: "harness", label: { en: "save this", zh: "请保存" } }],
                panel: { title: { en: "Request to write", zh: "写入请求" }, code: { en: '{\n  "name": "memory",\n  "input": {\n    "command": "create",\n    "path": "/memories/travel.md",\n    "file_text": "- Seat: window\\n- Meals: vegetarian"\n  }\n}', zh: '{\n  "name": "memory",\n  "input": {\n    "command": "create",\n    "path": "/memories/travel.md",\n    "file_text": "- 座位：靠窗\\n- 餐食：素食"\n  }\n}' } },
              },
              { title: { en: "The harness writes the file", zh: "Harness 写入文件" }, text: { en: "It checks the path and saves the text on a disk you control.", zh: "它检查路径，然后把文字存到由你管理的磁盘上。" }, on: ["harness", "files"], flow: [{ from: "harness", to: "files", label: { en: "travel.md", zh: "travel.md" } }] },
              { title: { en: "Thursday: a new chat", zh: "周四：新的对话" }, text: { en: "The conversation is empty again. The file is still there.", zh: "对话又是空的，但文件还在。" }, on: ["you", "harness", "files"], flow: [{ from: "you", to: "harness", label: { en: "fly to Tokyo", zh: "订东京机票" } }] },
              {
                title: { en: "Find", zh: "查找" },
                text: { en: "The harness shows the model a short list of memories. The model asks to open the one about travel.", zh: "harness 给模型看一份简短的记忆目录，模型请求打开与旅行有关的那份。" },
                on: ["harness", "files", "model"],
                flow: [{ from: "files", to: "harness", label: { en: "list", zh: "目录" } }, { from: "harness", to: "model", label: { en: "list", zh: "目录" } }, { from: "model", to: "harness", label: { en: "open travel.md", zh: "看 travel.md" } }],
                panel: { title: { en: "The list", zh: "目录" }, code: { en: "/memories/travel.md    seat and meal preferences\n/memories/work.md      office address, working hours\n/memories/family.md    birthdays", zh: "/memories/travel.md    座位和餐食偏好\n/memories/work.md      公司地址、上班时间\n/memories/family.md    家人生日" } },
              },
              { title: { en: "Load", zh: "载入" }, text: { en: "The text of one file enters the conversation. Only now can the model use it.", zh: "这一份文件的内容进入对话。到这时，模型才用得上它。" }, on: ["files", "harness", "model", "chat"], flow: [{ from: "files", to: "harness", label: { en: "2 lines", zh: "两行文字" } }, { from: "harness", to: "chat", label: { en: "2 lines", zh: "两行文字" } }, { from: "harness", to: "model", label: { en: "2 lines", zh: "两行文字" } }] },
              { title: { en: "It “remembers”", zh: "它“记得”了" }, text: { en: "The reply has a window seat and a vegetarian meal. The model itself is the same as on Monday.", zh: "它给出靠窗的座位和素食餐。模型本身和周一时一模一样。" }, on: ["model", "harness", "you"], flow: [{ from: "model", to: "harness", label: { en: "seat 23A", zh: "23A，素食" } }, { from: "harness", to: "you", label: { en: "seat 23A", zh: "23A，素食" } }] },
            ],
          },
        },
        {
          type: "terms",
          items: [
            { term: { en: "Always load", zh: "每次都载入" }, icon: "file", text: { en: "For a few facts needed every time. Simple, but it takes space in every call.", zh: "适合每次都要用的少量事实。简单，但每次调用都占地方。" } },
            { term: { en: "List, then open", zh: "先看目录再打开" }, icon: "books", text: { en: "Show names and one-line summaries. The model opens what it needs. Good for dozens of files.", zh: "只给出文件名和一句话介绍，模型需要哪份就打开哪份。适合几十份文件。" } },
            { term: { en: "Search", zh: "搜索" }, icon: "search", text: { en: "Look for words or similar meaning in a large store. Needed when the list itself would be too long.", zh: "在大量内容里按关键词或相近含义去找。目录本身都太长时，就需要它。" } },
          ],
        },
      ],
    },
    {
      id: "memory-as-a-file",
      kind: "example",
      title: { en: "Memory you can open and read", zh: "打开就能读的记忆" },
      blocks: [
        { type: "p", text: { en: "A memory can be a plain text file. This is good for beginners: you can read it, correct it and delete it. Adding the date and the source helps you judge an old entry later.", zh: "记忆可以就是一个纯文本文件。这对初学者很友好：看得懂，改得了，也删得掉。记下日期和来源，以后才好判断旧内容还能不能信。" } },
        { type: "code", lang: "markdown", title: { en: "/memories/travel.md", zh: "/memories/travel.md" }, code: `# Travel preferences

- Seat: window (user said so, 2026-12-07)
- Meals: vegetarian (user said so, 2026-12-07)
- Avoid departures before 08:00 (user changed two early bookings)` },
        { type: "p", text: { en: "**A real example: Claude Code.** It uses two kinds of memory file. You write `CLAUDE.md`, and Claude Code loads it at the start of a session. It holds what every session needs, such as the test command. With auto memory on, Claude also writes its own notes. The start of an index file, `MEMORY.md`, is loaded each time, and detailed notes are read when needed.", zh: "**真实的例子：Claude Code。** 它有两种记忆文件。`CLAUDE.md` 由你来写，会话开始时载入，放每次都用得上的内容，比如怎么跑测试。开启自动记忆后，Claude 也会自己记笔记：索引文件 `MEMORY.md` 的开头部分每次都会载入，详细笔记则在需要时才去读。" } },
        { type: "code", lang: "markdown", title: { en: "A small CLAUDE.md", zh: "一份简短的 CLAUDE.md" }, code: `# Booking service

- Run tests with \`pnpm test\`
- Prices are stored in cents, never as decimals
- API handlers live in \`src/api/\`` },
        { type: "note", tone: "warn", title: { en: "Memory is advice", zh: "记忆只是参考" }, text: { en: "A loaded memory is text the model reads, so it can still be missed or misread. A rule that must never be broken belongs in a permission check in code.", zh: "载入的记忆只是模型读到的文字，仍可能被漏看或误解。绝对不能违反的规则，要写进代码里的权限检查。" } },
      ],
    },
    {
      id: "what-to-save",
      kind: "practice",
      title: { en: "What deserves to be saved", zh: "什么值得记下来" },
      blocks: [
        { type: "p", text: { en: "Saving everything makes the useful parts hard to find. Ask three questions: will it matter in another chat, will it still be true, and is it hard to look up again?", zh: "什么都存，有用的反而难找。可以问三个问题：换个对话还用得上吗？到时候还成立吗？重新查起来麻烦吗？" } },
        {
          type: "sorter",
          data: {
            prompt: { en: "The travel agent hears each of these. Where should it go?", zh: "旅行助手听到了下面这些话，各该怎么处理？" },
            bins: [
              { id: "save", label: { en: "Save for later", zh: "存入长期记忆" }, tone: "data" },
              { id: "chat", label: { en: "This chat only", zh: "只留在本次对话" }, tone: "neutral" },
              { id: "never", label: { en: "Do not store", zh: "不要保存" }, tone: "human" },
            ],
            items: [
              { label: { en: "“I am allergic to peanuts.”", zh: "“我对花生过敏。”" }, bin: "save", icon: "warning", why: { en: "It matters for every trip and rarely changes. It is also health information, so ask first and let the user see and delete it.", zh: "每次出行都有关，也很少改变。不过这是健康信息，要先征得同意，并让用户能查看和删除。" } },
              { label: { en: "“Show me the second flight again.”", zh: "“再给我看看第二个航班。”" }, bin: "chat", icon: "message", why: { en: "It has no meaning outside this conversation.", zh: "离开这个对话，这句话就没有意义了。" } },
              { label: { en: "“My airline password is...”", zh: "“我的航空公司密码是……”" }, bin: "never", icon: "key", why: { en: "Secrets belong in a password manager. Anything in memory may be loaded into a later prompt.", zh: "密码应该放在密码管理器里。记忆中的内容，以后都可能被载入提示词。" } },
              { label: { en: "“Use my work address for invoices from now on.”", zh: "“以后发票都寄到公司地址。”" }, bin: "save", icon: "file", why: { en: "“From now on” is a standing decision.", zh: "“以后都”说明这是长期有效的决定。" } },
              { label: { en: "Today's ticket price: $412", zh: "今天的票价：412 美元" }, bin: "chat", icon: "money", why: { en: "It will be wrong soon. Look it up again next time.", zh: "很快就不准了，下次重新查就好。" } },
            ],
          },
        },
        {
          type: "list",
          items: [
            { en: "Update an existing entry before adding a new one. Two entries that disagree are worse than none.", zh: "先改已有的条目，再考虑新增。两条互相矛盾的记忆，比没有还糟。" },
            { en: "Keep each user's memories apart, and check in code that a path stays inside the memory folder.", zh: "不同用户的记忆要分开存放，并用代码检查路径没有跑出记忆文件夹。" },
            { en: "Be careful with text from web pages and emails. If a false instruction is saved, it comes back in every later chat.", zh: "对来自网页和邮件的内容要小心。一条假指令如果被存下来，以后每个对话都会再次出现。" },
          ],
        },
      ],
    },
  ],
  tools: [
    { name: "Claude memory tool", brand: "claude", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool", text: { en: "The model asks to view, create or edit memory files. Your program does it and decides where they are stored.", zh: "模型请求查看、新建或修改记忆文件，由你的程序执行，存在哪里也由你决定。" } },
    { name: "Claude Code memory", brand: "claude-code", url: "https://code.claude.com/docs/en/memory", text: { en: "`CLAUDE.md` for what you write, auto memory for what Claude notes down.", zh: "你写的内容放在 `CLAUDE.md`，Claude 自己记的放在自动记忆里。" } },
    { name: "PostgreSQL", brand: "postgres", url: "https://www.postgresql.org/docs/", text: { en: "A database suits memory for many users, where you need access rules, search and reliable deletion.", zh: "用户很多，又需要访问控制、搜索和可靠删除时，适合把记忆放进数据库。" } },
  ],
  quiz: [
    { q: { en: "Within one chat, the model recalls your third message. Why?", zh: "在同一个对话里，模型记得你说的第三句话，为什么？" }, options: [{ en: "It learned from the message", zh: "它从那句话里学到了东西" }, { en: "The harness sent that message again", zh: "harness 又把那句话发了一遍" }, { en: "It saved the message inside itself", zh: "它把那句话存在了自己内部" }], answer: 1, why: { en: "Earlier messages are part of the input on every call. Leave them out and the model cannot know them.", zh: "之前的消息是每次调用输入的一部分。不发给它，它就无从知道。" } },
    { q: { en: "A preference is saved in a file, but the agent ignores it in a new chat. What do you check first?", zh: "偏好已经存进文件，新对话里 agent 却没有照做。先查什么？" }, options: [{ en: "Whether the file's text was in the model's input", zh: "文件内容有没有出现在模型的输入里" }, { en: "Whether the model needs more training", zh: "模型是不是需要继续训练" }, { en: "Whether the disk is fast enough", zh: "磁盘够不够快" }], answer: 0, why: { en: "A saved memory has no effect until it is found and loaded.", zh: "存下来的记忆，要被找到并载入才会起作用。" } },
  ],
  sources: [
    { label: "Claude docs: Memory tool", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool" },
    { label: "Claude Code: How Claude remembers your project", url: "https://code.claude.com/docs/en/memory" },
    { label: "Anthropic: Effective context engineering for AI agents", url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents" },
  ],
};
