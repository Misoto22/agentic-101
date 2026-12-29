import type { LessonBody } from "../types";

export const frontendBackend: LessonBody = {
  essence: {
    en: "The frontend is what you see, the backend does the work and checks the rules, and the database remembers.",
    zh: "前端是你看得到的部分，后端负责办事和把关，数据库负责记住。",
  },
  sections: [
    {
      id: "three-rooms",
      kind: "idea",
      title: { en: "An app is like a restaurant", zh: "把应用想成一家餐厅" },
      blocks: [
        { type: "p", text: { en: "In a restaurant you sit in the dining room. You read the menu, talk to a waiter and get your plate. The cooking happens in the kitchen, where guests do not go. The ingredients are kept in the storeroom, and only the staff fetch things from it.", zh: "去餐厅吃饭，你坐在餐厅的大堂里：看菜单、点菜、等上菜。菜是在后厨做的，客人不进去。食材放在库房，也只有店里的人去取。" } },
        { type: "p", text: { en: "Most apps you use have the same three rooms: shopping, banking, booking a class.", zh: "你平时用的应用，不管是购物、银行还是约课，大多也分成这三块。" } },
        { type: "story", data: { item: { en: "Tomato omelette", zh: "番茄煎蛋" }, stock: [{ name: { en: "Tomato omelette", zh: "番茄煎蛋" }, left: 3 }, { name: { en: "Noodle soup", zh: "汤面" }, left: 8 }, { name: { en: "Apple pie", zh: "苹果派" }, left: 0 }],
          rooms: [{ id: "hall", label: { en: "Dining room", zh: "大堂" }, means: { en: "frontend", zh: "前端" } }, { id: "kitchen", label: { en: "Kitchen", zh: "后厨" }, means: { en: "backend", zh: "后端" } }, { id: "store", label: { en: "Storeroom", zh: "库房" }, means: { en: "database", zh: "数据库" } }],
          steps: [
            { chip: { en: "Order", zh: "点菜" }, title: { en: "A guest orders", zh: "客人点菜" }, text: { en: "The menu is in the dining room, so choosing happens there. In an app, this is the page with its buttons.", zh: "菜单在大堂，客人就在大堂里点。对应到应用，就是页面和上面的按钮。" }, room: "hall", waiter: "hall", cook: "stove", say: { by: "guest", text: { en: "One tomato omelette, please", zh: "来份番茄煎蛋" } }, page: "ready", left: 3 },
            { chip: { en: "Send", zh: "送单" }, title: { en: "The waiter takes the slip to the kitchen", zh: "服务员把单子送进后厨" }, text: { en: "The guest stays seated. Only the slip goes in. That slip is a **request**.", zh: "客人坐着不动，进后厨的只有那张单子。这张单子就是**请求**。" }, room: "kitchen", waiter: "door", cook: "stove", carry: { by: "waiter", model: "prop-order" }, page: "waiting", log: { en: "POST /orders", zh: "POST /orders" }, left: 3 },
            { chip: { en: "Check", zh: "核对" }, title: { en: "The kitchen checks it first", zh: "后厨先核对单子" }, text: { en: "Is it on the menu? Did it come from one of our tables? A kitchen does not cook whatever a slip says, and a backend checks every request.", zh: "菜单上有吗？是本店的客人点的吗？后厨不会单子写什么就做什么，后端也要检查每一个请求。" }, room: "kitchen", waiter: "door", cook: "kitchen", say: { by: "cook", text: { en: "It is on the menu. Fine.", zh: "菜单上有，可以做" } }, page: "waiting", log: { en: "check: dish exists, guest signed in", zh: "检查：有这道菜，客人已登录" }, left: 3 },
            { chip: { en: "Look up", zh: "查库存" }, title: { en: "The cook goes to the storeroom", zh: "厨师去库房看料" }, text: { en: "Three portions are left. In an app, the backend asks the database. The page never does this itself.", zh: "还剩三份。对应到应用，是后端去查数据库，页面自己不会去查。" }, room: "store", waiter: "door", cook: "store", say: { by: "cook", text: { en: "Three left", zh: "还有三份" } }, page: "waiting", log: { en: "read stock: 3", zh: "读库存：3" }, left: 3 },
            { chip: { en: "Take", zh: "取料记账" }, title: { en: "Take one, write it down", zh: "取走一份，记上一笔" }, text: { en: "Now two are left. The new number stays in the database, even after the guest goes home.", zh: "现在剩两份。新的数字留在数据库里，客人走了也不会丢。" }, room: "store", waiter: "door", cook: "store", carry: { by: "cook", model: "prop-food" }, page: "waiting", log: { en: "write stock: 2", zh: "写库存：2" }, left: 2 },
            { chip: { en: "Cook", zh: "做菜" }, title: { en: "The kitchen does the work", zh: "后厨把菜做好" }, text: { en: "The guest sees none of this and only knows that it takes a moment. That is why a page shows “Please wait”.", zh: "客人看不到这些，只知道要等一会儿。所以页面上会显示“请稍候”。" }, room: "kitchen", waiter: "door", cook: "stove", carry: { by: "cook", model: "prop-dish" }, page: "waiting", log: { en: "order saved", zh: "订单已保存" }, left: 2 },
            { chip: { en: "Serve", zh: "上菜" }, title: { en: "The dish comes out", zh: "菜端出来了" }, text: { en: "What comes back is called a **response**. Its first line is a number: `201` means the order was created.", zh: "端回来的东西叫**响应**。开头是一个数字，`201` 表示订单建好了。" }, room: "hall", waiter: "hall", cook: "stove", carry: { by: "waiter", model: "prop-dish" }, page: "waiting", log: { en: "201 Created", zh: "201 Created" }, left: 2 },
            { chip: { en: "Done", zh: "吃上了" }, title: { en: "The page changes", zh: "页面变了" }, text: { en: "The guest never entered the kitchen or the storeroom. On the screen, only the button changed.", zh: "从头到尾，客人没进过后厨，也没进过库房。在屏幕上，变的只有那个按钮。" }, room: "hall", waiter: "door", cook: "stove", say: { by: "guest", text: { en: "Thank you!", zh: "谢谢！" } }, served: true, page: "done", left: 2 },
          ] } },
        {
          type: "terms",
          items: [
            { term: { en: "Frontend: the dining room", zh: "前端：大堂" }, icon: "desktop", text: { en: "Everything you see and touch: pages, buttons, colours, forms. It runs on your own device, in the browser or in an app on your phone.", zh: "你看得到、点得到的一切：页面、按钮、颜色、表单。它在你自己的设备上运行，可能是浏览器，也可能是手机里的 App。" } },
            { term: { en: "Backend: the kitchen", zh: "后端：后厨" }, icon: "server", text: { en: "The program that receives requests, checks the rules and does the work. Users never see it directly.", zh: "负责接收请求、检查规则、把事情办成的程序。用户看不到它。" } },
            { term: { en: "Database: the storeroom", zh: "数据库：库房" }, icon: "database", text: { en: "Where information is kept for later: accounts, orders, bookings. It often looks like a set of tables with rows and columns, a bit like a spreadsheet.", zh: "长期存放信息的地方：账号、订单、预约记录。常见的样子是一张张有行有列的表，有点像 Excel。" } },
            { term: { en: "Server and cloud: the building", zh: "服务器与云：店面" }, icon: "cloud", text: { en: "A server is a computer that stays on and answers requests. The backend runs on one. The cloud means renting such computers over the internet instead of buying your own.", zh: "服务器是一台一直开着、随时回应请求的电脑，后端就跑在上面。云，就是通过网络租用这样的电脑，不用自己买。" } },
          ],
        },
        { type: "p", text: { en: "Why does this matter if an AI agent writes the code? An agent is an AI that can read and change the files of your project by itself. You still have to say what you want changed. If you can name the room, it looks in the right place sooner, and you can follow what it tells you.", zh: "代码都交给 AI agent 写了，为什么还要懂这些？agent 是能自己读文件、改文件的 AI，但想改什么，还得你来说。你说得出问题在哪一块，它就能更快找对地方，它汇报的内容你也听得懂。" } },
      ],
    },
    {
      id: "press-a-button",
      kind: "mechanism",
      title: { en: "What happens when you press a button", zh: "按下按钮之后" },
      blocks: [
        { type: "p", text: { en: "Ana wants a seat in Saturday's pottery class. She presses “Book”. The answer appears in about a second, but the request has been to the storeroom and back.", zh: "Ana 想报名周六的陶艺课，点了一下“预约”。大约一秒后结果就出来了，可这一秒里，请求已经去库房跑了一个来回。" } },
        {
          type: "scene",
          scene: {
            title: { en: "Booking one seat", zh: "预约一个名额" },
            cols: 4,
            rows: 1,
            nodes: [
              { id: "ana", label: { en: "Ana", zh: "Ana" }, icon: "user", tone: "human", col: 1, row: 1 },
              { id: "front", label: { en: "Frontend", zh: "前端" }, icon: "desktop", tone: "tool", col: 2, row: 1 },
              { id: "back", label: { en: "Backend", zh: "后端" }, icon: "server", tone: "harness", col: 3, row: 1 },
              { id: "db", label: { en: "Database", zh: "数据库" }, icon: "database", tone: "data", col: 4, row: 1 },
            ],
            edges: [["ana", "front"], ["front", "back"], ["back", "db"]],
            steps: [
              { title: { en: "Ana presses Book", zh: "点下“预约”" }, text: { en: "The button belongs to the frontend. It notices the click and shows “Please wait”.", zh: "按钮属于前端。前端发现有人点了它，先显示“请稍候”。" }, on: ["ana", "front"], flow: [{ from: "ana", to: "front", label: { en: "click", zh: "点击" } }] },
              {
                title: { en: "A request goes out", zh: "发出请求" },
                text: { en: "The frontend writes a short message and sends it over the internet to the backend. This message is called a **request**.", zh: "前端写好一小段信息，通过网络发给后端。这段信息叫**请求**。" },
                on: ["front", "back"],
                flow: [{ from: "front", to: "back", label: { en: "request", zh: "请求" } }],
                panel: { title: { en: "The request (simplified)", zh: "请求的内容（简化）" }, code: 'POST /bookings\n\n{\n  "class": "pottery-saturday",\n  "name": "Ana",\n  "seats": 1\n}' },
              },
              {
                title: { en: "Is there a seat?", zh: "查一查余位" },
                text: { en: "The backend does not simply trust the screen. It asks the database how many seats are left.", zh: "后端不会直接相信屏幕上显示的余位，它要去问数据库还剩几个。" },
                on: ["back", "db"],
                flow: [{ from: "back", to: "db", label: { en: "seats left?", zh: "还剩几个？" } }],
                panel: { title: { en: "The classes table", zh: "数据库里的课程表" }, code: "class              seats_left\n-----------------  ----------\npottery-saturday   2\nweaving-sunday     0" },
              },
              {
                title: { en: "The booking is saved", zh: "写入预约" },
                text: { en: "Two seats are left, so the backend adds a row to the bookings. From now on Ana's seat is remembered, even if she closes the page.", zh: "还剩两个，可以约。后端在预约表里加上一行。从这时起，就算 Ana 关掉页面，她的名额也还在。" },
                on: ["back", "db"],
                flow: [{ from: "back", to: "db", label: { en: "add a row", zh: "加一行" } }],
                panel: { title: { en: "The bookings table", zh: "数据库里的预约表" }, code: "id   class              name  seats\n---  -----------------  ----  -----\n317  weaving-sunday     Ben   2\n318  pottery-saturday   Ana   1" },
              },
              {
                title: { en: "A response comes back", zh: "返回响应" },
                text: { en: "The backend answers the request. The answer is called a **response**. It starts with a number: `201` means that something new was created.", zh: "后端回复这次请求，回复叫**响应**。开头有一个数字，`201` 的意思是新东西已经建好。" },
                on: ["back", "front"],
                flow: [{ from: "back", to: "front", label: { en: "response", zh: "响应" } }],
                panel: { title: { en: "The response (simplified)", zh: "响应的内容（简化）" }, code: '201 Created\n\n{\n  "booking": 318,\n  "status": "confirmed"\n}' },
              },
              { title: { en: "Ana sees the result", zh: "看到结果" }, text: { en: "The frontend turns the response into a sentence a person can read: “You're in! Booking 318.”", zh: "前端把响应变成人能看懂的一句话：“预约成功，编号 318。”" }, on: ["front", "ana"], flow: [{ from: "front", to: "ana", label: { en: "You're in!", zh: "预约成功" } }] },
            ],
          },
        },
        { type: "p", text: { en: "The screen never touches the database itself. Everything goes through the backend, just as guests do not walk into the storeroom. That gives the app one place to check the rules.", zh: "整个过程里，屏幕没有直接碰过数据库，一切都经过后端，就像客人不会自己走进库房。这样，规则就有一个统一的地方来检查。" } },
      ],
    },
    {
      id: "which-room",
      kind: "example",
      title: { en: "Which part does it belong to?", zh: "这件事归哪一块管？" },
      blocks: [
        { type: "p", text: { en: "Stay with the pottery booking site. Ask yourself three questions. Is it about how something looks or reacts on the screen? Is it a rule or a job to do? Is it a fact that must still be there tomorrow?", zh: "还是这个陶艺课预约网站。判断时问自己三个问题：它是屏幕上的样子和反应吗？是一条规则，或者一件要办的事吗？还是一条明天也得查得到的信息？" } },
        {
          type: "sorter",
          data: {
            prompt: { en: "Put each item in its room.", zh: "给每一项找到位置。" },
            bins: [
              { id: "front", label: { en: "Frontend", zh: "前端" }, tone: "tool" },
              { id: "back", label: { en: "Backend", zh: "后端" }, tone: "harness" },
              { id: "db", label: { en: "Database", zh: "数据库" }, tone: "data" },
            ],
            items: [
              { label: { en: "The “Book” button is green", zh: "“预约”按钮是绿色的" }, bin: "front", icon: "eye", why: { en: "Colour is part of what you see.", zh: "颜色是看得见的东西。" } },
              { label: { en: "Refuse a booking when the class is full", zh: "课满了就拒绝预约" }, bin: "back", icon: "hand", why: { en: "This is a rule. It must hold for everyone, so it is checked in the kitchen, whatever the screen shows.", zh: "这是一条规则，对谁都要有效，所以在后厨检查，不管屏幕上显示什么。" } },
              { label: { en: "The list of everyone booked for Saturday", zh: "周六已预约的名单" }, bin: "db", icon: "checklist", why: { en: "It has to survive a restart and be there tomorrow, so it is stored.", zh: "重启之后、到了明天都还要查得到，所以得存起来。" } },
              { label: { en: "The menu folds up on a small phone", zh: "手机屏幕小，菜单自动收起" }, bin: "front", icon: "sliders", why: { en: "Layout happens on the user's own screen.", zh: "排版发生在用户自己的屏幕上。" } },
              { label: { en: "Send a confirmation email after booking", zh: "预约成功后发确认邮件" }, bin: "back", icon: "message", why: { en: "It is a job done behind the scenes. It still happens if the user closes the page.", zh: "这是在背后办的事，用户关掉页面也照样会发。" } },
              { label: { en: "Ana's phone number", zh: "Ana 的手机号" }, bin: "db", icon: "user", why: { en: "The frontend shows the form and the backend checks the number, but it is kept in the database.", zh: "表单由前端显示，号码由后端检查，最后保存在数据库里。" } },
            ],
          },
        },
        { type: "note", tone: "example", title: { en: "One feature, several rooms", zh: "一个功能，常常牵动几块" }, text: { en: "“Let people add a note to their booking” sounds small. It needs a text box (frontend), code that accepts the note (backend) and a place to keep it (database). This is why an agent may change several files for one sentence of yours.", zh: "“预约时可以写备注”，听着是件小事，却需要一个输入框（前端）、接收备注的代码（后端），还有存备注的地方（数据库）。所以你只说了一句话，agent 却可能改好几个文件。" } },
      ],
    },
    {
      id: "where-the-bug-lives",
      kind: "example",
      title: { en: "Where is the bug?", zh: "毛病出在哪一块？" },
      blocks: [
        { type: "p", text: { en: "A **bug** is a mistake that makes software behave wrongly. You usually notice it on the screen, but it may come from any room. A cold dish is noticed in the dining room and often starts in the kitchen. What you see is a clue, not proof.", zh: "**bug** 就是让软件出错的毛病。你总是在屏幕上发现它，可根源在哪一块都有可能。就像菜端上来是凉的，你在大堂发现，问题多半在后厨。表面现象只是线索，还不能下结论。" } },
        {
          type: "table",
          head: [{ en: "What you notice", zh: "你看到的现象" }, { en: "Look here first", zh: "先查哪里" }, { en: "Why", zh: "为什么" }],
          rows: [
            [{ en: "The button sits on top of the text", zh: "按钮盖住了文字" }, { en: "Frontend", zh: "前端" }, { en: "Only the layout is wrong", zh: "只是排版不对" }],
            [{ en: "Nothing at all happens when you press Book", zh: "点了“预约”，一点反应都没有" }, { en: "Frontend", zh: "前端" }, { en: "Perhaps the request was never sent", zh: "请求可能根本没发出去" }],
            [{ en: "“Something went wrong” after a wait", zh: "等了一会儿，提示“出错了”" }, { en: "Backend", zh: "后端" }, { en: "The request arrived, but the work failed", zh: "请求到了，事情没办成" }],
            [{ en: "Two people got the same last seat", zh: "最后一个名额被两个人约到" }, { en: "Backend", zh: "后端" }, { en: "The rule was not checked properly", zh: "规则没把好关" }],
            [{ en: "One class shows the wrong price, the others are fine", zh: "只有一门课价格不对，其他都正常" }, { en: "Database", zh: "数据库" }, { en: "Probably one wrong entry, not wrong code", zh: "代码多半没问题，是那一条信息填错了" }],
          ],
        },
        { type: "p", text: { en: "You can look for more clues. Browsers have a set of developer tools. On most of them you can right-click a page and choose “Inspect”, then open **Network**. It lists each request and the number that came back.", zh: "想多找点线索，可以用浏览器自带的开发者工具。多数浏览器里，在页面上点右键，选“检查”，再打开**网络**（Network）一栏，就能看到每个请求和返回的数字。" } },
        {
          type: "list",
          items: [
            { en: "`200` to `299`: it worked.", zh: "`200` 到 `299`：成功。" },
            { en: "`400` to `499`: there is a problem with the request itself. `404` means the thing asked for was not found.", zh: "`400` 到 `499`：请求本身有问题。比如 `404`，就是要的东西没找到。" },
            { en: "`500` to `599`: the server failed to do its job.", zh: "`500` 到 `599`：服务器那边出了错。" },
          ],
        },
      ],
    },
    {
      id: "tell-the-agent",
      kind: "practice",
      title: { en: "Tell an agent which part to change", zh: "怎样告诉 agent 改哪一块" },
      blocks: [
        { type: "p", text: { en: "You do not need to name files or write code. Say where you were, what you saw, what you expected, and what should stay the same.", zh: "不用报文件名，也不用写代码。说清楚四件事：你在哪个页面，看到了什么，本来应该怎样，哪些不要动。" } },
        {
          type: "table",
          head: [{ en: "Vague", zh: "说得含糊" }, { en: "Clear", zh: "说得清楚" }],
          rows: [
            [{ en: "The booking page is broken.", zh: "预约页面坏了。" }, { en: "On the booking page I press “Book”, wait two seconds and see “Something went wrong”. The Network list shows 500. Find the cause before you change anything.", zh: "在预约页面点“预约”，等两秒后提示“出错了”，网络一栏显示 500。先查清原因，再动手改。" }],
            [{ en: "Make the button better.", zh: "把按钮弄好看点。" }, { en: "Only change the look of the “Book” button: larger, and easy to press with a thumb. Do not change what it does.", zh: "只改“预约”按钮的样子：大一点，方便拇指点。功能不要动。" }],
            [{ en: "Limit bookings to two seats.", zh: "每人最多约两个。" }, { en: "One person may book at most two seats per class. Check this in the backend, and show a friendly message on the page.", zh: "每人每门课最多约两个名额。在后端检查，同时在页面上给一句友好的提示。" }],
          ],
        },
        { type: "note", tone: "warn", title: { en: "Rules belong in the backend", zh: "规则要由后端把关" }, text: { en: "The frontend runs on the user's device, so a determined person can get around it. Hiding a button protects nothing. For limits, prices and private data, ask the agent: “Is this also checked in the backend?”", zh: "前端跑在用户自己的设备上，有心人总能绕过去，藏起一个按钮保护不了什么。凡是涉及限额、价格和隐私，都问 agent 一句：“后端也检查了吗？”" } },
        { type: "p", text: { en: "Be most careful with the database. A bad colour is easy to change back. Deleted bookings may be gone for good unless there is a copy. If an agent wants to delete or change stored data, ask what will be affected and whether there is a **backup**, meaning a saved copy.", zh: "最要小心的是数据库。颜色改坏了，再改回来就行；预约记录删掉了，没有备份就可能再也找不回来。agent 要删除或修改已存的数据时，先问清楚会影响哪些内容，有没有**备份**，也就是另外存好的一份。" } },
      ],
    },
    {
      id: "names-you-will-hear",
      kind: "tools",
      title: { en: "Names you will hear", zh: "你会听到的名字" },
      blocks: [
        { type: "p", text: { en: "When an agent describes its work, it uses product names. You do not have to learn them. It is enough to know which room each one belongs to.", zh: "agent 汇报工作时会提到各种名字。不用专门去学，知道它们各属于哪一块就够了。" } },
        {
          type: "table",
          head: [{ en: "Part", zh: "哪一块" }, { en: "Common names", zh: "常见名字" }, { en: "In short", zh: "简单说" }],
          rows: [
            [{ en: "Frontend", zh: "前端" }, { en: "HTML, CSS, JavaScript, React", zh: "HTML、CSS、JavaScript、React" }, { en: "Content, looks, behaviour, and a kit for building screens", zh: "内容、样式、交互，以及一套搭界面的工具" }],
            [{ en: "Backend", zh: "后端" }, { en: "Node.js, Python, Java", zh: "Node.js、Python、Java" }, { en: "Common choices for writing and running the kitchen's program", zh: "编写和运行后端程序的常见选择" }],
            [{ en: "Database", zh: "数据库" }, { en: "PostgreSQL, MySQL, SQLite", zh: "PostgreSQL、MySQL、SQLite" }, { en: "Keep data in tables; people ask them questions in a language called SQL", zh: "把数据存成表，用一种叫 SQL 的语言来查" }],
            [{ en: "Cloud", zh: "云" }, { en: "AWS, Google Cloud, Alibaba Cloud", zh: "AWS、Google Cloud、阿里云" }, { en: "Companies that rent out computers and storage", zh: "出租电脑和存储空间的公司" }],
          ],
        },
        { type: "p", text: { en: "Real projects vary. A simple calculator page may have only a frontend. JavaScript is used on both sides. In a project you do not know, ask the agent: “Which folders are frontend, backend and database here? Explain it to me without code.”", zh: "实际项目各不相同：一个简单的计算器页面，可能只有前端；JavaScript 两边都能用。碰到陌生的项目，可以先问 agent：“这个项目里，前端、后端、数据库分别在哪些文件夹？讲给我听，不要贴代码。”" } },
      ],
    },
  ],
  tools: [
    { name: "React", brand: "react", url: "https://react.dev/learn", text: { en: "A popular kit for building frontends from reusable pieces, such as one button used on every page.", zh: "很常用的前端工具，把界面拆成可以重复使用的小块，比如每个页面都用同一个按钮。" } },
    { name: "Node.js", brand: "nodejs", url: "https://nodejs.org/en/about", text: { en: "Runs JavaScript outside the browser. Many backends are built on it.", zh: "让 JavaScript 能在浏览器之外运行，很多后端就建在它上面。" } },
    { name: "PostgreSQL", brand: "postgres", url: "https://www.postgresql.org/docs/current/tutorial-concepts.html", text: { en: "A free, widely used database that keeps data in tables of rows and columns.", zh: "免费、使用很广的数据库，用有行有列的表来存数据。" } },
  ],
  quiz: [
    { q: { en: "You close the booking page and open it a day later. Your booking is still there. Which part kept it?", zh: "关掉预约页面，第二天再打开，预约还在。是哪一块记住了它？" }, options: [{ en: "The frontend", zh: "前端" }, { en: "The database", zh: "数据库" }, { en: "The “Book” button", zh: "“预约”按钮" }], answer: 1, why: { en: "The page is only a view. The database keeps the information, and the page asks for it again each time it opens.", zh: "页面只负责展示。信息存在数据库里，每次打开页面都会重新取一遍。" } },
    { q: { en: "An agent says: “I hid the Book button when the class is full.” What should you ask next?", zh: "agent 说：“课满之后，我把预约按钮藏起来了。”接下来该问什么？" }, options: [{ en: "Can the button fade out slowly?", zh: "按钮能不能慢慢淡出？" }, { en: "Is the page still fast?", zh: "页面还快不快？" }, { en: "Does the backend also refuse the booking?", zh: "后端是不是也会拒绝？" }], answer: 2, why: { en: "A hidden button is only a change to the screen. The rule holds only if the backend checks it too.", zh: "藏按钮只改了屏幕上的样子。后端也检查，这条规则才真正有效。" } },
    { q: { en: "Pressing “Book” shows an error, and the Network list shows `500`. Where should the agent look first?", zh: "点“预约”后报错，网络一栏显示 `500`。agent 应该先查哪里？" }, options: [{ en: "The server side: the backend and what it depends on", zh: "服务器这边：后端，以及它依赖的东西" }, { en: "The colour and size of the button", zh: "按钮的颜色和大小" }, { en: "Ana's internet connection", zh: "Ana 的网络连接" }], answer: 0, why: { en: "A number from 500 to 599 is an answer from the server saying that it failed. So the request did get through. The database may be involved too, because the backend depends on it.", zh: "`500` 到 `599` 是服务器给出的答复，说明请求已经送到，是那边没办成。后端要靠数据库干活，所以数据库也可能有关系。" } },
  ],
  sources: [
    { label: "MDN: Introduction to the server side", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Introduction" },
    { label: "MDN: What is a web server?", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server" },
    { label: "MDN: HTTP response status codes", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status" },
    { label: "MDN: Client-side form validation", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation" },
    { label: "MDN: What are browser developer tools?", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools" },
    { label: "AWS: What is cloud computing?", url: "https://aws.amazon.com/what-is-cloud-computing/" },
  ],
};
