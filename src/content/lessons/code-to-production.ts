import type { LessonBody } from "../types";

export const codeToProduction: LessonBody = {
  essence: {
    en: "A change passes through a branch, tests and a review before users see it. Each stop is a chance to catch a mistake early.",
    zh: "一处改动要经过分支、测试和审查，才会到达用户。每一站都是及早发现错误的机会。",
  },
  sections: [
    {
      id: "a-folder-with-a-history",
      kind: "idea",
      title: { en: "A folder that remembers everything", zh: "一个保存完整历史的文件夹" },
      blocks: [
        { type: "p", text: { en: "You have probably seen a folder with `poster_final.pdf`, `poster_final2.pdf` and `poster_REALLY_final.pdf`. Nobody knows what changed, who changed it, or which one was printed. Software has thousands of files and many authors, so it needs something better.", zh: "你大概见过这样的文件夹：`海报_终稿.pdf`、`海报_终稿2.pdf`、`海报_真的终稿.pdf`。改了什么、谁改的、最后印的是哪一版，没有人说得清楚。软件有几千个文件，又由许多人共同修改，需要更好的办法。" } },
        { type: "p", text: { en: "That is a **repository**, or repo: the project's folder together with the full history of every file in it. The history is kept by a program called **Git**. When a coding agent works on your product, it works inside a repository.", zh: "这个办法就是**代码仓库**（repository，常简称 repo）：项目文件夹，加上里面每个文件的完整历史。历史由一个叫 **Git** 的程序来记录。编程 agent 改你的产品时，就是在仓库里工作。" } },
        {
          type: "terms",
          items: [
            { term: { en: "Commit", zh: "提交（commit）" }, icon: "flag", text: { en: "One saved point in the history of a repository: the state of the files, who saved it, when, and a short note. You can go back to any of them.", zh: "代码仓库历史里的一个存档点：当时文件的样子、谁存的、什么时候存的，再加一句说明。你可以回到任何一个存档点。" } },
            { term: { en: "Branch", zh: "分支（branch）" }, icon: "branch", text: { en: "A separate line of work. Changes made there do not touch the main version, which is often called `main`.", zh: "一条独立的工作线。在上面做的改动不影响主版本。主版本一般叫 `main`。" } },
            { term: { en: "Pull request (PR)", zh: "拉取请求（pull request，PR）" }, icon: "message", text: { en: "A proposal: “please take the changes from my branch into `main`”. People discuss it and see every changed line there.", zh: "一份提议：“请把我分支上的改动收进 `main`。”大家在这里讨论，也能看到改动的每一行。" } },
            { term: { en: "Merge", zh: "合并（merge）" }, icon: "merge", text: { en: "Accepting a pull request. Its changes become part of the main version.", zh: "接受一个拉取请求。其中的改动从此成为主版本的一部分。" } },
          ],
        },
        { type: "note", tone: "key", title: { en: "Git and GitHub are two things", zh: "Git 和 GitHub 的区别" }, text: { en: "Git is the program that records history, and it works on your own computer without internet. GitHub is a website that stores Git repositories online and adds teamwork on top, including pull requests. GitLab and others do a similar job.", zh: "Git 是记录历史的程序，在你自己的电脑上运行，不联网也能使用。GitHub 是一个网站，把 Git 仓库存到网上，再加上协作功能，拉取请求就是其中之一。GitLab 等网站做的也是类似的事。" } },
      ],
    },
    {
      id: "checks-that-run-themselves",
      kind: "mechanism",
      title: { en: "Tests: checks that run themselves", zh: "测试：自动运行的检查" },
      blocks: [
        { type: "p", text: { en: "A shop promises free shipping from $50. You could check that by hand after every change: fill the cart, look at the total. An **automated test** is a small piece of code that does this for you and says pass or fail.", zh: "一家网店承诺满 50 元包邮。每次改完代码，你都可以手动检查：往购物车里放东西，核对总价。**自动化测试**就是替你做这件事的一小段代码，最后告诉你通过还是失败。" } },
        {
          type: "scene",
          scene: {
            title: { en: "Two tests watch one rule", zh: "两个测试守住一条规则" },
            cols: 3,
            rows: 1,
            nodes: [
              { id: "tests", label: { en: "Tests", zh: "测试" }, icon: "check", tone: "tool", col: 1, row: 1 },
              { id: "shop", label: { en: "Shop code", zh: "网店代码" }, icon: "code", tone: "harness", col: 2, row: 1 },
              { id: "result", label: { en: "Result", zh: "结果" }, icon: "flag", tone: "data", col: 3, row: 1 },
            ],
            edges: [["tests", "shop"], ["shop", "result"]],
            steps: [
              { title: { en: "A cart of $49", zh: "49 元的购物车" }, text: { en: "The first test puts $49 in a cart. Below the limit, shipping must cost $6, and it does.", zh: "第一个测试往购物车里放 49 元的商品。没有满 50 元，运费应该是 6 元，结果也是 6 元。" }, on: ["tests", "shop", "result"], flow: [{ from: "tests", to: "shop", label: { en: "$49", zh: "49 元" } }, { from: "shop", to: "result", label: { en: "$6", zh: "6 元" } }], card: { title: { en: "Test 1", zh: "测试一" }, by: "tool", rows: [{ name: { en: "Cart", zh: "购物车" }, value: { en: "$49", zh: "49 元" } }, { name: { en: "Shipping should be", zh: "运费应为" }, value: { en: "$6", zh: "6 元" } }, { name: { en: "Shipping is", zh: "实际运费" }, value: { en: "$6", zh: "6 元" }, mark: "good" }], verdict: { good: true, text: { en: "Pass", zh: "通过" } } } },
              { title: { en: "A cart of exactly $50", zh: "正好 50 元的购物车" }, text: { en: "The second test checks the edge of the rule. An order of exactly $50 must ship free.", zh: "第二个测试检查规则的边界：正好 50 元的订单必须包邮。" }, on: ["tests", "shop", "result"], flow: [{ from: "tests", to: "shop", label: { en: "$50", zh: "50 元" } }, { from: "shop", to: "result", label: { en: "$0", zh: "0 元" } }], card: { title: { en: "Test 2", zh: "测试二" }, by: "tool", rows: [{ name: { en: "Cart", zh: "购物车" }, value: { en: "$50", zh: "50 元" } }, { name: { en: "Shipping should be", zh: "运费应为" }, value: { en: "$0", zh: "0 元" } }, { name: { en: "Shipping is", zh: "实际运费" }, value: { en: "$0", zh: "0 元" }, mark: "good" }], verdict: { good: true, text: { en: "Pass", zh: "通过" } } } },
              { title: { en: "A year later, somebody changes the code", zh: "一年后，有人改了代码" }, text: { en: "A small mistake turns “from $50” into “above $50”. Nobody notices it by reading.", zh: "一处小错误把“满 50 元”变成了“超过 50 元”。只看代码，没有人发现。" }, on: ["shop"], card: { title: { en: "The rule in the code", zh: "代码里的规则" }, by: "harness", rows: [{ name: { en: "Before", zh: "改前" }, value: { en: "free from $50", zh: "满 50 元包邮" } }, { name: { en: "After", zh: "改后" }, value: { en: "free above $50", zh: "超过 50 元包邮" }, mark: "bad" }] } },
              { title: { en: "The test catches it", zh: "测试发现了错误" }, text: { en: "The same two carts run again by themselves. The second one fails and names the broken rule.", zh: "同样的两个购物车自动再跑一遍。第二个没有通过，并指出是哪条规则出了错。" }, on: ["tests", "shop", "result"], flow: [{ from: "tests", to: "shop", label: { en: "$50", zh: "50 元" } }, { from: "shop", to: "result", label: { en: "$6", zh: "6 元" }, bad: true }], card: { title: { en: "Test 2", zh: "测试二" }, by: "tool", rows: [{ name: { en: "Cart", zh: "购物车" }, value: { en: "$50", zh: "50 元" } }, { name: { en: "Shipping should be", zh: "运费应为" }, value: { en: "$0", zh: "0 元" } }, { name: { en: "Shipping is", zh: "实际运费" }, value: { en: "$6", zh: "6 元" }, mark: "bad" }], verdict: { good: false, text: { en: "Fail: an order of 50 ships free", zh: "失败：50 元的订单应该包邮" } } } },
            ],
          },
        },
        { type: "fold", title: { en: "The same two tests as code", zh: "这两个测试的代码" }, blocks: [
          { type: "code", lang: "python", title: { en: "Two tests for the shipping rule", zh: "包邮规则的两个测试" }, code: `def test_order_of_50_ships_free():
    assert shipping_cost(order_total=50) == 0

def test_order_of_49_pays_shipping():
    assert shipping_cost(order_total=49) == 6` },
          { type: "p", text: { en: "Read `assert` as “this must be true”. Its first line says: for an order of 50, shipping must cost 0.", zh: "`assert` 可以读作“这句话必须成立”。第一处说的是：订单金额为 50 时，运费必须是 0。" } },
        ] },
        { type: "p", text: { en: "Tests only help if they run. **CI**, short for continuous integration, is the habit of joining small changes often and checking each one automatically. In practice, a server watches the repository. When someone adds commits, it runs the checks and shows a green tick or a red cross on the pull request.", zh: "测试只有运行了才有用。**CI** 全称 continuous integration，持续集成，指的是频繁地合入小改动，并且每次都自动检查。实际做法是由一台服务器监视仓库，有新的提交就运行检查，再在拉取请求上标出绿勾或红叉。" } },
        { type: "note", tone: "warn", title: { en: "Green does not mean correct", zh: "绿勾不代表没有问题" }, text: { en: "Tests check what somebody thought of. If no test covers an order of exactly $50, a mistake there stays green. An agent can also write a test that agrees with its own mistake.", zh: "测试只能检查有人想到过的情况。如果没有测试覆盖正好 50 元的订单，那里出了错，结果仍然是绿勾。Agent 写的测试，也可能与它自己的错误一致。" } },
      ],
    },
    {
      id: "three-places",
      kind: "mechanism",
      title: { en: "The same app in three places", zh: "同一个应用，运行在三个地方" },
      blocks: [
        { type: "p", text: { en: "A change in the repository is still only text. Two more steps turn it into something people can use. **Build** prepares the code to run: it combines files, checks them and makes them smaller. **Deploy** puts the result on a server and starts it there.", zh: "仓库里的改动还只是文字，还需要两步才能供人使用。**构建**（build）把代码整理成可以运行的样子：合并文件、检查、压缩。**部署**（deploy）把结果放到服务器上运行起来。" } },
        { type: "p", text: { en: "Teams run the app in more than one place, called **environments**, so that a mistake meets a colleague before it meets a customer.", zh: "团队会让应用在几个不同的地方运行，这些地方叫**环境**。这样，错误会先被同事发现，而不会先影响顾客。" } },
        {
          type: "table",
          head: [{ en: "Environment", zh: "环境" }, { en: "Where it runs", zh: "在哪里运行" }, { en: "Who sees it", zh: "谁看得到" }, { en: "If it breaks", zh: "出错的后果" }],
          rows: [
            [{ en: "Local", zh: "本地（local）" }, { en: "On one computer, yours or the agent's", zh: "某一台电脑上，你的或 agent 的" }, { en: "Whoever is working there", zh: "正在用这台电脑的人" }, { en: "Nothing. Try again", zh: "没有影响，重试即可" }],
            [{ en: "Staging, or preview", zh: "预发（staging），也叫预览" }, { en: "On a server, set up much like the real one", zh: "服务器上，配置尽量接近正式环境" }, { en: "The team", zh: "团队成员" }, { en: "You found it in time", zh: "没有影响用户，问题发现得及时" }],
            [{ en: "Production", zh: "生产（production），也叫线上" }, { en: "On the real servers, with real data", zh: "正式的服务器上，用的是真实数据" }, { en: "Everyone", zh: "所有用户" }, { en: "Customers notice", zh: "顾客会受影响" }],
          ],
        },
        { type: "p", text: { en: "Always know which one an agent is touching. “Delete the test orders” is a small job on staging and a disaster if the agent is connected to production. Before a risky step, ask it: “Which environment is this, and how do you know?”", zh: "要始终清楚 agent 操作的是哪个环境。“删除测试订单”在预发环境是小事，如果连接的是生产环境，就是严重事故。执行有风险的操作之前，先问它：“这是哪个环境？你是怎么确认的？”" } },
      ],
    },
    {
      id: "one-change-end-to-end",
      kind: "example",
      title: { en: "One change, from the agent to the user", zh: "一处改动，从 agent 到用户" },
      blocks: [
        { type: "p", text: { en: "You ask: “Show free shipping for orders of $50 or more.” Follow the change through one team's setup. Other teams arrange the stops a little differently.", zh: "你提出要求：“满 50 元显示包邮。”下面跟随这处改动，走完一个团队的流程。其他团队各站的安排会稍有不同。" } },
        {
          type: "scene",
          scene: {
            title: { en: "Free shipping from $50", zh: "满 50 元包邮" },
            cols: 5,
            rows: 2,
            nodes: [
              { id: "agent", label: { en: "Agent", zh: "Agent" }, icon: "robot", tone: "harness", col: 1, row: 1 },
              { id: "branch", label: { en: "Branch", zh: "分支" }, icon: "branch", tone: "data", col: 2, row: 1 },
              { id: "ci", label: { en: "CI checks", zh: "CI 检查" }, icon: "checklist", tone: "tool", col: 3, row: 1 },
              { id: "staging", label: { en: "Staging", zh: "预发环境" }, icon: "flask", tone: "tool", col: 4, row: 1 },
              { id: "you", label: { en: "You", zh: "你" }, icon: "user", tone: "human", col: 5, row: 1 },
              { id: "main", label: { en: "Main version", zh: "主版本 main" }, icon: "merge", tone: "data", col: 5, row: 2 },
              { id: "production", label: { en: "Production", zh: "生产环境" }, icon: "server", tone: "tool", col: 4, row: 2 },
              { id: "users", label: { en: "Users", zh: "用户" }, icon: "team", tone: "human", col: 3, row: 2 },
            ],
            edges: [["agent", "branch"], ["branch", "ci"], ["ci", "staging"], ["staging", "you"], ["you", "main"], ["main", "production"], ["production", "users"]],
            steps: [
              {
                title: { en: "Edit on a branch", zh: "在分支上改" },
                text: { en: "The agent changes one line, adds the two tests from above, and saves this as a commit on its own branch. Then it opens a pull request. Users notice nothing.", zh: "Agent 改了一行，加上前面那两个测试，作为一次提交存到自己的分支上，然后创建拉取请求。用户看不到任何变化。" },
                on: ["agent", "branch"],
                flow: [{ from: "agent", to: "branch", label: { en: "commit", zh: "提交" } }],
                panel: { title: { en: "What changed (- old, + new)", zh: "改动（- 旧，+ 新）" }, code: "- if total > 100:\n+ if total > 50:\n      shipping = 0" },
              },
              {
                title: { en: "CI finds a mistake", zh: "CI 发现错误" },
                text: { en: "The checks run by themselves. An order of exactly 50 still pays for shipping, so one test fails and the result goes back.", zh: "检查自动开始。正好 50 元的订单仍然收了运费，所以有一个测试失败，结果返回给 agent。" },
                on: ["branch", "ci", "agent"],
                flow: [{ from: "branch", to: "ci", label: { en: "check this", zh: "请检查" } }, { from: "ci", to: "branch", label: { en: "1 failed", zh: "1 项失败" }, bad: true }, { from: "branch", to: "agent", label: { en: "red cross", zh: "红叉" }, bad: true }],
                card: { title: { en: "CI result", zh: "CI 结果" }, by: "tool", table: { head: [{ en: "Order", zh: "订单" }, { en: "Shipping should be", zh: "运费应为" }, { en: "Shipping is", zh: "实际运费" }], rows: [{ cells: [{ en: "$49", zh: "49 元" }, { en: "$6", zh: "6 元" }, { en: "$6", zh: "6 元" }], mark: "good" }, { cells: [{ en: "$50", zh: "50 元" }, { en: "$0", zh: "0 元" }, { en: "$6", zh: "6 元" }], mark: "bad" }] }, verdict: { good: false, text: { en: "1 of 2 tests failed", zh: "2 个测试中有 1 个失败" } } },
              },
              {
                title: { en: "The agent repairs it", zh: "Agent 修正错误" },
                text: { en: "“50 or more” needs `>=`, not `>`. The agent adds a second commit, and every check passes.", zh: "“满 50”要写成 `>=`，只写 `>` 就漏掉了正好 50 的情况。Agent 又提交一次，检查全部通过。" },
                on: ["agent", "branch", "ci"],
                flow: [{ from: "agent", to: "branch", label: { en: "2nd commit", zh: "第二次提交" } }, { from: "branch", to: "ci", label: { en: "check again", zh: "再查一次" } }],
                panel: { title: { en: "What changed now", zh: "现在的改动" }, code: "- if total > 100:\n+ if total >= 50:\n      shipping = 0" },
              },
              {
                title: { en: "Try it on staging", zh: "在预发环境试用" },
                text: { en: "The branch is deployed to staging. You open a link and try three carts yourself: 49, 50 and 51.", zh: "分支被部署到预发环境。你打开链接，亲自试了三个购物车：49 元、50 元、51 元。" },
                on: ["ci", "staging", "you"],
                flow: [{ from: "ci", to: "staging", label: { en: "deploy", zh: "部署" } }, { from: "staging", to: "you", label: { en: "a link to try", zh: "试用链接" } }],
              },
              {
                title: { en: "You approve the merge", zh: "你批准合并" },
                text: { en: "You read the description, look at the list of changed files and press merge. The change joins `main`.", zh: "你读了说明，看过改动的文件清单，点击合并。改动进入 `main`。" },
                on: ["you", "main"],
                flow: [{ from: "you", to: "main", label: { en: "merge", zh: "合并" } }],
                card: { title: { en: "Pull request", zh: "拉取请求" }, by: "human", rows: [{ name: { en: "Title", zh: "标题" }, value: { en: "Free shipping from $50", zh: "满 50 元包邮" } }, { name: { en: "Files", zh: "文件" }, value: { en: "2 changed", zh: "改动 2 个" } }, { name: { en: "Commits", zh: "提交" }, value: { en: "2", zh: "2 次" } }, { name: { en: "Approved by", zh: "批准人" }, value: { en: "you", zh: "你" } }], verdict: { good: true, text: { en: "All checks passed", zh: "检查全部通过" } } },
              },
              {
                title: { en: "Build and go live", zh: "构建并上线" },
                text: { en: "The new `main` is built and deployed to production. In this team that happens automatically after a merge.", zh: "新的 `main` 完成构建，部署到生产环境。在这个团队里，合并之后会自动进行。" },
                on: ["main", "production", "users"],
                flow: [{ from: "main", to: "production", label: { en: "build, deploy", zh: "构建、部署" } }, { from: "production", to: "users", label: { en: "new version", zh: "新版本" } }],
              },
              {
                title: { en: "Roll back if needed", zh: "必要时回滚" },
                text: { en: "Suppose payments start failing. The team puts the previous version back first, then looks for the cause.", zh: "假如付款开始出错，团队会先换回上一个版本，再查找原因。" },
                on: ["production", "users"],
                flow: [{ from: "production", to: "users", label: { en: "previous version", zh: "上一个版本" } }],
              },
            ],
          },
        },
        { type: "p", text: { en: "**Rollback** means returning production to an earlier version that worked. It brings the old code back. It does not undo what happened to the data in the meantime: emails stay sent, and deleted records stay deleted.", zh: "**回滚**（rollback）是指让生产环境回到之前能用的版本。它换回的是旧代码，不会撤销这段时间里数据发生的变化：已经发出的邮件无法收回，已经删除的记录也不会恢复。" } },
      ],
    },
    {
      id: "before-you-merge",
      kind: "practice",
      title: { en: "Before you merge an agent's work", zh: "合并 agent 的改动之前" },
      blocks: [
        { type: "p", text: { en: "You do not need to read code to ask good questions. You know what the change was for, and that is what these checks use.", zh: "即使看不懂代码，你也能提出好问题。你知道这处改动的目的，下面的检查依据的就是这一点。" } },
        {
          type: "list",
          ordered: true,
          items: [
            { en: "**Read the description.** Does it say in plain words what changed and why? If not, ask the agent to rewrite it for someone who does not code.", zh: "**读说明。** 有没有用通俗的语言说明改了什么、为什么改？如果没有，就让 agent 为不懂代码的人重写一份。" },
            { en: "**Count the files.** A text change that touches one or two files sounds right. Thirty files need an explanation.", zh: "**数文件。** 改一句文案，动一两个文件很正常；改动三十个文件，就需要说明原因。" },
            { en: "**Look at the checks.** All green? Did the agent remove or change a test to get there? Ask directly.", zh: "**看检查结果。** 是不是全绿？为了变绿，agent 有没有删掉或改动测试？直接问它。" },
            { en: "**Try it on staging.** Use the normal case, then an odd one: an empty form, a very long name, a phone screen.", zh: "**在预发环境试一遍。** 先走正常流程，再试一些特殊情况：空表单、很长的名字、手机屏幕。" },
            { en: "**Ask how to undo it.** The answer should be short. If it changes stored data, a rollback will not be enough.", zh: "**问怎么撤回。** 答案应该很简短。如果它会改动已存的数据，只靠回滚就不够了。" },
            { en: "**Know when to stop.** Payments, sign-in, passwords, personal data and deleting things need someone who can read the code.", zh: "**知道什么时候该停。** 涉及付款、登录、密码、个人信息或删除数据，需要由看得懂代码的人审查。" },
          ],
        },
        {
          type: "sorter",
          data: {
            prompt: { en: "An agent opened these pull requests. What do you do?", zh: "Agent 开了下面这些拉取请求，你会怎么处理？" },
            bins: [
              { id: "merge", label: { en: "Try it, then merge", zh: "试用后合并" }, tone: "tool" },
              { id: "ask", label: { en: "Ask the agent first", zh: "先问 agent" }, tone: "harness" },
              { id: "person", label: { en: "Get a developer", zh: "找开发者看" }, tone: "human" },
            ],
            items: [
              { label: { en: "Fixes a spelling mistake on the About page. One file, checks green.", zh: "改正“关于我们”页面的一个错别字，1 个文件，检查全绿。" }, bin: "merge", icon: "text", why: { en: "Small, visible and easy to undo. Look at the page on staging and go.", zh: "改动小，看得见，也容易撤回。在预发环境查看页面后，就可以合并。" } },
              { label: { en: "Changes a button colour. 27 files changed.", zh: "换一个按钮的颜色，改了 27 个文件。" }, bin: "ask", icon: "folder", why: { en: "The size does not match the task. There may be a reason, but you should hear it.", zh: "改动的规模与任务不符。也许有合理的原因，但要先听它说明。" } },
              { label: { en: "“All tests pass now. I removed two that were failing.”", zh: "“测试全部通过了。我删掉了两个失败的测试。”" }, bin: "ask", icon: "checklist", why: { en: "Removing a failing test does not fix the problem it found. Ask what those tests protected.", zh: "删掉失败的测试，并没有解决它发现的问题。先问明那两个测试是用来防止什么的。" } },
              { label: { en: "Changes how passwords are checked at sign-in.", zh: "修改登录时检查密码的方式。" }, bin: "person", icon: "lock", why: { en: "It can look fine on screen and still be unsafe. Someone has to read the code.", zh: "表面上一切正常，也可能并不安全，必须有人读代码。" } },
              { label: { en: "Deletes customer records older than two years.", zh: "删除两年以前的客户记录。" }, bin: "person", icon: "trash", why: { en: "A rollback brings back the code, not the records. Check backups and rules first.", zh: "回滚只能换回代码，换不回记录。先确认备份和相关规定。" } },
            ],
          },
        },
      ],
    },
    {
      id: "rules-for-the-agent",
      kind: "tools",
      title: { en: "Set the route once", zh: "一次设定好流程" },
      blocks: [
        { type: "p", text: { en: "You can ask an agent to follow this route by writing it into the project's instructions. Many coding agents read such a file at the start of each session.", zh: "要让 agent 遵循这个流程，可以把它写进项目说明文件。很多编程 agent 每次开始工作时都会先读取这类文件。" } },
        { type: "code", lang: "markdown", title: { en: "Rules for the project file", zh: "写进项目说明的规则" }, code: `- Work on a new branch. Never commit to main.
- Add or update a test for every change in behaviour.
- Never delete or skip a test to make the checks pass.
- Open a pull request. Describe the change in plain words,
  how you tested it, and how to undo it.
- Do not merge and do not deploy. A person does that.` },
        { type: "p", text: { en: "Written rules guide the agent, but they do not stop it. For the important ones, use a real barrier. On GitHub, a **protected branch** can refuse changes to `main` until a person has approved them and the checks are green. Then a forgotten rule cannot reach your users.", zh: "写下来的规则能引导 agent，但不能阻止它。对于重要的规则，要设置实际的限制。在 GitHub 上可以设置**受保护分支**：没有人批准，或者检查没通过，改动就进不了 `main`。这样，即使 agent 忘了规则，也不会影响用户。" } },
      ],
    },
  ],
  tools: [
    { name: "GitHub", brand: "github", url: "https://docs.github.com/en/get-started/start-your-journey/what-is-github", text: { en: "Stores repositories online, with pull requests, reviews and discussions.", zh: "在线存放代码仓库，提供拉取请求、审查和讨论功能。" } },
    { name: "GitHub Actions", brand: "github-actions", url: "https://docs.github.com/en/actions/get-started/continuous-integration", text: { en: "Runs builds and tests automatically when the repository changes.", zh: "仓库一有变化，就自动运行构建和测试。" } },
    { name: "Vercel", brand: "vercel", url: "https://vercel.com/docs/deployments/environments", text: { en: "Hosts websites. Each branch can get its own preview link, and production can be rolled back.", zh: "网站托管平台。每个分支都能有自己的预览链接，生产环境也可以回滚。" } },
    { name: "Playwright", brand: "playwright", url: "https://playwright.dev/docs/intro", text: { en: "Tests a website by driving a real browser: open, click, type, check.", zh: "操控真实的浏览器来测试网站：打开、点击、输入、检查。" } },
  ],
  quiz: [
    { q: { en: "An agent says: “I committed the change on my branch.” What do your users see?", zh: "Agent 说：“改动已经提交到我的分支了。”这时用户看到的是什么？" }, options: [{ en: "The new version", zh: "新版本" }, { en: "Nothing new yet", zh: "还没有任何变化" }, { en: "A preview of the change", zh: "这处改动的预览" }], answer: 1, miss: { 0: { en: "Users see what runs in production. This change is still on a branch.", zh: "用户看到的是生产环境里运行的版本，而这处改动还在分支上。" }, 2: { en: "Some teams set up previews, but a commit alone shows nothing to users.", zh: "有些团队会另外设置预览，但提交本身不会向用户展示任何内容。" } }, why: { en: "A commit saves the change in the history of a branch. Users see it after it is merged into the main version and deployed to production.", zh: "提交只是把改动存进分支的历史。合并到主版本，再部署到生产环境之后，用户才能看到。" } },
    { q: { en: "If every check on a pull request is green, the change does what you asked for.", zh: "只要拉取请求上的检查全绿，就说明改动符合你的要求。" }, answer: false, why: { en: "Tests cover only what somebody thought of. Whether it is the change you wanted is something you see by trying it.", zh: "测试只覆盖有人想到过的情况。改动是不是你想要的效果，还需要亲自试用才知道。" } },
    { q: { en: "The project file says “never commit to main”. You want to be sure that no unapproved change gets in, even if the agent forgets. What do you do?", zh: "项目说明里写着“不要提交到 main”。你希望即使 agent 忘了这条规则，未经批准的改动也进不去。应该怎么做？" }, options: [{ en: "Make `main` a protected branch", zh: "把 `main` 设为受保护分支" }, { en: "Write the rule again in capital letters", zh: "把这条规则写得更醒目" }, { en: "Ask the agent to confirm that it read the rule", zh: "让 agent 确认已经读过规则" }], answer: 0, miss: { 1: { en: "Capital letters are still only text. An agent that misses the rule can push anyway.", zh: "写得再醒目也只是文字。agent 如果漏看了，仍然可以提交。" }, 2: { en: "It can confirm the rule and still forget it later in the task.", zh: "agent 即使确认读过，后面执行任务时仍可能忘记。" } }, why: { en: "A protected branch refuses changes until a person approves them. Written rules guide the agent but do not stop it.", zh: "受保护分支会拒绝未经批准的改动。写下来的规则只能引导 agent，不能阻止它。" } },
    { q: { en: "An agent has opened several pull requests. Which of them need a question or a developer before you merge? Choose all that apply.", zh: "Agent 创建了几个拉取请求。哪些在合并之前需要先询问原因，或者请开发者审查？" }, options: [{ en: "It changes one sentence, but touches 30 files", zh: "只改一句文案，却动了 30 个文件" }, { en: "It changes one sentence in one file, and you tried it on staging", zh: "只改一个文件里的一句文案，你已在预发环境试过" }, { en: "It removes a failing test, and the checks are now green", zh: "删掉了一个失败的测试，检查变为全绿" }, { en: "It changes how payments are calculated, and the checks are green", zh: "修改了付款金额的计算方式，检查全绿" }], answer: [0, 2, 3], miss: { 1: { en: "The change is small, matches the request, and you have already seen it work.", zh: "改动很小，与要求一致，而且你已经亲自试过。" } }, why: { en: "A size that does not fit the task, a removed test and payment code all need a closer look, even with green checks. The small text change is visible and easy to undo.", zh: "改动规模与任务不符、测试被删除、涉及付款，这三种情况即使检查全绿也要进一步确认。小的文案改动看得见，也容易撤回，试用后就可以合并。" } },
    { q: { en: "A new version went live and sent the wrong email to 300 customers. The team rolls back. What is fixed?", zh: "新版本上线后，给 300 位顾客发错了邮件。团队做了回滚。这解决了什么？" }, options: [{ en: "Everything: the old code runs and the emails are withdrawn", zh: "全部问题：旧代码恢复运行，邮件也已收回" }, { en: "Nothing: a rollback only affects staging", zh: "没有解决问题：回滚只影响预发环境" }, { en: "Only the code: the old version runs, but the emails stay sent", zh: "只有代码：旧版本恢复运行，但邮件已经发出" }], answer: 2, miss: { 0: { en: "Restoring old code cannot call back an email that has been delivered.", zh: "恢复旧代码，并不能收回已经送达的邮件。" }, 1: { en: "The rollback was done in production, and it stops more wrong emails from going out.", zh: "这次回滚是在生产环境进行的，它能阻止更多错误邮件发出。" } }, why: { en: "A rollback stops further damage by bringing back the earlier version. Things already done to people or data need their own repair.", zh: "回滚换回之前的版本，避免损失继续扩大。已经对人或数据造成的影响，需要另外补救。" } },
  ],
  sources: [
    { label: "Pro Git: What is Git?", url: "https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F" },
    { label: "GitHub docs: What is GitHub?", url: "https://docs.github.com/en/get-started/start-your-journey/what-is-github" },
    { label: "GitHub docs: About repositories", url: "https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories" },
    { label: "GitHub docs: Branches", url: "https://docs.github.com/en/pull-requests/reference/branches" },
    { label: "GitHub docs: Pull requests", url: "https://docs.github.com/en/pull-requests/reference/pull-requests" },
    { label: "GitHub docs: Continuous integration", url: "https://docs.github.com/en/actions/get-started/continuous-integration" },
    { label: "GitHub docs: About protected branches", url: "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches" },
    { label: "Vercel docs: Environments", url: "https://vercel.com/docs/deployments/environments" },
    { label: "Vercel docs: Instant Rollback", url: "https://vercel.com/docs/instant-rollback" },
  ],
};
