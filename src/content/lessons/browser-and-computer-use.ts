import type { LessonBody } from "../types";

export const browserAndComputerUse: LessonBody | null = {
  essence: {
    en: "When a program offers no API, an agent can use its screen: look, do one thing, then look again to see what happened.",
    zh: "软件没有提供 API 时，agent 可以直接操作界面：先看屏幕，做一步，再看结果。",
  },
  sections: [
    {
      id: "no-door-for-programs",
      kind: "idea",
      title: { en: "When there is no API", zh: "没有 API 怎么办" },
      blocks: [
        { type: "p", text: { en: "Your town’s sports hall takes bookings on its website. It has no API and no MCP server, only pages made for people. An agent that can call tools still has nothing to call.", zh: "你所在城市的体育馆可以在网站上订场地，但没有 API，也没有 MCP server，只有给人看的网页。agent 虽然会调用工具，这里却没有工具可用。" } },
        { type: "p", text: { en: "So we give it general tools: open a page, read it, click, type, take a screenshot. With these it can use the same buttons and forms that you use. This is called **browser use**. When the tools control the whole desktop, with any program on it, it is called **computer use**.", zh: "解决办法是给它一套通用工具：打开网页、读取内容、点击、输入、截图。有了这些，它就能使用你平时用的按钮和表单。这叫**操作浏览器**（browser use）。如果工具控制的是整个桌面，可以使用上面的任何软件，就叫**操作电脑**（computer use）。" } },
        { type: "p", text: { en: "Under the hood it is ordinary [tool calling](/learn/tool-calling). The model asks for a click. The harness moves the mouse, or tells the browser to press the button, and sends back what it sees.", zh: "它的原理仍是普通的[工具调用](/learn/tool-calling)。模型请求点击，由 harness 移动鼠标，或让浏览器按下按钮，再把看到的内容送回去。" } },
        {
          type: "table",
          head: [{ en: "Way in", zh: "方式" }, { en: "Use it when", zh: "适用情况" }, { en: "What to expect", zh: "特点" }],
          rows: [
            [{ en: "API or MCP tool", zh: "API 或 MCP 工具" }, { en: "The service offers one", zh: "服务提供了接口" }, { en: "Fast, exact and easy to limit", zh: "快速、准确，权限容易限制" }],
            [{ en: "Browser", zh: "浏览器" }, { en: "The service has only web pages", zh: "服务只有网页" }, { en: "Slower, and it can break when the page changes", zh: "较慢，网页改版后可能失效" }],
            [{ en: "Whole computer", zh: "整台电脑" }, { en: "The work is in a desktop program", zh: "任务要用桌面软件完成" }, { en: "Works almost anywhere, but is the slowest and can reach the most", zh: "几乎都能用，但速度最慢，能接触到的内容也最多" }],
          ],
        },
        { type: "p", text: { en: "Try them from top to bottom, and stop at the first one that can do the job.", zh: "从上往下选，用第一个能完成任务的方式。" } },
      ],
    },
    {
      id: "two-ways-to-see",
      kind: "mechanism",
      title: { en: "Two ways to see a page", zh: "看网页的两种方式" },
      blocks: [
        { type: "p", text: { en: "Before a model can click, it has to know what is there. The harness can show it a page as a **list of elements** or as a **screenshot**.", zh: "模型要先知道页面上有什么，才能点击。harness 可以给它一份**元素清单**，也可以给它一张**截图**。" } },
        { type: "p", text: { en: "The list comes from the accessibility tree, the same structure that screen readers use for blind people. It names each button, link and field, and the harness adds a short reference to each one. The model then answers with a reference: “click e9”.", zh: "元素清单来自无障碍树（accessibility tree），供视障人士使用的读屏软件也依靠它。清单列出每个按钮、链接和输入框的名称，harness 再给每一项加上简短的编号。模型用编号回答：“点击 e9”。" } },
        { type: "p", text: { en: "A screenshot is a picture. The model looks at it and answers with a position: “click 412 pixels from the left and 260 from the top”.", zh: "截图是一张图片，模型看图后用位置回答：“点击距左边 412 像素、距顶部 260 像素的地方”。" } },
        {
          type: "table",
          head: [{ en: "Compare", zh: "对比" }, { en: "List of elements", zh: "元素清单" }, { en: "Screenshot", zh: "截图" }],
          rows: [
            [{ en: "The model gets", zh: "模型收到" }, { en: "Text with names and references", zh: "带名称和编号的文字" }, { en: "A picture", zh: "一张图片" }],
            [{ en: "It points with", zh: "用什么指定目标" }, { en: "A reference, which is exact", zh: "编号，准确" }, { en: "A position, which can miss", zh: "位置，可能点偏" }],
            [{ en: "Good for", zh: "适合" }, { en: "Forms, menus, ordinary pages", zh: "表单、菜单和普通网页" }, { en: "Maps, drawings, charts, desktop programs", zh: "地图、绘图、图表和桌面软件" }],
            [{ en: "Weak point", zh: "弱点" }, { en: "A button without a name can be hard to find", zh: "没有名称的按钮不容易找到" }, { en: "Small text is hard to read", zh: "小字不容易看清" }],
          ],
        },
        { type: "p", text: { en: "Many tools offer both. A common way is to read the list first, and to take a screenshot when the look of the page matters.", zh: "许多工具两种都支持。常见的做法是先读元素清单，需要看外观时再截图。" } },
        { type: "note", tone: "warn", title: { en: "Both show one moment", zh: "两者都只反映某一刻" }, text: { en: "After a click the page may have changed, so an old reference or position can point to nothing, or to a different button. That is why the agent looks again after every step that changes the page.", zh: "点击之后页面可能已经变化，旧的编号或位置可能失效，甚至指向另一个按钮。所以每次操作改变页面后，agent 都要重新看一次。" } },
      ],
    },
    {
      id: "book-a-court",
      kind: "example",
      title: { en: "Booking a badminton court", zh: "预订羽毛球场地" },
      blocks: [
        {
          type: "scene",
          scene: {
            title: { en: "“Book a court for Thursday at seven”", zh: "“订周四晚上七点的场地”" },
            cols: 4,
            rows: 2,
            nodes: [
              { id: "you", label: { en: "You", zh: "你" }, icon: "user", tone: "human", col: 1, row: 1 },
              { id: "harness", label: { en: "Harness", zh: "Harness" }, icon: "harness", tone: "harness", col: 2, row: 1 },
              { id: "model", label: { en: "Model", zh: "模型" }, icon: "brain", tone: "model", col: 4, row: 1 },
              { id: "browser", label: { en: "Browser", zh: "浏览器" }, icon: "desktop", tone: "tool", col: 2, row: 2 },
              { id: "site", label: { en: "Booking site", zh: "订场网站" }, icon: "globe", tone: "tool", col: 4, row: 2 },
            ],
            edges: [["you", "harness"], ["harness", "model"], ["harness", "browser"], ["browser", "site"]],
            steps: [
              { title: { en: "You give the task", zh: "你交代任务" }, text: { en: "“Book a badminton court for Thursday at 7 pm. Ask me before you pay.”", zh: "“订周四晚上七点的羽毛球场地，付款前先问我。”" }, on: ["you", "harness", "model"], flow: [{ from: "you", to: "harness", label: { en: "the task", zh: "任务" } }, { from: "harness", to: "model", label: { en: "the task", zh: "任务" } }] },
              {
                title: { en: "Look", zh: "先看" },
                text: { en: "The model asks for the page. The browser loads it, and the harness returns a list of what is on it.", zh: "模型请求打开网页。浏览器加载之后，harness 把页面上的元素列成清单送回去。" },
                on: ["model", "harness", "browser", "site"],
                flow: [{ from: "model", to: "harness", label: { en: "open the page", zh: "打开网页" } }, { from: "harness", to: "browser", label: { en: "open the page", zh: "打开网页" } }, { from: "site", to: "browser", label: { en: "page", zh: "网页" } }, { from: "browser", to: "harness", label: { en: "elements", zh: "元素清单" } }, { from: "harness", to: "model", label: { en: "elements", zh: "元素清单" } }],
                card: { title: { en: "What the model sees", zh: "模型看到的内容" }, by: "tool", rows: [{ name: { en: "e3 button", zh: "e3 按钮" }, value: { en: "Wednesday", zh: "周三" } }, { name: { en: "e4 button", zh: "e4 按钮" }, value: { en: "Thursday", zh: "周四" } }, { name: { en: "e9 button", zh: "e9 按钮" }, value: { en: "19:00, free", zh: "19:00 可预订" } }] },
              },
              { title: { en: "Do one thing", zh: "做一步" }, text: { en: "The model asks to click e4, “Thursday”. The page now shows a new list of times.", zh: "模型请求点击 e4“周四”，页面换成了周四的时段。" }, on: ["model", "harness", "browser"], flow: [{ from: "model", to: "harness", label: { en: "click e4", zh: "点击 e4" } }, { from: "harness", to: "browser", label: { en: "click e4", zh: "点击 e4" } }] },
              {
                title: { en: "An old reference fails", zh: "旧编号失效" },
                text: { en: "The model asks for e9, which belonged to Wednesday’s list. The harness refuses, so nothing wrong is booked.", zh: "模型接着请求点击 e9，但它属于周三的清单。harness 拒绝了，因此没有订错日期。" },
                on: ["model", "harness"],
                flow: [{ from: "model", to: "harness", label: { en: "click e9", zh: "点击 e9" } }, { from: "harness", to: "model", label: { en: "e9 expired", zh: "e9 已失效" }, bad: true }],
              },
              {
                title: { en: "Look again", zh: "再看一次" },
                text: { en: "It reads the new page, finds 19:00 for Thursday under a new reference and clicks that.", zh: "它重新读取页面，找到周四 19:00 的新编号，再点击。" },
                on: ["model", "harness", "browser"],
                flow: [{ from: "browser", to: "harness", label: { en: "new elements", zh: "新清单" } }, { from: "harness", to: "model", label: { en: "new elements", zh: "新清单" } }, { from: "model", to: "harness", label: { en: "click e21", zh: "点击 e21" } }, { from: "harness", to: "browser", label: { en: "click e21", zh: "点击 e21" } }],
                card: { title: { en: "The page now", zh: "现在的页面" }, by: "tool", rows: [{ name: { en: "Day", zh: "日期" }, value: { en: "Thursday", zh: "周四" }, mark: "good" }, { name: { en: "e21 button", zh: "e21 按钮" }, value: { en: "19:00, free", zh: "19:00 可预订" }, mark: "good" }] },
              },
              {
                title: { en: "Stop before paying", zh: "付款前停下" },
                text: { en: "The next click costs money. The harness holds it and shows you what will be booked.", zh: "下一次点击要花钱。harness 先不执行，把预订内容拿给你确认。" },
                on: ["harness", "you"],
                flow: [{ from: "harness", to: "you", label: { en: "pay?", zh: "是否付款" } }, { from: "you", to: "harness", label: { en: "yes", zh: "同意" } }],
                card: { title: { en: "Press “Pay and book”?", zh: "点击“付款并预订”吗？" }, by: "harness", rows: [{ name: { en: "Court", zh: "场地" }, value: { en: "Court 2, Thursday 19:00 to 20:00", zh: "2 号场，周四 19:00 至 20:00" } }, { name: { en: "Price", zh: "价格" }, value: { en: "$12", zh: "12 元" } }], verdict: { good: true, text: { en: "You chose: pay", zh: "你选择了：付款" } } },
              },
              {
                title: { en: "Check the result", zh: "确认结果" },
                text: { en: "A click is no proof. The agent looks for the booking number, and that is what it reports to you.", zh: "点击了不等于订成功了。agent 找到订单号之后，才向你报告。" },
                on: ["browser", "harness", "model", "you"],
                flow: [{ from: "harness", to: "browser", label: { en: "pay", zh: "付款" } }, { from: "browser", to: "harness", label: { en: "B-207", zh: "B-207" } }, { from: "harness", to: "model", label: { en: "B-207", zh: "B-207" } }, { from: "model", to: "harness", label: { en: "booked", zh: "已订好" } }, { from: "harness", to: "you", label: { en: "booked: B-207", zh: "已订好" } }],
              },
            ],
          },
        },
        { type: "p", text: { en: "Look, act, look again: this is the [agent loop](/learn/agent-loop) with a screen as its tool result. Each look adds text or a picture to the context, so a task of forty clicks is slower and costs more than one API call that does the same.", zh: "先看，再做，然后再看：这就是 [agent 循环](/learn/agent-loop)，只是工具结果换成了屏幕内容。每看一次，上下文里就多一段文字或一张图片。所以同一个任务，点击四十次要比调用一次 API 更慢，也更贵。" } },
      ],
    },
    {
      id: "keep-it-safe",
      kind: "practice",
      title: { en: "Limit what it can do", zh: "限制它能做的事" },
      blocks: [
        { type: "p", text: { en: "A browser in which you are signed in can read your mail, shop with your card and post in your name. An agent that controls it can do the same. And every page it reads was written by someone else, so a page may contain a [prompt injection](/learn/permissions).", zh: "已经登录账号的浏览器，能读你的邮件，用你的银行卡购物，以你的名义发帖，控制它的 agent 也能做到。而且它读到的每个网页都是别人写的，里面可能藏有[提示词注入](/learn/permissions)。" } },
        { type: "list", items: [
          { en: "**Use a separate browser profile**, container or virtual machine, signed in only to what the task needs.", zh: "**使用单独的浏览器配置**、容器或虚拟机，只登录任务所需的账号。" },
          { en: "**List the sites it may open.** Block the rest in the network settings, where the text of a page has no effect.", zh: "**列出允许访问的网站**，其余的在网络设置里拦截，网页内容无法绕过。" },
          { en: "**Keep passwords away from the model.** Sign in yourself, or let the harness fill them in.", zh: "**不让模型接触密码**，由你自己登录，或由 harness 填写。" },
          { en: "**Ask before the steps that count:** paying, sending, deleting, accepting terms.", zh: "**重要的步骤先询问**：付款、发送、删除、同意条款。" },
          { en: "**Set a step limit**, so that an agent lost in a menu stops and says so.", zh: "**设置步数上限**，让迷失在菜单里的 agent 及时停下并说明情况。" },
        ] },
        {
          type: "sorter",
          data: {
            prompt: { en: "Choose the simplest way in for each task.", zh: "为每个任务选择最简单的方式。" },
            bins: [
              { id: "api", label: { en: "API or MCP", zh: "API 或 MCP" }, tone: "harness" },
              { id: "browser", label: { en: "Browser", zh: "浏览器" }, tone: "tool" },
              { id: "computer", label: { en: "Computer", zh: "整台电脑" }, tone: "human" },
            ],
            items: [
              { label: { en: "Look up an order in your shop system, which has an API", zh: "在有 API 的商店系统里查订单" }, bin: "api", icon: "package", why: { en: "One request returns exact data. Clicking through pages would be slower and less sure.", zh: "一次请求就能得到准确的数据，点网页更慢，也更容易出错。" } },
              { label: { en: "Fill in a supplier’s order form that exists only as a web page", zh: "填写供应商只在网页上提供的订货单" }, bin: "browser", icon: "globe", why: { en: "There is no API, and everything happens inside one website.", zh: "没有 API，所有操作都在一个网站内完成。" } },
              { label: { en: "Export a list from an old accounting program on your PC", zh: "从电脑上的老式记账软件导出清单" }, bin: "computer", icon: "desktop", why: { en: "The program is not a web page, so a browser cannot reach it.", zh: "它不是网页，浏览器无法操作。" } },
              { label: { en: "Add a meeting to a calendar that has an MCP server", zh: "在提供 MCP server 的日历里添加会议" }, bin: "api", icon: "plug", why: { en: "The tool does this one thing, and you can allow it without giving access to everything else.", zh: "工具只做这一件事，你可以单独允许它，不必开放其他权限。" } },
              { label: { en: "Check that a button on your new web page works", zh: "检查新网页上的按钮能否正常使用" }, bin: "browser", icon: "check", why: { en: "You want to know what a visitor sees, so the agent has to use the page as a visitor does.", zh: "要知道访客看到的效果，agent 就得像访客一样使用网页。" } },
            ],
          },
        },
      ],
    },
  ],
  tools: [
    { name: "Browser use tool", brand: "claude", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/browser-use-tool", text: { en: "Tools for reading and using web pages through the Claude API. Your own program runs the browser.", zh: "通过 Claude API 读取和操作网页的工具，浏览器由你的程序运行。" } },
    { name: "Computer use tool", brand: "claude", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool", text: { en: "Screenshots, mouse and keyboard for a whole desktop. The page explains how to run it in a container.", zh: "用截图、鼠标和键盘操作整个桌面，文档介绍了如何在容器里运行。" } },
    { name: "Playwright MCP", brand: "playwright", url: "https://playwright.dev/mcp/introduction", text: { en: "Gives any agent that supports MCP a browser. It works with lists of elements first and can use positions as well.", zh: "为支持 MCP 的 agent 提供浏览器，以元素清单为主，也可以按位置点击。" } },
    { name: "Claude in Chrome", brand: "claude-code", url: "https://code.claude.com/docs/en/chrome", text: { en: "Lets Claude Code work in your own Chrome, with the accounts you are signed in to. It hands sign-in pages and CAPTCHAs to you.", zh: "让 Claude Code 使用你自己的 Chrome 和已登录的账号，遇到登录页面和 CAPTCHA 时会交给你处理。" } },
  ],
  quiz: [
    { q: { en: "A service offers both an API and a website. Why should an agent usually take the API?", zh: "一项服务既有 API，也有网站。为什么 agent 通常应该用 API？" }, options: [{ en: "A model cannot read web pages", zh: "模型看不懂网页" }, { en: "It is faster, exact and easier to limit", zh: "更快、更准确，也更容易限制权限" }, { en: "An API never needs a permission check", zh: "使用 API 不需要权限检查" }], answer: 1, miss: { 0: { en: "It can, as text or as a screenshot. Think about what each click costs.", zh: "可以看懂，用文字或截图都行。想一想每次点击的代价。" }, 2: { en: "An API call can also send, pay or delete, so the same checks apply.", zh: "API 也能发送、付款或删除，同样需要检查。" } }, why: { en: "One request replaces many looks and clicks, and you can allow just that request.", zh: "一次请求就能代替多次查看和点击，而且可以只允许这一种请求。" } },
    { q: { en: "After a click has changed the page, the references from the last look can still be used.", zh: "点击使页面发生变化后，上一次得到的编号仍可继续使用。" }, answer: false, why: { en: "They describe the page as it was. The agent has to read the page again to get new ones.", zh: "它们对应的是变化之前的页面，agent 要重新读取才能得到新编号。" } },
    { q: { en: "An agent has to pan a map and click on a drawing in a web page. What helps it most?", zh: "Agent 需要在网页里拖动地图，并点击图上的一处图形。什么对它最有帮助？" }, options: [{ en: "A screenshot, with clicks by position", zh: "截图，并按位置点击" }, { en: "A longer list of elements", zh: "更长的元素清单" }, { en: "A higher step limit", zh: "更高的步数上限" }], answer: 0, miss: { 1: { en: "Shapes drawn on a map often have no name, so the list does not contain them.", zh: "地图上的图形往往没有名称，不会出现在清单里。" }, 2: { en: "More steps do not help an agent that cannot see its target.", zh: "看不到目标，步数再多也没有用。" } }, why: { en: "Some things exist only as a picture. There the model has to look and point.", zh: "有些内容只以图像的形式存在，模型只能看图，再指出位置。" } },
    { q: { en: "You let an agent order office supplies in a browser. Which steps limit the damage if a page tricks it?", zh: "你让 agent 用浏览器采购办公用品。如果某个网页欺骗了它，哪些做法能限制损失？" }, options: [{ en: "Allow only the supplier’s site", zh: "只允许访问供应商的网站" }, { en: "Use your everyday browser, so that it finds your accounts", zh: "使用你平时的浏览器，方便它找到各种账号" }, { en: "Take a screenshot twice as often", zh: "截图次数增加一倍" }, { en: "Ask you before each payment", zh: "每次付款前都询问你" }], answer: [0, 3], miss: { 1: { en: "Your mail and bank would then be within reach of a tricked agent.", zh: "这样一来，受骗的 agent 就能接触到你的邮箱和银行账户。" }, 2: { en: "It sees more, but it can still be fooled by what it sees.", zh: "看得更多，仍可能被看到的内容欺骗。" } }, why: { en: "One limits where it can go and the other what it can do alone. Both are enforced outside the model.", zh: "前者限制它能去哪里，后者限制它能独自做什么，两者都在模型之外执行。" } },
    { q: { en: "The agent clicked “Pay and book”. When may it report that the court is booked?", zh: "Agent 点击了“付款并预订”。它什么时候可以报告预订成功？" }, options: [{ en: "As soon as the click ran without an error", zh: "点击没有报错就可以" }, { en: "After waiting a few seconds", zh: "等待几秒之后" }, { en: "When it sees the booking number on the page", zh: "在页面上看到订单号之后" }], answer: 2, miss: { 0: { en: "The payment could still be refused, or the slot could be gone.", zh: "付款仍可能被拒绝，场地也可能已被别人订走。" }, 1: { en: "Time shows nothing. The agent has to look at something.", zh: "等待说明不了什么，agent 需要看到依据。" } }, why: { en: "The booking number comes from the site, so it shows the outcome and not just the attempt.", zh: "订单号由网站给出，说明的是实际结果，而不只是尝试过。" } },
  ],
  sources: [
    { label: "Claude docs: Browser use tool", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/browser-use-tool" },
    { label: "Claude docs: Computer use tool", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool" },
    { label: "Playwright MCP: Snapshots", url: "https://playwright.dev/mcp/snapshots" },
    { label: "Claude Code: Use Claude Code with Chrome", url: "https://code.claude.com/docs/en/chrome" },
  ],
};
