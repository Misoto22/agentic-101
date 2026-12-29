import type { LessonBody } from "../types";

export const memory: LessonBody | null = {
  essence: {
    en: "The model remembers nothing between calls. Memory is text the harness saves, finds again, and puts back in front of it.",
    zh: "两次调用之间，模型什么都不记得。记忆是由 harness 保存、查找，再放到模型面前的文字。",
  },
  sections: [
    {
      id: "why-it-forgets",
      kind: "idea",
      title: { en: "Why the model has no memory", zh: "模型为什么没有记忆" },
      blocks: [
        { type: "p", text: { en: "On Monday you tell a travel agent program: “I always want a window seat, and I am vegetarian.” On Thursday you open a new chat and ask for a flight to Tokyo. It offers you an aisle seat.", zh: "周一，你告诉旅行助手：“我每次都要靠窗的座位，而且我吃素。”周四你新开一个对话，让它订去东京的机票，它却给你选了过道座位。" } },
        { type: "p", text: { en: "Using a model does not change it. What it learned in training stays fixed while you use it, and each call starts from zero. Within one chat it seems to remember, only because the harness sends the earlier messages again every time.", zh: "使用模型并不会改变模型。它在训练中学到的东西，在你使用时是固定的，每次调用都从零开始。在同一个对话里，它看似记得前面的内容，是因为 harness 每次都把之前的消息重新发送一遍。" } },
        {
          type: "table",
          head: [{ en: "Aspect", zh: "对比项" }, { en: "Short-term", zh: "短期记忆" }, { en: "Long-term", zh: "长期记忆" }],
          rows: [
            [{ en: "What it holds", zh: "存什么" }, { en: "The messages of one conversation", zh: "一个对话里的消息" }, { en: "Facts chosen because they will be useful later", zh: "挑选出来、以后还会用到的事实" }],
            [{ en: "Who can use it", zh: "在哪里能用" }, { en: "Only this conversation", zh: "只在这个对话里" }, { en: "Any later conversation", zh: "以后的任何对话" }],
            [{ en: "How long it lasts", zh: "能留多久" }, { en: "Until the conversation ends or is shortened", zh: "到对话结束或被压缩为止" }, { en: "Until someone corrects or deletes it", zh: "直到有人修改或删除它" }],
            [{ en: "What the model sees", zh: "模型能看到多少" }, { en: "Usually all of it", zh: "通常是全部" }, { en: "Only the part that is loaded", zh: "只有被载入的部分" }],
            [{ en: "Where it is kept", zh: "放在哪里" }, { en: "In the running program, often with a copy in a database", zh: "运行中的程序里，通常还会在数据库里留一份" }, { en: "In files or a database", zh: "文件或数据库里" }],
            [{ en: "Like", zh: "好比" }, { en: "Papers on your desk", zh: "桌上摊开的纸" }, { en: "Folders in a cabinet", zh: "柜子里的文件夹" }],
          ],
        },
        { type: "note", tone: "key", title: { en: "A database does not make it long-term", zh: "存进数据库，不等于长期记忆" }, text: { en: "Chat apps often save every message in a database so that you can reopen an old chat. That is still short-term memory: the messages serve only that one chat. A memory is long-term when a different conversation can load it.", zh: "聊天应用常把每条消息都存进数据库，方便你重新打开旧对话。这仍然是短期记忆，因为这些消息只供那一个对话使用。能被另一个对话载入的，才是长期记忆。" } },
        { type: "p", text: { en: "Long-term memory can hold three kinds of content. The names in brackets are the ones you will meet in other articles.", zh: "长期记忆可以存放三类内容。括号里是其他文章中常见的名称。" } },
        {
          type: "terms",
          items: [
            { term: { en: "Facts (semantic)", zh: "事实（semantic）" }, icon: "file", text: { en: "What is true about a user or a project, such as “vegetarian”.", zh: "关于用户或项目的事实，例如“吃素”。" } },
            { term: { en: "Past events (episodic)", zh: "经历（episodic）" }, icon: "hourglass", text: { en: "What happened and how it ended, such as “the 07:00 flight was booked, then changed”.", zh: "发生过什么、结果如何，例如“订过早上 7 点的航班，后来改签了”。" } },
            { term: { en: "Ways of working (procedural)", zh: "做法（procedural）" }, icon: "checklist", text: { en: "How a task should be done, such as “show three options before booking”.", zh: "一件事应该怎样做，例如“预订之前先给出三个选项”。" } },
          ],
        },
      ],
    },
    {
      id: "write-find-load",
      kind: "mechanism",
      title: { en: "Write, find, load", zh: "写入、查找、载入" },
      blocks: [
        { type: "p", text: { en: "Long-term memory is three small jobs. See which part does each one, across two separate chats.", zh: "长期记忆由三个小步骤组成。下面展示在前后两个对话中，每个步骤由谁完成。" } },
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
                text: { en: "It judges that this will matter later and writes a request, like any other tool call.", zh: "它判断这项信息以后还会用到，于是写下一个请求，与其他工具调用相同。" },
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
              { title: { en: "Load", zh: "载入" }, text: { en: "The text of one file enters the conversation. Only now can the model use it.", zh: "这一份文件的内容进入对话。这时，模型才能使用它。" }, on: ["files", "harness", "model", "chat"], flow: [{ from: "files", to: "harness", label: { en: "2 lines", zh: "两行文字" } }, { from: "harness", to: "chat", label: { en: "2 lines", zh: "两行文字" } }, { from: "harness", to: "model", label: { en: "2 lines", zh: "两行文字" } }] },
              { title: { en: "It “remembers”", zh: "它“记得”了" }, text: { en: "The reply has a window seat and a vegetarian meal. The model itself is the same as on Monday.", zh: "它给出靠窗的座位和素食餐。模型本身和周一时完全相同。" }, on: ["model", "harness", "you"], flow: [{ from: "model", to: "harness", label: { en: "seat 23A", zh: "23A，素食" } }, { from: "harness", to: "you", label: { en: "seat 23A", zh: "23A，素食" } }] },
            ],
          },
        },
        {
          type: "terms",
          items: [
            { term: { en: "Always load", zh: "每次都载入" }, icon: "file", text: { en: "For a few facts needed every time. Simple, but it takes space in every call.", zh: "适合每次都要用的少量事实。做法简单，但每次调用都占用空间。" } },
            { term: { en: "List, then open", zh: "先看目录再打开" }, icon: "books", text: { en: "Show names and one-line summaries. The model opens what it needs. Good for dozens of files.", zh: "只给出文件名和一句话介绍，模型需要哪份就打开哪份。适合几十份文件。" } },
            { term: { en: "Search", zh: "搜索" }, icon: "search", text: { en: "Look for words or similar meaning in a large store. Needed when the list itself would be too long.", zh: "在大量内容里按关键词或相近含义去找。目录本身过长时，就需要搜索。" } },
          ],
        },
      ],
    },
    {
      id: "memory-as-a-file",
      kind: "example",
      title: { en: "Memory you can open and read", zh: "可以直接打开阅读的记忆" },
      blocks: [
        { type: "p", text: { en: "A memory can be a plain text file. This is good for beginners: you can read it, correct it and delete it. Adding the date and the source helps you judge an old entry later.", zh: "记忆可以只是一个纯文本文件。这种形式适合初学者，因为你可以阅读、修改和删除它。记下日期和来源，有助于以后判断旧内容是否仍然可信。" } },
        { type: "code", lang: "markdown", title: { en: "/memories/travel.md", zh: "/memories/travel.md" }, code: `# Travel preferences

- Seat: window (user said so, 2026-12-07)
- Meals: vegetarian (user said so, 2026-12-07)
- Avoid departures before 08:00 (user changed two early bookings)` },
        { type: "p", text: { en: "**A real example: Claude Code.** It uses two kinds of memory file. You write `CLAUDE.md`, and Claude Code loads it at the start of a session. It holds what every session needs, such as the test command. With auto memory on, Claude also writes its own notes. The start of an index file, `MEMORY.md`, is loaded each time, and detailed notes are read when needed.", zh: "**真实的例子：Claude Code。** 它有两种记忆文件。`CLAUDE.md` 由你来写，会话开始时载入，存放每次都需要的内容，例如运行测试的命令。开启自动记忆后，Claude 也会自己记笔记：索引文件 `MEMORY.md` 的开头部分每次都会载入，详细笔记则在需要时读取。" } },
        { type: "code", lang: "markdown", title: { en: "A small CLAUDE.md", zh: "一份简短的 CLAUDE.md" }, code: `# Booking service

- Run tests with \`pnpm test\`
- Prices are stored in cents, never as decimals
- API handlers live in \`src/api/\`` },
        { type: "note", tone: "warn", title: { en: "Memory is advice", zh: "记忆只是参考" }, text: { en: "A loaded memory is text the model reads, so it can still be missed or misread. A rule that must never be broken belongs in a permission check in code.", zh: "载入的记忆只是模型读到的文字，仍可能被漏看或误解。绝对不能违反的规则，要写进代码里的权限检查。" } },
      ],
    },
    {
      id: "memory-in-a-database",
      kind: "example",
      title: { en: "Memory in a database", zh: "存在数据库里的记忆" },
      blocks: [
        { type: "p", text: { en: "Files work well for one person on one computer. Now suppose the travel agent is a website with thousands of customers. Its memories usually move into a database. The three jobs stay the same: write, find, load.", zh: "一个人在一台电脑上使用，文件就很合适。假如旅行助手是一个网站，有几千位客户，记忆通常就要放进数据库。三个步骤不变，仍然是写入、查找、载入。" } },
        {
          type: "table",
          head: [{ en: "Question", zh: "要考虑的问题" }, { en: "Files", zh: "文件" }, { en: "Database", zh: "数据库" }],
          rows: [
            [{ en: "Who uses it", zh: "谁在用" }, { en: "One person or one project", zh: "一个人或一个项目" }, { en: "Many users, several servers", zh: "很多用户、多台服务器" }],
            [{ en: "How to find something", zh: "怎样查找" }, { en: "Read a list, or search the text", zh: "看目录，或搜索文字" }, { en: "Ask by user, topic, date or meaning", zh: "按用户、主题、日期或含义查询" }],
            [{ en: "Two writes at once", zh: "同时写入" }, { en: "One can overwrite the other", zh: "可能互相覆盖" }, { en: "The database puts them in order", zh: "由数据库安排先后" }],
            [{ en: "Read and correct by hand", zh: "人工查看和修改" }, { en: "Open the file", zh: "直接打开文件" }, { en: "Needs a page or a tool", zh: "需要专门的页面或工具" }],
          ],
        },
        { type: "p", text: { en: "Below, one database has two tables. `messages` keeps every chat, which is short-term memory. `memories` keeps chosen facts, which is long-term memory.", zh: "下面的数据库里有两张表：`messages` 保存每个对话的消息，属于短期记忆；`memories` 保存挑选出来的事实，属于长期记忆。" } },
        {
          type: "scene",
          scene: {
            title: { en: "One database, two kinds of memory", zh: "一个数据库，两种记忆" },
            cols: 4,
            rows: 2,
            nodes: [
              { id: "you", label: { en: "You", zh: "你" }, icon: "user", tone: "human", col: 1, row: 1 },
              { id: "harness", label: { en: "Harness", zh: "Harness" }, icon: "harness", tone: "harness", col: 2, row: 1 },
              { id: "model", label: { en: "Model", zh: "模型" }, icon: "brain", tone: "model", col: 4, row: 1 },
              { id: "messages", label: { en: "messages", zh: "消息表" }, icon: "chats", tone: "data", col: 2, row: 2 },
              { id: "memories", label: { en: "memories", zh: "记忆表" }, icon: "database", tone: "data", col: 3, row: 2 },
            ],
            edges: [["you", "harness"], ["harness", "model"], ["harness", "messages"], ["harness", "memories"]],
            steps: [
              { title: { en: "A new chat opens", zh: "打开新对话" }, text: { en: "You are signed in, so the harness knows that you are user 42. Your message is saved in the table for this chat.", zh: "你已经登录，所以 harness 知道你是 42 号用户。你的消息存进消息表，归在这个对话下。" }, on: ["you", "harness", "messages"], flow: [{ from: "you", to: "harness", label: { en: "fly to Osaka", zh: "订大阪机票" } }, { from: "harness", to: "messages", label: { en: "message", zh: "消息" } }] },
              {
                title: { en: "Find your rows", zh: "查找你的记忆" },
                text: { en: "The harness asks only for rows that belong to user 42. Other customers' rows never leave the database.", zh: "harness 只查询属于 42 号用户的行，其他客户的内容不会被取出。" },
                on: ["harness", "memories"],
                flow: [{ from: "memories", to: "harness", label: { en: "2 rows", zh: "两行记忆" } }],
                panel: { title: { en: "Rows that came back", zh: "查询结果" }, code: { en: "user_id  topic  fact        updated\n42       meals  vegetarian  2026-12-07\n42       seat   window      2026-12-07", zh: "user_id  topic  fact    updated\n42       餐食   吃素    2026-12-07\n42       座位   靠窗    2026-12-07" } },
              },
              {
                title: { en: "Load them as text", zh: "转成文字载入" },
                text: { en: "The model cannot see the table. The harness turns the rows into lines of text and sends them with your message.", zh: "模型看不到数据库里的表。harness 把这些行转成文字，和你的消息一起发给它。" },
                on: ["harness", "model"],
                flow: [{ from: "harness", to: "model", label: { en: "facts + message", zh: "记忆和消息" } }],
                panel: { title: { en: "What the model receives", zh: "模型收到的内容" }, code: { en: "[memory]  - meals: vegetarian (saved 2026-12-07)\n          - seat: window (saved 2026-12-07)\n[user]    Book a flight to Osaka. By the way,\n          I eat fish again.", zh: "[记忆]  - 餐食：吃素（2026-12-07 保存）\n        - 座位：靠窗（2026-12-07 保存）\n[用户]  订一张去大阪的机票。\n        对了，我又开始吃鱼了。" } },
              },
              {
                title: { en: "The model asks for a change", zh: "模型请求修改" },
                text: { en: "It names the topic and the new fact. It does not say whose memory this is: the harness knows that from your sign-in.", zh: "它写明主题和新的事实，但不写这是谁的记忆。这一点由 harness 根据你的登录信息确定。" },
                on: ["model", "harness"],
                flow: [{ from: "model", to: "harness", label: { en: "change meals", zh: "修改餐食" } }],
                panel: { title: { en: "Request to write", zh: "写入请求" }, code: { en: '{\n  "name": "remember",\n  "input": {\n    "topic": "meals",\n    "fact": "eats fish, no meat"\n  }\n}', zh: '{\n  "name": "remember",\n  "input": {\n    "topic": "餐食",\n    "fact": "吃鱼，不吃肉"\n  }\n}' } },
              },
              {
                title: { en: "Replace the row", zh: "替换原来的行" },
                text: { en: "Each user has one row per topic, so the new fact replaces the old one. No contradiction stays behind.", zh: "每位用户的每个主题只有一行，所以新的事实会替换旧的，不会留下互相矛盾的内容。" },
                on: ["harness", "memories"],
                flow: [{ from: "harness", to: "memories", label: { en: "new fact", zh: "新的事实" } }],
                panel: { title: { en: "The table afterwards", zh: "修改后的表" }, code: { en: "user_id  topic  fact                updated\n42       meals  eats fish, no meat  2026-12-30\n42       seat   window              2026-12-07", zh: "user_id  topic  fact          updated\n42       餐食   吃鱼，不吃肉  2026-12-30\n42       座位   靠窗          2026-12-07" } },
              },
              { title: { en: "Next month, another chat", zh: "下个月，又一个新对话" }, text: { en: "The two rows are loaded again. The messages of the old chat stay in their table, unless you reopen that chat.", zh: "这两行会再次载入。旧对话的消息仍留在消息表里，除非你重新打开那个对话。" }, on: ["memories", "harness", "model"], flow: [{ from: "memories", to: "harness", label: { en: "2 rows", zh: "两行记忆" } }, { from: "harness", to: "model", label: { en: "2 lines", zh: "两行文字" } }] },
            ],
          },
        },
        { type: "p", text: { en: "This version runs with Python alone. SQLite is a small database that lives in one file. Run it twice: the facts are still there, and user 77 never appears in the answer for user 42.", zh: "下面的版本只需要 Python 就能运行。SQLite 是一个小型数据库，整个库就是一个文件。运行两次可以看到：事实仍然保留，查询 42 号用户时也不会出现 77 号用户的内容。" } },
        { type: "code", lang: "python", title: { en: "memory_db.py", zh: "memory_db.py" }, code: `import sqlite3

db = sqlite3.connect("memory.db")
db.execute("""CREATE TABLE IF NOT EXISTS memories (
    user_id INTEGER, topic TEXT, fact TEXT, source TEXT,
    updated TEXT DEFAULT CURRENT_DATE,
    PRIMARY KEY (user_id, topic))""")

def remember(user_id, topic, fact, source):
    with db:  # saves the change
        db.execute("""INSERT INTO memories (user_id, topic, fact, source)
            VALUES (?, ?, ?, ?)
            ON CONFLICT (user_id, topic) DO UPDATE SET
            fact = excluded.fact, source = excluded.source,
            updated = CURRENT_DATE""", (user_id, topic, fact, source))

def recall(user_id):
    rows = db.execute("""SELECT topic, fact, updated FROM memories
        WHERE user_id = ? ORDER BY topic LIMIT 20""", (user_id,))
    return "\\n".join(f"- {t}: {f} (saved {d})" for t, f, d in rows)

def forget(user_id, topic):
    with db:
        db.execute("DELETE FROM memories WHERE user_id = ? AND topic = ?",
                   (user_id, topic))

remember(42, "seat", "window", "user said so")
remember(42, "meals", "vegetarian", "user said so")
remember(77, "seat", "aisle", "user said so")
remember(42, "meals", "eats fish, no meat", "user said so")
print(recall(42))` },
        { type: "p", text: { en: "`recall` loads everything a user has, up to 20 rows. When there are too many rows for that, choose a way to search:", zh: "`recall` 会载入一位用户的全部记忆，最多 20 行。内容再多，就要选择一种查找方式：" } },
        {
          type: "table",
          head: [{ en: "Way to search", zh: "查找方式" }, { en: "Good for", zh: "适合" }, { en: "Example", zh: "例子" }],
          rows: [
            [{ en: "Exact field", zh: "按字段精确查询" }, { en: "Settings and preferences with a known topic", zh: "主题明确的设置和偏好" }, { en: "topic = seat", zh: "主题 = 座位" }],
            [{ en: "Keyword", zh: "关键词搜索" }, { en: "Names, codes, exact words", zh: "名称、编号和原词" }, { en: "Every note that says “Osaka”", zh: "所有提到“大阪”的记录" }],
            [{ en: "Meaning (embeddings)", zh: "按含义搜索（向量）" }, { en: "Many free-text notes, worded differently each time", zh: "大量自由书写、说法不一的记录" }, { en: "“Hates early mornings” is found for “07:00 flight”", zh: "查“早上 7 点的航班”，能找到“不喜欢早起”" }],
          ],
        },
        { type: "p", text: { en: "Start with exact fields. A vector database is only needed for the last row of the table, and it works in the same way as in [Retrieval (RAG)](/learn/rag). RAG usually searches documents that people wrote. Memory searches what the agent saved about its own users and work.", zh: "先从按字段查询开始。只有表格最后一行的情况才需要向量搜索，原理与[检索增强（RAG）](/learn/rag)一课相同。RAG 通常搜索人写好的文档，记忆搜索的则是 agent 自己保存的、关于用户和工作的内容。" } },
        { type: "note", tone: "warn", title: { en: "Never let the model choose the user", zh: "不要让模型决定查询哪个用户" }, text: { en: "The user number comes from the sign-in, and code adds it to every query. If the model could fill it in, one wrong or tricked request would show another customer's memories. PostgreSQL can add a second check with row security, which limits the rows each database role may read or change.", zh: "用户编号来自登录信息，由代码加进每一次查询。如果让模型来填，一次出错或受骗的请求就可能泄露其他客户的记忆。PostgreSQL 还可以用行级安全（row security）再加一道检查，限制每个数据库角色能读写哪些行。" } },
      ],
    },
    {
      id: "what-to-save",
      kind: "practice",
      title: { en: "What deserves to be saved", zh: "什么值得保存" },
      blocks: [
        { type: "p", text: { en: "Saving everything makes the useful parts hard to find. Ask three questions: will it matter in another chat, will it still be true, and is it hard to look up again?", zh: "如果什么都保存，有用的内容反而难找。可以问三个问题：在另一个对话中还有用吗？到时候仍然正确吗？重新查找是否困难？" } },
        {
          type: "sorter",
          data: {
            prompt: { en: "The travel agent hears each of these. Where should it go?", zh: "旅行助手收到下面这些信息，分别应该如何处理？" },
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
              { label: { en: "Today's ticket price: $412", zh: "今天的票价：412 美元" }, bin: "chat", icon: "money", why: { en: "It will be wrong soon. Look it up again next time.", zh: "这个价格很快就会过时，下次应该重新查询。" } },
            ],
          },
        },
        {
          type: "list",
          items: [
            { en: "Keep each user's memories apart, and check it in code: a path stays inside the memory folder, a query always names the user.", zh: "不同用户的记忆要分开存放，并用代码检查：路径不能超出记忆文件夹，查询必须限定用户。" },
            { en: "Decide when to write. Saving during the chat works at once but adds a step. A separate job after the chat adds no waiting, but the memory arrives later.", zh: "确定何时写入。在对话中保存，立刻生效，但多一个步骤；对话结束后由单独的任务整理，不用等待，但记忆会晚一些才能用。" },
            { en: "When a user asks you to delete a memory, delete every copy: the row, its embedding, and any summary that repeats it.", zh: "用户要求删除记忆时，要删掉每一份副本：数据行、对应的向量，以及重复了这项内容的摘要。" },
            { en: "Be careful with text from web pages and emails. If a false instruction is saved, it comes back in every later chat.", zh: "对来自网页和邮件的内容要小心。一条假指令如果被存下来，以后每个对话都会再次出现。" },
          ],
        },
      ],
    },
    {
      id: "when-memories-conflict",
      kind: "practice",
      title: { en: "When new information contradicts old", zh: "新信息与旧记忆冲突时" },
      blocks: [
        { type: "p", text: { en: "You were vegetarian, and now you eat fish. If both notes stay in memory, the agent may load the wrong one. So before it writes, the harness finds the entries on the same topic and shows them to the model. The model decides how the new information relates to them, and the harness carries out the change.", zh: "你以前吃素，现在开始吃鱼了。如果两条记录都留着，agent 可能会载入错的那条。所以写入之前，harness 要先找出同一主题的旧条目，交给模型看。由模型判断新旧信息的关系，再由 harness 执行修改。" } },
        {
          type: "table",
          head: [{ en: "How they relate", zh: "新旧信息的关系" }, { en: "Example", zh: "例子" }, { en: "What to do", zh: "怎么处理" }],
          rows: [
            [{ en: "The same fact again", zh: "重复" }, { en: "“As I said, a window seat”", zh: "“我说过，要靠窗”" }, { en: "Add nothing", zh: "不新增" }],
            [{ en: "The fact has changed", zh: "事实变了" }, { en: "“I eat fish now”", zh: "“我现在吃鱼了”" }, { en: "Replace the old entry", zh: "替换旧条目" }],
            [{ en: "Both are true in different cases", zh: "两者都对，适用情况不同" }, { en: "“An aisle seat on night flights”", zh: "“夜间航班要过道座位”" }, { en: "Keep both, and write down when each applies", zh: "都保留，并写明各自适用的情况" }],
            [{ en: "An exception for today", zh: "只是这次例外" }, { en: "“Any seat is fine this time”", zh: "“这次坐哪里都行”" }, { en: "Follow it in this chat, leave the memory alone", zh: "在本次对话中照办，不改记忆" }],
            [{ en: "No longer true, nothing replaces it", zh: "不再成立，也没有新内容" }, { en: "“I cancelled my airline card”", zh: "“我的航空会员卡已经注销了”" }, { en: "Delete the entry", zh: "删除这一条" }],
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
    { name: "Claude memory tool", brand: "claude", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool", text: { en: "The model asks to view, create or edit memory files. Your program does it and decides where they are stored.", zh: "模型请求查看、新建或修改记忆文件，由你的程序执行，存在哪里也由你决定。" } },
    { name: "Claude Code memory", brand: "claude-code", url: "https://code.claude.com/docs/en/memory", text: { en: "`CLAUDE.md` for what you write, auto memory for what Claude notes down.", zh: "你写的内容放在 `CLAUDE.md`，Claude 自己记的放在自动记忆里。" } },
    { name: "PostgreSQL", brand: "postgres", url: "https://www.postgresql.org/docs/", text: { en: "A database suits memory for many users, where you need access rules, search and reliable deletion.", zh: "用户很多，又需要访问控制、搜索和可靠删除时，适合把记忆放进数据库。" } },
    { name: "LangGraph memory", brand: "langgraph", url: "https://docs.langchain.com/oss/python/concepts/memory", text: { en: "Keeps both kinds apart: a checkpointer saves one conversation, a store holds facts for all of them.", zh: "把两种记忆分开管理：checkpointer 保存单个对话，store 存放所有对话都能用的事实。" } },
  ],
  quiz: [
    { q: { en: "Within one chat, the model recalls your third message. Why?", zh: "在同一个对话里，模型记得你的第三条消息。为什么？" }, options: [{ en: "It learned from that message", zh: "它从那条消息中学到了内容" }, { en: "The harness sent that message again", zh: "harness 再次发送了那条消息" }, { en: "It saved the message inside itself", zh: "它把那条消息存在了自己内部" }], answer: 1, miss: { 0: { en: "Talking to a model does not change its weights.", zh: "和模型对话不会改变它的权重。" }, 2: { en: "A model has no storage of its own between calls.", zh: "两次调用之间，模型自己没有任何存储空间。" } }, why: { en: "Earlier messages are part of the input on every call. Leave them out and the model cannot know them.", zh: "之前的消息是每次调用输入的一部分。如果不发送，模型就无从知道。" } },
    { q: { en: "After you tell a model your preferences, the model itself has changed.", zh: "你把偏好告诉模型之后，模型本身就发生了改变。" }, answer: false, why: { en: "What a model learned in training stays fixed while you use it. A preference lasts only if the harness saves it and loads it again.", zh: "模型在训练中学到的东西，在使用时是固定的。偏好要由 harness 保存并再次载入，才能在以后起作用。" } },
    { q: { en: "A preference is saved in a file, but the agent ignores it in a new chat. What do you check first?", zh: "偏好已经存进文件，但 agent 在新对话里没有遵循。应该先检查什么？" }, options: [{ en: "Whether the model needs more training", zh: "模型是否需要继续训练" }, { en: "Whether the file has a date and a source", zh: "文件是否写明了日期和来源" }, { en: "Whether the file's text was in the model's input", zh: "文件内容是否出现在模型的输入里" }], answer: 2, miss: { 0: { en: "Training is not involved. The preference is in a file, so follow the path of the file.", zh: "这和训练无关。偏好保存在文件里，应该沿着文件的去向检查。" }, 1: { en: "Those details help you judge a note later. They do not make the agent read it.", zh: "这些信息方便以后判断笔记是否可信，但不会让 agent 读到它。" } }, why: { en: "A saved memory has no effect until it is found and loaded.", zh: "保存的记忆，要被找到并载入之后才会起作用。" } },
    { q: { en: "A travel agent program receives these four messages. Which ones are worth saving for later chats? Select all that apply.", zh: "旅行助手收到下面四条信息。哪些值得保存到以后的对话中使用？" }, options: [{ en: "“I always travel with my dog.”", zh: "“我每次旅行都带着我的狗。”" }, { en: "“The exchange rate today is 7.1.”", zh: "“今天的汇率是 7.1。”" }, { en: "“From now on, send my plans to my assistant too.”", zh: "“以后行程也请发给我的助理。”" }, { en: "“The PIN of my bank card is...”", zh: "“我的银行卡密码是……”" }], answer: [0, 2], miss: { 1: { en: "It is true only today, and a saved copy would mislead later trips.", zh: "它只在今天有效，存下来反而会误导以后的行程。" }, 3: { en: "A password in memory can leak through any later conversation.", zh: "密码存进记忆后，之后的任何一次对话都可能把它泄露出去。" } }, why: { en: "Both will matter in other chats and stay true. The exchange rate is soon out of date and easy to look up, and a PIN should never be stored in memory.", zh: "这两条在其他对话中也有用，而且长期有效。汇率很快就会过时，也容易重新查询；银行卡密码则不应该存入记忆。" } },
    { q: { en: "A chat app saves every message in PostgreSQL. You reopen an old chat and it continues, but a new chat does not know your preferences. What is missing?", zh: "一个聊天应用把每条消息都存进 PostgreSQL。重新打开旧对话可以继续聊，但新对话不知道你的偏好。缺少的是什么？" }, options: [{ en: "A larger context window for the new chat", zh: "让新对话使用更大的上下文窗口" }, { en: "A step that saves chosen facts and loads them in every chat", zh: "挑选事实保存，并在每个对话中载入的步骤" }, { en: "A vector database in place of PostgreSQL", zh: "用向量数据库代替 PostgreSQL" }], answer: 1, miss: { 0: { en: "The new chat is almost empty. Space is not the problem.", zh: "新对话几乎是空的，问题不在空间大小。" }, 2: { en: "Another store changes how you search. The messages would still belong to the old chat only.", zh: "换一种存储只改变查找方式，这些消息仍然只属于旧对话。" } }, why: { en: "Saved messages are short-term memory for one chat, wherever they are stored. Long-term memory needs facts that any chat can load.", zh: "保存下来的消息，无论存在哪里，都只是某一个对话的短期记忆。长期记忆需要的是任何对话都能载入的事实。" } },
  ],
  sources: [
    { label: "Claude docs: Memory tool", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool" },
    { label: "Claude Code: How Claude remembers your project", url: "https://code.claude.com/docs/en/memory" },
    { label: "LangChain docs: Memory overview", url: "https://docs.langchain.com/oss/python/concepts/memory" },
    { label: "Zep: A Temporal Knowledge Graph Architecture for Agent Memory", url: "https://arxiv.org/html/2501.13956" },
    { label: "PostgreSQL docs: Row security policies", url: "https://www.postgresql.org/docs/18/ddl-rowsecurity.html" },
    { label: "Anthropic: Effective context engineering for AI agents", url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents" },
  ],
};
