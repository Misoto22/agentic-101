import type { LessonBody } from "../types";

export const frontendBackend: LessonBody = {
  essence: {
    en: "The frontend is what you see, the backend does the work and checks the rules, and the database remembers.",
    zh: "前端是你看得到的部分，后端负责处理请求和检查规则，数据库负责保存信息。",
  },
  sections: [
    {
      id: "three-rooms",
      kind: "idea",
      title: { en: "An app is like a restaurant", zh: "把应用想成一家餐厅" },
      blocks: [
        { type: "p", text: { en: "In a restaurant you sit in the dining room. You read the menu, talk to a waiter and get your plate. The cooking happens in the kitchen, where guests do not go. The ingredients are kept in the storeroom, and only the staff fetch things from it.", zh: "去餐厅吃饭，你坐在餐厅的大堂里：看菜单、点菜、等上菜。菜在后厨制作，客人不进去。食材放在库房，只有店员会去取。" } },
        { type: "p", text: { en: "Most apps you use have the same three rooms: shopping, banking, booking a class.", zh: "你平时用的应用，无论是购物、银行还是约课，大多也分成这三个部分。" } },
        { type: "story", data: { item: { en: "Tomato omelette", zh: "番茄煎蛋" }, stock: [{ name: { en: "Tomato omelette", zh: "番茄煎蛋" }, left: 3 }, { name: { en: "Noodle soup", zh: "汤面" }, left: 8 }, { name: { en: "Apple pie", zh: "苹果派" }, left: 0 }],
          rooms: [{ id: "hall", label: { en: "Dining room", zh: "大堂" }, means: { en: "frontend", zh: "前端" } }, { id: "kitchen", label: { en: "Kitchen", zh: "后厨" }, means: { en: "backend", zh: "后端" } }, { id: "store", label: { en: "Storeroom", zh: "库房" }, means: { en: "database", zh: "数据库" } }],
          steps: [
            { chip: { en: "Order", zh: "点菜" }, title: { en: "A guest orders", zh: "客人点菜" }, text: { en: "The menu is in the dining room, so choosing happens there. In an app, this is the page with its buttons.", zh: "菜单在大堂，客人就在大堂里点菜。对应到应用，就是页面和上面的按钮。" }, room: "hall", waiter: "hall", cook: "stove", say: { by: "guest", text: { en: "One tomato omelette, please", zh: "来份番茄煎蛋" } }, page: "ready", left: 3 },
            { chip: { en: "Send", zh: "送单" }, title: { en: "The waiter takes the slip to the kitchen", zh: "服务员把单子送进后厨" }, text: { en: "The guest stays seated. Only the slip goes in. That slip is a **request**.", zh: "客人坐着不动，进后厨的只有那张单子。这张单子就是**请求**。" }, room: "kitchen", waiter: "door", cook: "stove", carry: { by: "waiter", model: "prop-order" }, page: "waiting", log: { en: "POST /orders", zh: "POST /orders" }, left: 3 },
            { chip: { en: "Check", zh: "核对" }, title: { en: "The kitchen checks it first", zh: "后厨先核对单子" }, text: { en: "Is it on the menu? Did it come from one of our tables? A kitchen does not cook whatever a slip says, and a backend checks every request.", zh: "菜单上有吗？是本店的客人点的吗？后厨不会单子写什么就做什么，后端也要检查每一个请求。" }, room: "kitchen", waiter: "door", cook: "kitchen", say: { by: "cook", text: { en: "It is on the menu. Fine.", zh: "菜单上有，可以做" } }, page: "waiting", log: { en: "check: dish exists, guest signed in", zh: "检查：有这道菜，客人已登录" }, left: 3 },
            { chip: { en: "Look up", zh: "查库存" }, title: { en: "The cook goes to the storeroom", zh: "厨师去库房查看食材" }, text: { en: "Three portions are left. In an app, the backend asks the database. The page never does this itself.", zh: "还剩三份。对应到应用，是后端去查数据库，页面自己不会去查。" }, room: "store", waiter: "door", cook: "store", say: { by: "cook", text: { en: "Three left", zh: "还有三份" } }, page: "waiting", log: { en: "read stock: 3", zh: "读库存：3" }, left: 3 },
            { chip: { en: "Take", zh: "取料记账" }, title: { en: "Take one, write it down", zh: "取走一份，并记录下来" }, text: { en: "Now two are left. The new number stays in the database, even after the guest goes home.", zh: "现在剩两份。新的数字留在数据库里，客人离开后也不会丢失。" }, room: "store", waiter: "door", cook: "store", carry: { by: "cook", model: "prop-food" }, page: "waiting", log: { en: "write stock: 2", zh: "写库存：2" }, left: 2 },
            { chip: { en: "Cook", zh: "做菜" }, title: { en: "The kitchen does the work", zh: "后厨把菜做好" }, text: { en: "The guest sees none of this and only knows that it takes a moment. That is why a page shows “Please wait”.", zh: "客人看不到这些，只知道要等一会儿。所以页面上会显示“请稍候”。" }, room: "kitchen", waiter: "door", cook: "stove", carry: { by: "cook", model: "prop-dish" }, page: "waiting", log: { en: "order saved", zh: "订单已保存" }, left: 2 },
            { chip: { en: "Serve", zh: "上菜" }, title: { en: "The dish comes out", zh: "服务员把菜端上桌" }, text: { en: "What comes back is called a **response**. Its first line is a number: `201` means the order was created.", zh: "返回的内容叫**响应**。开头是一个数字，`201` 表示订单已创建。" }, room: "hall", waiter: "hall", cook: "stove", carry: { by: "waiter", model: "prop-dish" }, page: "waiting", log: { en: "201 Created", zh: "201 Created" }, left: 2 },
            { chip: { en: "Done", zh: "完成" }, title: { en: "The page changes", zh: "页面更新" }, text: { en: "The guest never entered the kitchen or the storeroom. On the screen, only the button changed.", zh: "整个过程中，客人没有进过后厨，也没有进过库房。屏幕上变化的只有那个按钮。" }, room: "hall", waiter: "door", cook: "stove", say: { by: "guest", text: { en: "Thank you!", zh: "谢谢！" } }, served: true, page: "done", left: 2 },
          ] } },
        {
          type: "terms",
          items: [
            { term: { en: "Frontend: the dining room", zh: "前端：大堂" }, icon: "desktop", text: { en: "Everything you see and touch: pages, buttons, colours, forms. It runs on your own device, in the browser or in an app on your phone.", zh: "你看得到、点得到的一切：页面、按钮、颜色、表单。它在你自己的设备上运行，可能是浏览器，也可能是手机里的 App。" } },
            { term: { en: "Backend: the kitchen", zh: "后端：后厨" }, icon: "server", text: { en: "The program that receives requests, checks the rules and does the work. Users never see it directly.", zh: "负责接收请求、检查规则并完成处理的程序。用户不会直接看到它。" } },
            { term: { en: "Database: the storeroom", zh: "数据库：库房" }, icon: "database", text: { en: "Where information is kept for later: accounts, orders, bookings. It often looks like a set of tables with rows and columns, a bit like a spreadsheet.", zh: "长期存放信息的地方：账号、订单、预约记录。常见的样子是一张张有行有列的表，类似 Excel 表格。" } },
            { term: { en: "Server and cloud: the building", zh: "服务器与云：店面" }, icon: "cloud", text: { en: "A server is a computer that stays on and answers requests. The backend runs on one. The cloud means renting such computers over the internet instead of buying your own.", zh: "服务器是一台一直开着、随时回应请求的电脑，后端就运行在上面。云是指通过网络租用这样的电脑，不用自己购买。" } },
          ],
        },
        { type: "p", text: { en: "This matters even when an AI agent writes the code. An agent is an AI that can read and change the files of your project by itself. You still have to say what you want changed. If you can name the room, it looks in the right place sooner, and you can follow what it tells you.", zh: "即使由 AI agent 编写代码，了解这三个部分仍然有用。agent 是能自己读取和修改项目文件的 AI，但要改什么，仍然由你说明。你能指出问题在哪一部分，它就能更快找到正确的位置，你也更容易理解它汇报的内容。" } },
      ],
    },
    {
      id: "press-a-button",
      kind: "mechanism",
      title: { en: "What happens when you press a button", zh: "按下按钮之后发生了什么" },
      blocks: [
        { type: "p", text: { en: "Ana wants a seat in Saturday's pottery class. She presses “Book”. The answer appears in about a second, but the request has been to the storeroom and back.", zh: "Ana 想报名周六的陶艺课，点了一下“预约”。大约一秒后，页面显示出结果。在这一秒里，请求已经往返了一次库房。" } },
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
                card: { title: { en: "The request", zh: "请求的内容" }, by: "harness", rows: [{ name: { en: "What", zh: "要做什么" }, value: { en: "Make a booking", zh: "新建一个预约" } }, { name: { en: "Class", zh: "课程" }, value: { en: "Pottery, Saturday", zh: "周六陶艺课" } }, { name: { en: "Name", zh: "姓名" }, value: { en: "Ana", zh: "Ana" } }, { name: { en: "Seats", zh: "名额" }, value: { en: "1", zh: "1" } }] },
              },
              {
                title: { en: "Is there a seat?", zh: "查询余位" },
                text: { en: "The backend does not simply trust the screen. It asks the database how many seats are left.", zh: "后端不会直接相信屏幕上显示的余位，它会向数据库查询还剩几个。" },
                on: ["back", "db"],
                flow: [{ from: "back", to: "db", label: { en: "seats left?", zh: "还剩几个？" } }],
                card: { title: { en: "The classes table", zh: "数据库里的课程表" }, by: "data", table: { head: [{ en: "Class", zh: "课程" }, { en: "Seats left", zh: "余位" }], rows: [{ cells: [{ en: "Pottery, Saturday", zh: "周六陶艺课" }, { en: "2", zh: "2" }], mark: "good" }, { cells: [{ en: "Weaving, Sunday", zh: "周日编织课" }, { en: "0", zh: "0" }] }] } },
              },
              {
                title: { en: "The booking is saved", zh: "写入预约" },
                text: { en: "Two seats are left, so the backend adds a row to the bookings. From now on Ana's seat is remembered, even if she closes the page.", zh: "还剩两个名额，可以预约。后端在预约表里加上一行。从这时起，即使 Ana 关掉页面，她的名额也会保留。" },
                on: ["back", "db"],
                flow: [{ from: "back", to: "db", label: { en: "add a row", zh: "加一行" } }],
                card: { title: { en: "The bookings table", zh: "数据库里的预约表" }, by: "data", table: { head: [{ en: "No.", zh: "编号" }, { en: "Class", zh: "课程" }, { en: "Name", zh: "姓名" }, { en: "Seats", zh: "名额" }], rows: [{ cells: [{ en: "317", zh: "317" }, { en: "Weaving", zh: "编织课" }, { en: "Ben", zh: "Ben" }, { en: "2", zh: "2" }] }, { cells: [{ en: "318", zh: "318" }, { en: "Pottery", zh: "陶艺课" }, { en: "Ana", zh: "Ana" }, { en: "1", zh: "1" }], mark: "good" }] } },
              },
              {
                title: { en: "A response comes back", zh: "返回响应" },
                text: { en: "The backend answers the request. The answer is called a **response**. It starts with a number: `201` means that something new was created.", zh: "后端回复这次请求，回复叫**响应**。开头有一个数字，`201` 表示新的内容已经创建。" },
                on: ["back", "front"],
                flow: [{ from: "back", to: "front", label: { en: "response", zh: "响应" } }],
                card: { title: { en: "The response", zh: "响应的内容" }, by: "harness", rows: [{ name: { en: "Status", zh: "状态码" }, value: { en: "201 Created", zh: "201 Created" } }, { name: { en: "Booking", zh: "预约编号" }, value: { en: "318", zh: "318" } }], verdict: { good: true, text: { en: "Confirmed", zh: "预约已确认" } } },
              },
              { title: { en: "Ana sees the result", zh: "看到结果" }, text: { en: "The frontend turns the response into a sentence a person can read: “You're in! Booking 318.”", zh: "前端把响应变成人能看懂的一句话：“预约成功，编号 318。”" }, on: ["front", "ana"], flow: [{ from: "front", to: "ana", label: { en: "You're in!", zh: "预约成功" } }] },
            ],
          },
        },
        { type: "p", text: { en: "The screen never touches the database itself. Everything goes through the backend, just as guests do not walk into the storeroom. That gives the app one place to check the rules.", zh: "整个过程中，屏幕没有直接接触数据库，所有操作都经过后端，就像客人不会自己走进库房。这样，规则就有一个统一的地方来检查。" } },
      ],
    },
    {
      id: "which-room",
      kind: "example",
      title: { en: "Which part does it belong to?", zh: "它属于哪一部分？" },
      blocks: [
        { type: "p", text: { en: "Stay with the pottery booking site. Ask yourself three questions. Is it about how something looks or reacts on the screen? Is it a rule or a job to do? Is it a fact that must still be there tomorrow?", zh: "还是这个陶艺课预约网站。判断时问自己三个问题：它是屏幕上看到的样子或反应吗？它是一条规则，或者一项要完成的工作吗？它是明天仍然要能查到的信息吗？" } },
        {
          type: "sorter",
          data: {
            prompt: { en: "Put each item in its room.", zh: "把每一项放到对应的部分。" },
            bins: [
              { id: "front", label: { en: "Frontend", zh: "前端" }, tone: "tool" },
              { id: "back", label: { en: "Backend", zh: "后端" }, tone: "harness" },
              { id: "db", label: { en: "Database", zh: "数据库" }, tone: "data" },
            ],
            items: [
              { label: { en: "The “Book” button is green", zh: "“预约”按钮是绿色的" }, bin: "front", icon: "eye", why: { en: "Colour is part of what you see.", zh: "颜色属于你看得到的部分。" } },
              { label: { en: "Refuse a booking when the class is full", zh: "课满了就拒绝预约" }, bin: "back", icon: "hand", why: { en: "This is a rule. It must hold for everyone, so it is checked in the kitchen, whatever the screen shows.", zh: "这是一条规则，对所有人都要有效，所以在后厨检查，与屏幕上显示什么无关。" } },
              { label: { en: "The list of everyone booked for Saturday", zh: "周六已预约的名单" }, bin: "db", icon: "checklist", why: { en: "It has to survive a restart and be there tomorrow, so it is stored.", zh: "重启之后、到了明天都要能查到，所以需要保存。" } },
              { label: { en: "The menu folds up on a small phone", zh: "手机屏幕小，菜单自动收起" }, bin: "front", icon: "sliders", why: { en: "Layout happens on the user's own screen.", zh: "排版发生在用户自己的屏幕上。" } },
              { label: { en: "Send a confirmation email after booking", zh: "预约成功后发确认邮件" }, bin: "back", icon: "message", why: { en: "It is a job done behind the scenes. It still happens if the user closes the page.", zh: "这项工作在后台完成，用户关掉页面，邮件仍会发出。" } },
              { label: { en: "Ana's phone number", zh: "Ana 的手机号" }, bin: "db", icon: "user", why: { en: "The frontend shows the form and the backend checks the number, but it is kept in the database.", zh: "表单由前端显示，号码由后端检查，最后保存在数据库里。" } },
            ],
          },
        },
        { type: "note", tone: "example", title: { en: "One feature, several rooms", zh: "一个功能常常涉及几个部分" }, text: { en: "“Let people add a note to their booking” sounds small. It needs a text box (frontend), code that accepts the note (backend) and a place to keep it (database). This is why an agent may change several files for one sentence of yours.", zh: "“预约时可以写备注”，听起来是个小改动，却需要一个输入框（前端）、接收备注的代码（后端），还有存备注的地方（数据库）。所以你只提了一句要求，agent 也可能要改好几个文件。" } },
      ],
    },
    {
      id: "where-the-bug-lives",
      kind: "example",
      title: { en: "Where is the bug?", zh: "bug 出在哪一部分？" },
      blocks: [
        { type: "p", text: { en: "A **bug** is a mistake that makes software behave wrongly. You usually notice it on the screen, but it may come from any room. A cold dish is noticed in the dining room and often starts in the kitchen. What you see is a clue, not proof.", zh: "**bug** 是让软件运行出错的缺陷。你通常在屏幕上发现它，但根源可能在任何一个部分。菜端上来是凉的，你在大堂发现，问题却往往出在后厨。你看到的现象只是线索，还不能作为结论。" } },
        {
          type: "table",
          head: [{ en: "What you notice", zh: "你看到的现象" }, { en: "Look here first", zh: "先查哪里" }, { en: "Why", zh: "为什么" }],
          rows: [
            [{ en: "The button sits on top of the text", zh: "按钮盖住了文字" }, { en: "Frontend", zh: "前端" }, { en: "Only the layout is wrong", zh: "只是排版不对" }],
            [{ en: "Nothing at all happens when you press Book", zh: "点击“预约”后没有任何反应" }, { en: "Frontend", zh: "前端" }, { en: "Perhaps the request was never sent", zh: "请求可能根本没发出去" }],
            [{ en: "“Something went wrong” after a wait", zh: "等了一会儿，提示“出错了”" }, { en: "Backend", zh: "后端" }, { en: "The request arrived, but the work failed", zh: "请求已经送达，但处理失败" }],
            [{ en: "Two people got the same last seat", zh: "最后一个名额被两个人约到" }, { en: "Backend", zh: "后端" }, { en: "The rule was not checked properly", zh: "规则没有检查到位" }],
            [{ en: "One class shows the wrong price, the others are fine", zh: "只有一门课价格不对，其他都正常" }, { en: "Database", zh: "数据库" }, { en: "Probably one wrong entry, not wrong code", zh: "很可能是这一条数据填错了，代码没有问题" }],
          ],
        },
        { type: "p", text: { en: "You can look for more clues. Browsers have a set of developer tools. On most of them you can right-click a page and choose “Inspect”, then open **Network**. It lists each request and the number that came back.", zh: "要找更多线索，可以用浏览器自带的开发者工具。在多数浏览器里，用右键点击页面，选“检查”，再打开**网络**（Network）一栏，就能看到每个请求和返回的数字。" } },
        {
          type: "list",
          items: [
            { en: "`200` to `299`: it worked.", zh: "`200` 到 `299`：成功。" },
            { en: "`400` to `499`: there is a problem with the request itself. `404` means the thing asked for was not found.", zh: "`400` 到 `499`：请求本身有问题。比如 `404` 表示没有找到请求的内容。" },
            { en: "`500` to `599`: the server failed to do its job.", zh: "`500` 到 `599`：服务器未能完成处理。" },
          ],
        },
      ],
    },
    {
      id: "tell-the-agent",
      kind: "practice",
      title: { en: "Tell an agent which part to change", zh: "怎样告诉 agent 改哪一部分" },
      blocks: [
        { type: "p", text: { en: "You do not need to name files or write code. Say where you were, what you saw, what you expected, and what should stay the same.", zh: "你不需要说出文件名，也不需要写代码。只需说明四件事：你在哪个页面，看到了什么，预期的结果是什么，哪些地方不要改动。" } },
        {
          type: "table",
          head: [{ en: "Vague", zh: "含糊的说法" }, { en: "Clear", zh: "清楚的说法" }],
          rows: [
            [{ en: "The booking page is broken.", zh: "预约页面坏了。" }, { en: "On the booking page I press “Book”, wait two seconds and see “Something went wrong”. The Network list shows 500. Find the cause before you change anything.", zh: "在预约页面点“预约”，等两秒后提示“出错了”，网络一栏显示 500。先查清原因，再动手改。" }],
            [{ en: "Make the button better.", zh: "把按钮弄好看点。" }, { en: "Only change the look of the “Book” button: larger, and easy to press with a thumb. Do not change what it does.", zh: "只改“预约”按钮的样子：大一点，方便拇指点。功能不要动。" }],
            [{ en: "Limit bookings to two seats.", zh: "每人最多约两个。" }, { en: "One person may book at most two seats per class. Check this in the backend, and show a friendly message on the page.", zh: "每人每门课最多约两个名额。在后端检查，同时在页面上给一句友好的提示。" }],
          ],
        },
        { type: "note", tone: "warn", title: { en: "Rules belong in the backend", zh: "规则要在后端检查" }, text: { en: "The frontend runs on the user's device, so a determined person can get around it. Hiding a button protects nothing. For limits, prices and private data, ask the agent: “Is this also checked in the backend?”", zh: "前端运行在用户自己的设备上，有意绕过它的人总能找到办法，隐藏一个按钮起不到保护作用。凡是涉及限额、价格和隐私数据，都要问 agent：“后端也检查了吗？”" } },
        { type: "p", text: { en: "Be most careful with the database. A bad colour is easy to change back. Deleted bookings may be gone for good unless there is a copy. If an agent wants to delete or change stored data, ask what will be affected and whether there is a **backup**, meaning a saved copy.", zh: "数据库需要格外小心。颜色改错了，很容易改回来；预约记录删掉后，如果没有备份，就可能无法恢复。agent 要删除或修改已存的数据时，先问明会影响哪些内容，有没有**备份**，也就是另外保存的一份副本。" } },
      ],
    },
    {
      id: "names-you-will-hear",
      kind: "tools",
      title: { en: "Names you will hear", zh: "你会听到的名字" },
      blocks: [
        { type: "p", text: { en: "When an agent describes its work, it uses product names. You do not have to learn them. It is enough to know which room each one belongs to.", zh: "agent 汇报工作时会提到各种名字。你不需要专门学习，知道它们各属于哪一部分就够了。" } },
        {
          type: "table",
          head: [{ en: "Part", zh: "部分" }, { en: "Common names", zh: "常见名字" }, { en: "In short", zh: "简要说明" }],
          rows: [
            [{ en: "Frontend", zh: "前端" }, { en: "HTML, CSS, JavaScript, React", zh: "HTML、CSS、JavaScript、React" }, { en: "Content, looks, behaviour, and a kit for building screens", zh: "内容、样式、交互，以及一套构建界面的工具" }],
            [{ en: "Backend", zh: "后端" }, { en: "Node.js, Python, Java", zh: "Node.js、Python、Java" }, { en: "Common choices for writing and running the kitchen's program", zh: "编写和运行后端程序的常见选择" }],
            [{ en: "Database", zh: "数据库" }, { en: "PostgreSQL, MySQL, SQLite", zh: "PostgreSQL、MySQL、SQLite" }, { en: "Keep data in tables; people ask them questions in a language called SQL", zh: "把数据存成表，用一种叫 SQL 的语言来查" }],
            [{ en: "Cloud", zh: "云" }, { en: "AWS, Google Cloud, Alibaba Cloud", zh: "AWS、Google Cloud、阿里云" }, { en: "Companies that rent out computers and storage", zh: "出租电脑和存储空间的公司" }],
          ],
        },
        { type: "p", text: { en: "Real projects vary. A simple calculator page may have only a frontend. JavaScript is used on both sides. In a project you do not know, ask the agent: “Which folders are frontend, backend and database here? Explain it to me without code.”", zh: "实际项目各不相同：一个简单的计算器页面，可能只有前端；JavaScript 两边都能用。遇到不熟悉的项目，可以先问 agent：“这个项目里，前端、后端、数据库分别在哪些文件夹？讲给我听，不要贴代码。”" } },
      ],
    },
  ],
  tools: [
    { name: "React", brand: "react", url: "https://react.dev/learn", text: { en: "A popular kit for building frontends from reusable pieces, such as one button used on every page.", zh: "很常用的前端工具，把界面拆成可以重复使用的小块，比如每个页面都用同一个按钮。" } },
    { name: "Node.js", brand: "nodejs", url: "https://nodejs.org/en/about", text: { en: "Runs JavaScript outside the browser. Many backends are built on it.", zh: "让 JavaScript 能在浏览器之外运行，很多后端都以它为基础。" } },
    { name: "PostgreSQL", brand: "postgres", url: "https://www.postgresql.org/docs/current/tutorial-concepts.html", text: { en: "A free, widely used database that keeps data in tables of rows and columns.", zh: "免费、使用很广的数据库，用有行有列的表来存数据。" } },
  ],
  quiz: [
    { q: { en: "You close the booking page and open it a day later. Your booking is still there. Which part kept it?", zh: "你在网上预约了一节课，关掉页面，第二天再打开，预约还在。是哪一部分保存了它？" }, options: [{ en: "The frontend", zh: "前端" }, { en: "The database", zh: "数据库" }, { en: "The “Book” button", zh: "“预约”按钮" }], answer: 1, miss: { 0: { en: "The page you closed was the frontend. If it held the booking, closing it would lose the booking.", zh: "你关掉的页面就是前端。如果预约只存在前端，关掉页面后就没有了。" }, 2: { en: "The button only starts the request. It stores nothing.", zh: "按钮只负责发起请求，本身不保存任何内容。" } }, why: { en: "The page is only a view. The database keeps the information, and the page asks for it again each time it opens.", zh: "页面只负责展示。信息保存在数据库里，每次打开页面都会重新获取。" } },
    { q: { en: "A small feature such as “let people add a note to their booking” can require changes in the frontend, the backend and the database.", zh: "“预约时可以写备注”这样的小功能，可能需要同时改动前端、后端和数据库。" }, answer: true, why: { en: "The note needs a text box, code that accepts it and a place to keep it. One sentence from you can therefore change several files.", zh: "备注需要输入框、接收它的代码和保存它的地方。所以你的一句要求可能涉及好几个文件。" } },
    { q: { en: "An agent says: “I hid the Book button when the class is full.” What should you ask next?", zh: "你在做一个课程预约网站，agent 说：“课满之后，我把预约按钮隐藏了。”接下来应该问什么？" }, options: [{ en: "Is the button hidden on phones as well?", zh: "手机上的按钮也隐藏了吗？" }, { en: "Does the page still load quickly?", zh: "页面打开的速度还快吗？" }, { en: "Does the backend also refuse the booking?", zh: "后端也会拒绝预约吗？" }], answer: 2, miss: { 0: { en: "This only checks the button on one more screen. A request can also be sent without the button.", zh: "这只是多检查一种屏幕。不点按钮，也可以直接发送请求。" }, 1: { en: "Speed matters, but it does not tell you whether a full class can still be booked.", zh: "速度也重要，但它不能说明满员的课还能不能被预约。" } }, why: { en: "A hidden button is only a change to the screen. The rule holds only if the backend checks it too.", zh: "隐藏按钮只改变了屏幕上的样子。后端也检查，这条规则才有效。" } },
    { q: { en: "You are planning changes to the booking site. Which of these must be handled in the backend? Choose all that apply.", zh: "你在规划预约网站的改动。下面哪些必须由后端处理？" }, options: [{ en: "Allow at most two seats per person", zh: "限制每人最多预约两个名额" }, { en: "Show “Please wait” after a click", zh: "点击后显示“请稍候”" }, { en: "Check the price of a booking", zh: "核对预约的价格" }, { en: "Fold up the menu on a small phone", zh: "在小屏手机上收起菜单" }], answer: [0, 2], miss: { 1: { en: "This is a message on the screen. Nothing goes wrong if a visitor changes it.", zh: "这是屏幕上的提示，访客即使改掉它，也不会影响数据。" }, 3: { en: "The layout of a menu concerns only the screen.", zh: "菜单怎样排列，只和屏幕显示有关。" } }, why: { en: "Limits and prices are rules, and the frontend can be bypassed. “Please wait” appears while the backend works, but it is only something the screen shows.", zh: "限额和价格属于规则，而前端可以被绕过。“请稍候”虽然在后端处理时出现，但它只是屏幕上的显示，由前端负责。" } },
    { q: { en: "On a booking site, pressing “Book” shows an error, and the Network list shows `500`. Where should the agent look first?", zh: "在预约网站上点击“预约”后报错，浏览器的网络记录显示 `500`。agent 应该先查哪里？" }, options: [{ en: "The server side: the backend and what it depends on", zh: "服务器一侧：后端，以及它依赖的部分" }, { en: "The page: the button and the code behind it", zh: "页面一侧：按钮，以及按钮对应的代码" }, { en: "The network: the visitor's internet connection", zh: "网络一侧：用户的网络连接" }], answer: 0, miss: { 1: { en: "The click did send a request, and an answer came back. The button did its part.", zh: "点击之后请求已经发出，也收到了答复，说明按钮起了作用。" }, 2: { en: "If the connection were broken, there would be no answer at all, so no `500` either.", zh: "如果网络断了，就收不到任何答复，也就不会有 `500`。" } }, why: { en: "A number from 500 to 599 is an answer from the server saying that it failed, so the request did get through. The database may be involved too, because the backend depends on it.", zh: "`500` 到 `599` 是服务器给出的答复，说明请求已经送达，但处理失败。后端依赖数据库，所以数据库也可能有关系。" } },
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
