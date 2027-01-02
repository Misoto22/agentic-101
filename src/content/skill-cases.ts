import type { IconName } from "@/components/icons";
import type { Text } from "./types";

const w = (en: string, zh: string): Text => ({ en, zh });
/** What Claude does while it follows the skill, as one picture of its own. */
type How = { title: Text; text: Text } & (
  | { kind: "funnel"; found: Text; piles: { name: string; count: number; brand: string }[]; read: Text; opened: { name: string; note: Text; url: string }[]; one: Text; answers: Text[]; picked: number }
  | { kind: "road"; stops: { title: Text; text: Text; leaves: Text }[]; stop: Text }
  | { kind: "waves"; waves: Text[]; lanes: { name: Text; from: 0 | 1 | 2; long: 1 | 2 | 3 }[]; fact: { name: Text; value: Text; uses: Text[]; rule: Text } }
  | { kind: "facts"; about: Text; differ: Text; facts: { name: Text; places: [{ where: Text; value: Text }, { where: Text; value: Text }] }[] }
  | { kind: "trays"; trays: { title: Text; text: Text; items: { name: Text; note: Text; /** The logo of the product, or an icon for what has none. */ brand?: string; icon?: IconName }[] }[] }
  | { kind: "scores"; of: number; unit: Text; rows: { name: Text; score: number; url?: string; mark?: "pick" | "none" }[]; note: Text }
  | { kind: "questions"; items: { title: Text; text: Text; found: Text }[] });
/** The folder of the skill, and the one rule in it that changes most. */
type Inside = { files: { name: string; text: Text }[]; rule: Text; why: Text };
/** One question, asked without and with the skill. Quotes are shortened, and a few words are simpler than in the run. `**` marks what to look at. */
export type Example = { /** Above the two columns, when they are not “without” and “with the skill”. */ heads?: { plain: Text; made: Text }; story: Text; project?: { name: string; url: string }; question: Text; rows: { label: Text; plain: Text; made: Text }[]; seconds?: [number, number]; verdict: Text; fair: Text; page?: Text; shots?: { id: string; name: Text; plain: string; made: string; width: number; height: number }[] };
export type SkillCase = { how: How; inside: Inside; example: Example };

/** `explain-project`: scored test, 30 December 2026. The others: one run each on 2 January 2027, Opus 5.6, with the same words. */
export const skillCases: Record<string, SkillCase> = {
  "explain-project": {
    how: {
      kind: "questions", title: w("Three questions to settle first", "回答之前，先查清三个问题"), text: w("The agent may not start to explain before it has found the answers in the code.", "Agent 需要先在代码中找到答案，然后才能开始讲解。"),
      items: [
        { title: w("Who decides here, the AI or a fixed rule?", "这一步由 AI 决定，还是由固定规则决定？"), text: w("Many programs that say “AI” follow fixed steps most of the time.", "许多 AI 软件的大部分步骤由固定程序执行。"), found: w("Found: a fixed rule attaches the contract.", "本例：合同由固定规则附加到提问中。") },
        { title: w("What do people get wrong about it?", "哪里容易产生误解？"), text: w("It looks for places where the screen suggests one thing and the code does another.", "Agent 会查找界面给人的印象与代码实际行为不一致的地方。"), found: w("Found: the label is gone, but the file is still attached.", "本例：文件标签消失后，文件仍在对话中。") },
        { title: w("Does that really happen by default?", "默认设置下也是如此吗？"), text: w("It follows the path from the button you press to the result, with the settings a new user has.", "Agent 会按新用户的默认设置，从点击按钮开始检查到最后的结果。"), found: w("Found: yes, with every new question.", "本例：是，每次提问都会重新发送。") },
      ],
    },
    inside: {
      files: [{ name: "SKILL.md", text: w("The instructions: how to read a project, and how to explain it to you", "主要说明：如何阅读项目，如何讲解") }, { name: "routes.md", text: w("Where to look first in three well-known projects", "三个知名项目的阅读起点") }, { name: "references/evidence.md", text: w("When a sentence counts as proven, and when it must say “not checked”", "哪些结论算有依据，哪些必须注明“未核实”") }, { name: "page/index.html", text: w("The empty page that the agent fills with your example", "演示网页的模板，由 agent 填入具体例子") }],
      rule: w("“A reader who works in a shop or a school must know every word in it.”", "“在商店或学校工作的人，必须能看懂每一个词。”"), why: w("This rule from the skill is why Lin gets an example with a contract, not one about servers.", "按照这条要求，Claude 用一份合同来说明文件的去向，没有使用服务器之类的术语。"),
    },
    example: {
      story: w("Lin works in the office of a small company and does not write code. The company wants to use AnythingLLM, a free program that lets you upload files and ask an AI about them. Before anyone uploads a contract, Lin wants to know where it goes.", "小林在一家小公司做行政，不懂代码。公司打算使用免费软件 AnythingLLM，它可以根据上传的文件回答问题。在同事上传合同之前，小林需要确认这些文件会被发送到哪里。"),
      project: { name: "AnythingLLM", url: "https://github.com/Mintplex-Labs/anything-llm" },
      question: w("If I upload our company files, what happens to them? Are they sent to anyone else?", "我把公司文件传上去，它会怎么处理？会发给别人吗？"),
      rows: [
        { label: w("Are the files sent to anyone?", "会发给别人吗？"), plain: w("Whether they are sent to others **depends on which AI model** the system uses.", "会不会发给别人，**取决于这套系统接的是哪家 AI 模型**。"), made: w("Uploading does not send the file to anyone. But with a cloud model, the text goes to that company **as soon as you ask a question**.", "上传本身不会把文件发给别人；但如果用的是云端模型，**你一提问**，文件里的文字就会发给那家公司。") },
        { label: w("How much is sent?", "会发多少？"), plain: w("The system sends the best matching pieces with the question. A document dropped into the chat, or a “pinned” one, is sent **in full**.", "系统把最相关的几段连同问题发给 AI 模型。直接拖进聊天框或被“固定”的文档，会发送**全文**。"), made: w("In the same conversation Lin asks for a birthday wish, and the full contract is **sent again**. The file label is gone from the input box, but the file is still attached.", "小林在同一对话里让它写生日祝福，合同全文**又发了一次**。输入框里的文件标签消失了，但文件还挂在对话里。") },
        { label: w("What Lin knows now", "小林得到的信息"), plain: w("Files may go to the company behind the model.", "文件有可能发给模型公司。"), made: w("When the file leaves, that it leaves again with every question, and **what to tell the others**: use a local model for confidential files, and switch off web search.", "文件何时发送、每次提问都会重新发送，以及**需要提醒同事的事项**：机密文件只使用本机模型，并关闭联网搜索。") },
      ],
      verdict: w("Both answers are correct. The one with the skill is more specific about when a file is sent and how to avoid it.", "两份回答都正确。安装 skill 后的回答更具体地说明了文件何时发送，以及如何避免。"),
      fair: w("Both answers are real and shortened. The one without the skill came faster and lists more places where data can go. If you need a complete list, just ask.", "两份都是真实回答，经过删节。未安装 skill 时回答更快，列出的文件去向也更完整。如果只需要一份清单，可以直接问 Claude。"),
      page: w("When a process has several steps, Claude can also make a page that plays it. This is the one Lin got. Press “Next”, or try another situation.", "对于步骤较多的过程，Claude 还可以生成一个演示网页。下面是本例的网页，可以逐步播放，也可以切换不同的情况。"),
    },
  },
  "look-before-build": {
    how: {
      kind: "funnel", title: w("From a hundred matches to one answer", "从 121 个搜索结果到一个建议"), text: w("This is the search for Lin’s question on 2 January 2027. Web pages and reviews come on top of it.", "以下是 2027 年 1 月 2 日针对本例的搜索结果，不包括另外查阅的网页和用户评价。"),
      found: w("apps and projects found", "个 App 和开源项目"), piles: [{ name: "App Store", count: 103, brand: "app-store" }, { name: "GitHub", count: 18, brand: "github" }],
      read: w("opened and compared", "个重点比较"), opened: [
        { name: "Flatastic", url: "https://apps.apple.com/us/app/id840810742", note: w("Made for shared flats, rated 4.7", "面向合租用户，评分 4.7") }, { name: "Donetick", url: "https://github.com/donetick/donetick", note: w("Open source, picks whoever did least", "开源，分配给完成最少的人") },
        { name: "Roomiz", url: "https://apps.apple.com/au/app/id6751163705", note: w("Takes turns, but only 13 ratings", "支持自动轮换，仅有 13 个评分") }, { name: "DuoDo", url: "https://apps.apple.com/cn/app/id6738073645", note: w("In Chinese, no turns found", "支持中文，未发现自动轮换功能") }, { name: "chores", url: "https://github.com/TimothyLuedtke/chores", note: w("Counts time spent, but brand new", "按花费时间分配，项目刚起步") }],
      one: w("answer", "个建议"), answers: [w("Use one that exists", "使用现成产品"), w("Change one that exists", "在现有项目上修改"), w("Borrow its ideas", "借鉴已有做法"), w("Nothing close: go ahead", "没有同类产品，可以开发")], picked: 0,
    },
    inside: {
      files: [{ name: "SKILL.md", text: w("Where to search for what, how many to open, and how the answer must look", "搜索范围、比较数量和回答格式") }, { name: "find_similar.py", text: w("A small program that asks the App Store and GitHub, and brings back prices, ratings and dates", "查询 App Store 和 GitHub，获取价格、评分和更新日期") }, { name: "check_tools.py", text: w("Looks at what your computer can search with", "检查电脑上可用的搜索工具") }],
      rule: w("“A list of links is not the result.”", "“链接列表不是结果。”"), why: w("The skill makes the agent open the closest ones, read what users complain about, and say what it could not search.", "Agent 需要查看最接近的产品，了解用户的负面评价，并说明哪些来源没有查到。"),
    },
    example: {
      story: w("Lin shares a flat with two others, and the cleaning always lands on the same person. Lin wants to make a small tool that shares it out fairly.", "小林和两个室友合租，家务总是由同一个人承担。小林想做一个小工具，让分工更公平。"),
      question: w("Is there already an app that shares chores fairly? I live with two flatmates and want to make one myself.", "有没有公平分家务的现成软件？我和两个室友合租，想自己做一个。"),
      rows: [
        { label: w("Should Lin make it?", "是否应该自己开发？"), plain: w("**Do not start from scratch yet.** Try Flatastic or Donetick for two weeks first.", "**建议先别从零做**：三个人先用 Flatastic 或 Donetick 试两周。"), made: w("There is one already. **Do not make your own yet.** Try Flatastic for two weeks first.", "有现成的，**建议先别自己做**。三个人先用 Flatastic 试两周。") },
        { label: w("What does it cost?", "价格是多少？"), plain: w("Free to download, **with a paid version**.", "免费下载，**有付费版**。"), made: w("The free version has ads. Membership is **$1.99 a month for one person, $6.49 for the whole flat**. The full cleaning history needs it.", "免费版有广告；会员**个人 $1.99/月，全屋 $6.49/月**。完整的清洁历史要会员。") },
        { label: w("What do users dislike?", "用户有哪些不满？"), plain: w("**Not mentioned.** The information comes from websites, store descriptions and articles.", "**没提到。**信息来自官网、应用商店介绍和媒体文章。"), made: w("Some Flatastic users say that the points can **feel like a contest**. “How far you are from your share” would be gentler.", "有 Flatastic 用户说积分有时让人**觉得在比赛**。显示“离约定份额差多少”会温和些。") },
        { label: w("If Lin still makes one?", "如果自己开发，如何分配？"), plain: w("Everyone rates each chore from 1 to 5, **higher for what they hate more**. Each week it is shared out automatically.", "每人给每项家务打 1～5 分，**越讨厌分越高**，每周自动分配。"), made: w("The next chore goes to whoever has the **lowest total of the last 30 days**. People who are away are skipped and owe nothing.", "下一次派给**近 30 天总分最低**的人，外出的人跳过，回来后不用补分。") },
      ],
      seconds: [72, 198],
      verdict: w("The advice is the same. With the skill, Lin also knows the price and what users complain about.", "两份回答的建议相同。安装 skill 后，回答还提供了具体价格和用户的负面评价。"),
      fair: w("The answer without the skill came much faster, and its idea of rating what you hate is a good one.", "未安装 skill 时回答快得多，其中按厌恶程度打分的方法也值得参考。"),
    },
  },
  "product-audit": {
    how: {
      kind: "facts", title: w("Finding facts that disagree", "找出互相矛盾的内容"), text: w("This is what the check-up looks for first: things written in two places that no longer agree.", "检查的重点之一，是同一项内容在不同位置是否一致。"),
      about: w("From Tidewatch, a small practice project in which we hid mistakes. It shows the tides to people with small boats.", "示例来自 Tidewatch，一个预先设置了错误的测试项目，包括供小船船员查看潮汐的网站和 App。"), differ: w("does not match", "不一致"),
      facts: [
        { name: w("Price for a year", "年费"), places: [{ where: w("Website", "网站"), value: w("$29.99", "$29.99") }, { where: w("App", "App"), value: w("$34.99", "$34.99") }] },
        { name: w("Waves are dangerous above", "危险浪高标准"), places: [{ where: w("App", "App"), value: w("2.0 m", "2.0 米") }, { where: w("Server", "后台"), value: w("2.5 m", "2.5 米") }] },
        { name: w("Your location", "位置信息"), places: [{ where: w("Privacy page", "隐私说明"), value: w("Not collected", "不收集") }, { where: w("App", "App"), value: w("Sent each time", "每次都会发送") }] },
      ],
    },
    inside: {
      files: [{ name: "SKILL.md", text: w("Nine steps, and the order in which problems are reported", "九个检查步骤，以及问题的报告顺序") }, { name: "shared/ssot.md", text: w("For each kind of fact, the one place where it belongs", "每一类内容应该统一存放的位置") }, { name: "scan_ssot.py", text: w("Finds colours, sizes and addresses that appear more than once", "找出重复出现的颜色、尺寸和网址") }, { name: "check_site.py", text: w("Opens your live website and tests what search engines look at", "访问线上网站，检查与搜索引擎有关的内容") }, { name: "shared/*.md", text: w("Checklists for websites, apps, servers and being found", "网站、App、后台和推广的检查清单") }],
      rule: w("“Not verified. Never report this as missing.”", "“未核实的内容，不得报告为缺失。”"), why: w("What needs your login or your phone gets its own list, so that you do not fix what was never broken.", "需要登录或使用手机才能确认的内容会单独列出，避免误报。"),
    },
    example: {
      story: w("Tidewatch has a website, an iPhone app and a server. Its maker wants to advertise it and asks for a check first.", "Tidewatch 有网站、iPhone App 和后台。开发者准备开始推广，希望先做一次检查。"),
      question: w("What is still missing before we promote this? Is the same thing written in two places? Look only, change nothing.", "上线推广之前还缺什么？有没有同一个东西写了两份？只看，不要改。"),
      rows: [
        { label: w("What is most urgent?", "最紧急的问题是什么？"), plain: w("With waves of 2.2 m and wind of 10 knots, **the app says unsafe and the server says safe**.", "浪高 2.2 米、风速 10 节时，**App 说不安全，后台说安全**。"), made: w("With waves between 2.0 and 2.5 m and wind up to 20 knots, **the two come to opposite results**.", "浪高 2.0–2.5 米、风速不超过 20 节时，**两边结论相反**。") },
        { label: w("How to keep it from happening again?", "如何避免再次出错？"), plain: w("The automatic check only looks at TypeScript types. **There are no tests**, and the iOS app is not built.", "CI 只跑 TypeScript 类型检查。**没有测试**，也不构建 iOS。"), made: w("Nothing stops the values from drifting apart again. **Add shared test cases**, compare the generated files and build the iOS app.", "没有防止再次不一致的检查。**加共用用例**、生成文件比对和 iOS 构建。") },
        { label: w("What was not checked?", "哪些内容没有核实？"), plain: w("“Missing” means that it is not in this folder. **Cross it off** if you have it elsewhere.", "“没有”都是指仓库里没找到；如果你在别处有，**可以划掉**。"), made: w("The live website, the real App Store price and sending alerts are **listed one by one**, each with what is needed to check it.", "线上网站、App Store 实际售价、提醒发送……**逐项列出**，并写明要有什么才能查。") },
        { label: w("What only one of them saw", "仅一方提到的问题"), plain: w("On the payment screen, **black text on dark blue** is hard to read.", "付费页是**黑字配深蓝底**，对比度低于正文建议值。"), made: w("For price and alert days, **no place is in charge**: website and app each keep their own.", "价格、提醒天数**没有唯一的来源**，网站和 App 各一份。") },
      ],
      seconds: [31, 48],
      verdict: w("Both answers found every serious problem, with no clear difference. The skill is therefore still marked as a trial.", "两份回答都找到了全部严重问题，没有明显差距，因此这个 skill 仍标为“试用版”。"),
      fair: w("This project has 15 small files. We have not tested whether the skill helps more with a large one.", "这个项目只有 15 个小文件。我们还没有测试 skill 在大型项目中的效果。"),
    },
  },
  "product-setup": {
    how: {
      kind: "trays", title: w("The result in three groups", "把检查结果分为三类"), text: w("This is a real result, from a computer that has made websites before.", "以下是一次真实检查的结果，所用电脑曾开发过网站。"),
      trays: [
        { title: w("Works", "可以使用"), text: w("Installed, and signed in where needed.", "已经安装，需要登录的也已登录。"), items: [{ name: w("Node.js and pnpm", "Node.js 和 pnpm"), brand: "nodejs", note: w("to make the website", "用于开发网站") }, { name: w("GitHub", "GitHub"), brand: "github", note: w("to keep the code safe", "用于保存代码") }, { name: w("Cloudflare", "Cloudflare"), brand: "cloudflare", note: w("to put it online", "用于发布网站") }] },
        { title: w("Must be fixed", "必须解决"), text: w("Nothing this time. Otherwise each comes with the command or link that fixes it.", "本次没有发现。如果有，报告会附上解决所需的命令或链接。"), items: [] },
        { title: w("Can wait", "可以暂缺"), text: w("Each comes with something to use instead.", "报告会为每一项提供替代办法。"), items: [{ name: w("A paid picture service", "付费图片生成服务"), icon: "sparkle", note: w("draw in code, or use Blender", "用代码或 Blender 制作") }, { name: w("Your own address", "自有域名"), icon: "globe", note: w("start with a free one", "先使用免费网址") }, { name: w("A tool for network settings", "自动化配置工具"), icon: "sliders", note: w("click through the website instead", "在网页上手动配置") }] },
      ],
    },
    inside: {
      files: [{ name: "SKILL.md", text: w("What to check, how to report it, and what only you may do", "检查项目、报告方式，以及必须由你完成的操作") }, { name: "doctor.py", text: w("A small program that looks for each tool and changes nothing", "逐项检查工具，不做任何修改") }, { name: "make_asset.py", text: w("Sends a description to the picture generator you chose and saves the result", "把描述发送给所选的图片生成工具，并保存结果") }],
      rule: w("“Found is not works.”", "“已安装不代表可以使用。”"), why: w("A tool counts only after it has done something once. Signing in, paying and entering keys are always left to you.", "工具成功执行过一次操作后，才会标为可以使用。登录、付款和填写密钥都由你自己完成。"),
    },
    example: {
      story: w("Lin has decided to make the chores tool as a website, with a few drawn pictures, and wonders whether the computer is ready.", "小林决定把家务分配工具做成网站，并配上几张插画，开始前想确认电脑是否具备条件。"),
      question: w("I want to put a website online and have AI draw a few pictures for it. Is my computer ready? Check only, install nothing.", "我想做一个网站放到网上，还想用 AI 给它画几张图。我的电脑准备好了吗？只检查，不要安装。"),
      rows: [
        { label: w("Is it ready?", "是否可以开始？"), plain: w("**Mostly.** One step is left: find out which hosting account to use.", "**基本准备好了**。只有“放到网上”还差一步：确认用哪个托管账号。"), made: w("**Yes, you can start.** There is nothing to install.", "**准备好了，可以直接开始做**，现在不用安装任何东西。") },
        { label: w("Can it go online?", "能否发布网站？"), plain: w("Looked at Vercel, where the account was not found, so it is **not sure** whether publishing works.", "能连上 Vercel，但查询账号时返回“找不到用户”，所以**不确定**能不能直接发布。"), made: w("Found that **Cloudflare is signed in**. Whether it may publish shows only at the first launch.", "**Cloudflare 已登录**，发布工具也能运行。发布权限要到第一次上线时才能确认。") },
        { label: w("Can it draw?", "能否生成图片？"), plain: w("The tool is installed. **I did not check** how many pictures are left.", "工具已经装好；它的画图额度**我没查**。"), made: w("Signed in, **100% of the allowance left**. It counts as working once it has drawn one picture.", "已登录，**额度还剩 100%**。要画出一张才算确认能用。") },
      ],
      seconds: [38, 38],
      verdict: w("With the skill, Claude found the publishing account that was signed in. Without it, Claude checked another service and could not confirm.", "安装 skill 后，Claude 找到了已登录的发布账号。未安装时，它检查的是另一个平台，因此没能确认。"),
      fair: w("Both ran on the same computer. Details about that computer are left out. A different computer will give a different result.", "两次检查使用同一台电脑，这里省略了电脑的具体信息。不同电脑的结果会有所不同。"),
    },
  },
  "product-idea": {
    how: {
      kind: "road", title: w("Four stages before writing code", "写代码之前的四个阶段"), text: w("After each stage you decide whether to continue. Decisions are saved as files.", "每个阶段结束后，由你决定是否继续。已经确定的内容会保存为文件。"),
      stops: [
        { title: w("Research and scope", "调研与范围"), text: w("Who it is for, its one main job, and what stays out.", "查找同类产品，确定目标用户、核心功能和第一版的范围。"), leaves: w("What exists, what we make", "同类产品、第一版范围") },
        { title: w("Name", "名字"), text: w("Names are checked against stores and web addresses before you see them.", "查询应用商店和域名，再提供可选的名字。"), leaves: w("The name and the look", "名字、品牌风格") },
        { title: w("Design", "页面设计"), text: w("The main screens, after a look at good products.", "参考优秀产品，设计主要页面。"), leaves: w("Main screens, colours, type", "主要页面、颜色、字体") },
        { title: w("Prototype", "原型验证"), text: w("Something you can try, to test the riskiest guess.", "制作可以试用的原型，验证最不确定的假设。"), leaves: w("What the test taught", "试用结论") },
      ],
      stop: w("You can stop after any stage. In this example, Claude suggested trying a shared table for two weeks first.", "任何阶段都可以停止。在本例中，Claude 建议先用共享表格试行两周。"),
    },
    inside: {
      files: [{ name: "SKILL.md", text: w("The four stages, and when each one is done", "四个阶段，以及每个阶段的完成标准") }, { name: "discovery.md", text: w("How to find out whether an idea is worth making", "如何判断一个想法是否值得做") }, { name: "naming.md", text: w("How to find a name, and what rules one out", "如何命名，哪些名字应该排除") }, { name: "design.md", text: w("How to choose a look and draw the main screens", "如何确定风格，设计主要页面") }, { name: "check_name.py", text: w("Asks stores and address registers whether a name is taken", "查询应用商店和域名，确认名字是否已被使用") }],
      rule: w("“Lead with proposals, not a questionnaire.”", "“先提出方案，而不是发问卷。”"), why: w("The agent first asks three questions at most, about what went wrong for you. For the rest it makes a suggestion that you can accept or change.", "Agent 会先用最多三个问题弄清你遇到的情况，其余内容由它给出建议，再由你确认或修改。"),
    },
    example: {
      story: w("Lin is still thinking about the chores tool: is it worth a weekend, what goes in first, and what would it be called?", "小林还没有决定是否开发这个家务分配工具，想先了解它是否值得做、第一版包括什么，以及可以用什么名字。"),
      question: w("I want to make a small tool that shares chores fairly between flatmates. Is it worth making? What goes into the first version? Find me a name too. No code yet.", "我想做一个公平分家务的小工具，给合租的室友用。值得做吗？第一版该做什么？也帮我起个名字。先别写代码。"),
      rows: [
        { label: w("Is it worth making?", "是否值得做？"), plain: w("**Worth making**, but as a tool for you and your flatmates first, not as a business.", "**值得做**，但先当成给自己和室友用的小工具，别一开始就当生意。"), made: w("As a product to promote, **I advise against it**. For your own flat, spend a weekend on it, but try a shared table for two weeks first.", "当成一款要推广的产品，**不建议做**；给自己和室友用，可以花个周末做，但先用共享表格试两周。") },
        { label: w("Why?", "理由是什么？"), plain: w("There are many already. The chance left is **no download and no sign-up**: open the link in the group chat.", "同类产品已经很多。还有机会的是：室友**不用下载、不用注册**，点开群里的链接就能用。"), made: w("Of another app, one review says that giving chores to flatmates felt **like a parent with children**. The user stopped within a day.", "有款同类应用的评论说，给室友分配家务**像家长管孩子**，不到一天就不用了。") },
        { label: w("How does it share fairly?", "如何公平分配？"), plain: w("Mark each chore **light, medium or heavy**. It starts once everyone agrees.", "每件家务标“**轻、中、重**”，大家都同意后才开始。"), made: w("Write down **how many minutes** each takes: bins 3, toilet 25. Whoever has the fewest in four weeks is next.", "每项家务标上**大概几分钟**：倒垃圾 3 分钟，刷厕所 25 分钟。最近四周最少的人优先。") },
        { label: w("What is it called?", "叫什么？"), plain: w("**扯平** (“even”). No app of that name was found, but its spelling also means “car review”.", "**扯平**。没看到同名应用，但拼音也会让人想到“车评”。"), made: w("**活归谁** (“whose chore”). No app of that name was found, and the .com is not registered.", "**活归谁**。没查到同名应用，.com 也没有注册记录。") },
      ],
      seconds: [210, 152],
      verdict: w("The answers reach different conclusions. With the skill, Claude is more doubtful about promoting the product and suggests testing the need first.", "两份回答的结论不同。安装 skill 后，Claude 对产品的推广前景评价更低，并建议先验证需求。"),
      fair: w("Both suggested a two-week test and both checked the names. The one without the skill also quoted a study on fairness.", "两份回答都建议先试行两周，也都检查了重名。未安装 skill 的回答还引用了一项关于公平分配的研究。"),
    },
  },
  "product-build": {
    how: {
      kind: "waves", title: w("Three rounds, with each fact kept in one place", "分三轮开发，信息统一管理"), text: w("The agent plans the parts first, so that those that do not depend on each other can be made at the same time.", "Agent 会先把产品拆分成几个部分，互不依赖的部分可以同时开发。"),
      waves: [w("Lay the ground", "基础"), w("Make it work", "开发"), w("Be found", "推广")],
      lanes: [{ name: w("Look: colours, type, icon", "外观：颜色、字体、图标"), from: 0, long: 1 }, { name: w("Server and data", "后台和数据"), from: 0, long: 1 }, { name: w("Website", "网站"), from: 0, long: 2 }, { name: w("App", "App"), from: 1, long: 1 }, { name: w("Search, AI answers", "搜索和 AI 回答"), from: 2, long: 1 }, { name: w("App stores", "应用商店"), from: 2, long: 1 }, { name: w("Checks after every change", "每次改动后自动检查"), from: 0, long: 3 }],
      fact: { name: w("For example, the price", "以价格为例"), value: w("$3 a month", "每月 ¥18"), uses: [w("Price list on the website", "网站的价目表"), w("Payment screen in the app", "App 的付费页"), w("Text in the app store", "应用商店的介绍"), w("Answers to common questions", "常见问题")], rule: w("Written in one place. Change it there, and all four change.", "价格只保存在一个位置，修改后，以上四处会同步更新。") },
    },
    inside: {
      files: [{ name: "SKILL.md", text: w("The three rounds, what you have to approve, and when the work is finished", "三轮的内容、需要你确认的事项和完成标准") }, { name: "architecture.md", text: w("How to divide a product into parts", "如何把产品拆分成几个部分") }, { name: "workstreams.md", text: w("Who makes which part, so that no two change the same file", "如何分工，避免同时修改同一个文件") }, { name: "growth.md", text: w("How to be found: search engines (SEO), AI answers (GEO, AEO) and the App Store", "推广方法：搜索引擎（SEO）、AI 回答（GEO、AEO）和 App Store") }, { name: "check_ready.py", text: w("Looks for what a good-looking product usually lacks", "检查上线前容易遗漏的内容") }],
      rule: w("“Write the five weakest things, fix them, look again.”", "“列出最薄弱的五处，修改后再次检查。”"), why: w("The skill makes the agent look at screenshots of its own work three times, in light and dark, on a computer and a phone.", "Agent 需要对页面截图检查三轮，覆盖浅色、深色、电脑和手机四种情况。"),
    },
    example: {
      story: w("Lin decides to build the chore tool after all. Claude gets the same request twice. What goes wrong in Lin’s flat is this: the chores get done, but one person calls it clean and another does not. Both websites were made with that in mind.", "小林最终决定制作这个家务分配工具，并向 Claude 提出两次相同的要求。小林和室友的问题是：家务都做了，但有人觉得干净，有人觉得没做完。以下两个网站都是在了解这一情况后制作的。"),
      question: w("Build me a small website that splits chores fairly between flatmates. In Chinese, usable as soon as it opens, good on a phone, and ready to launch.", "帮我做一个公平分家务的小网站，给合租的室友用。中文，打开就能用，手机上也要好用，做到可以上线。"),
      shots: [
        { id: "desktop", name: w("Computer", "电脑"), plain: "/pictures/skills/chores-desktop-plain.webp", made: "/pictures/skills/chores-desktop-made.webp", width: 1280, height: 800 },
        { id: "phone", name: w("Phone", "手机"), plain: "/pictures/skills/chores-phone-plain.webp", made: "/pictures/skills/chores-phone-made.webp", width: 780, height: 1560 }],
      rows: [
        { label: w("What did Claude ask first?", "动手前问了什么？"), plain: w("**How to build it:** do phones have to stay in step, how to count fairness, and where to host it.", "**怎么做：**是否需要多台手机同步、公平按什么计算、网站放在哪里。"), made: w("**What went wrong:** the last argument about chores, who opens the site and when, and which products Lin likes to look at.", "**遇到了什么问题：**上一次因为家务不愉快的经过、谁在什么时候打开网站、喜欢哪种产品的样子。") },
        { label: w("What do you see first?", "打开后先看到什么？"), plain: w("**A title and settings.** The plan with everyone’s minutes comes below.", "**标题和设置。**往下是每个人的分工和分钟数。"), made: w("**The sheet for the fridge,** already filled in and ready to print.", "**要贴在冰箱上的那张纸，**内容已经排好，可以直接打印。") },
        { label: w("When is a chore finished?", "做到什么程度算完成？"), plain: w("Each chore is a list of steps. **A red line** shows where you may stop.", "每件家务分成几步，**一条红线**标出做到哪一步为止。"), made: w("**Numbers on a picture** show which spots must be clean.", "**在图上用编号圈出**需要做到的位置。") },
        { label: w("What if flatmates disagree?", "室友意见不同怎么办？"), plain: w("They move the line together.", "一起移动红线。"), made: w("Each marks their own standard in turn. The site then shows **where they differ**.", "每人轮流圈出自己的标准，网站再列出**有分歧的位置**。") },
        { label: w("How is it fair?", "怎样保证公平？"), plain: w("By **minutes**. Over time everyone does the same, 56 minutes a week in the example.", "按**分钟数**计算。长期轮换后每人相同，示例中为每周 56 分钟。"), made: w("By **turns**. After one round, everyone has done every share once.", "按**轮换**计算。轮完一圈，每人把每份家务都做过一遍。") },
        { label: w("How long did it take?", "用了多长时间？"), plain: w("About **16 minutes**", "约 **16 分钟**"), made: w("About **22 minutes**", "约 **22 分钟**") },
      ],
      verdict: w("Both asked questions first. Without the skill they were about the technology, and with it about the problem. Once Claude knew the problem, both websites answered it. The one made with the skill opens with the finished sheet.", "两边都先提了问题：未使用 skill 时主要问技术方案，使用后主要问实际遇到的问题。了解问题之后，两个网站都能解决它，使用 skill 的版本打开就是可以打印的成品。"),
      fair: w("One run each on 2 January 2027. The questions come from two separate short runs, which we stopped before they built anything. For the websites, both sides were given the same three answers, also the one that had not asked for them. We added the questions to the skill after its first website turned out too generic. On a phone, the buttons for printing and sharing on the site made with the skill are too narrow, so their text breaks over several lines. Neither site is online, and neither was tested on a real phone or a printer.", "2027 年 1 月 2 日各运行一次。“动手前问了什么”来自另外两次单独的运行，提问后就停止了，没有继续制作。制作网站时，两边得到了相同的三个回答，包括没有提问的一边。提问这一步是后来加入 skill 的，因为它最初做出的网站过于普通。使用 skill 的网站在手机上还有一个问题：打印和分享按钮太窄，文字会折成好几行。两个网站都没有上线，也没有在真实手机和打印机上测试。"),
    },
  },
  "humanizer-zh": {
    how: {
      kind: "scores", title: w("Six skills and one plain request, scored blind", "六个同类 skill 的匿名评分"), text: w("Each one rewrote the same four texts: a website, an apology, a personal post and a report. Three AI judges scored how natural they read, whether the tone fits and whether the facts are intact.", "每个 skill 改写同样的四段文字：网站说明、道歉邮件、朋友圈和工作汇报。三位 AI 评委在不知道来源的情况下，从自然程度、语气和事实三方面打分。"),
      of: 30, unit: w("out of 30", "满分 30"), rows: [
        { name: w("ai-zixun/humanizer-zh", "ai-zixun/humanizer-zh"), url: "https://github.com/ai-zixun/humanizer-zh", score: 25.9, mark: "pick" }, { name: w("VincentOld/stop-slop-zh", "VincentOld/stop-slop-zh"), url: "https://github.com/VincentOld/stop-slop-zh", score: 24.9 }, { name: w("adramelech-labs/not-just-x", "adramelech-labs/not-just-x"), url: "https://github.com/adramelech-labs/not-just-x", score: 24.3 }, { name: w("No skill, one plain request", "不用 skill，直接提出要求"), score: 24.3, mark: "none" }, { name: w("LifelongLazyLearner/qu-ai-wei", "LifelongLazyLearner/qu-ai-wei"), url: "https://github.com/LifelongLazyLearner/qu-ai-wei", score: 23.8 }, { name: w("op7418/Humanizer-zh", "op7418/Humanizer-zh"), url: "https://github.com/op7418/Humanizer-zh", score: 22.8 }, { name: w("Hyacehila/humanizer-zh-next", "Hyacehila/humanizer-zh-next"), url: "https://github.com/Hyacehila/humanizer-zh-next", score: 22.3 }],
      note: w("The gaps are small, and each skill ran once. Skills for academic papers, for getting past AI detectors, or that need a paid licence for commercial use were left out.", "各项差距不大，每个 skill 只运行了一次。专门用于学术论文、以绕过 AI 检测为目的，以及商业使用需要付费授权的 skill 没有参加测试。"),
    },
    inside: {
      files: [{ name: "SKILL.md", text: w("Eight rules, and how to decide how much to change", "八条规则，以及如何决定改动的幅度") }, { name: "references/patterns.md", text: w("Common signs of AI writing, with examples before and after", "AI 文字的常见特征，附修改前后的例子") }, { name: "references/corpus*.md", text: w("Which kinds of Chinese writing to take as a model", "不同文体可以参考的中文写作") }, { name: "references/voices/*.md", text: w("Optional: the styles of eight Chinese authors", "可选：八位中文作者的写作风格") }],
      rule: w("“Do not add facts, and do not turn a careful judgement into a certain one.”", "“不擅自补充事实，不把谨慎判断写成绝对论断。”"), why: w("The agent first decides what kind of text it is. A post may have a personal tone, while a notice or a manual stays exact and restrained.", "Agent 会先判断文本类型。评论和博客可以带有个人语气，公告和说明文则以准确、克制为主。"),
    },
    example: {
      story: w("Four drafts with the usual marks of AI writing, each for a different reader. The facts must stay the same, and each needs its own tone.", "四段带有明显 AI 痕迹的草稿，分别写给不同的读者。改写时需要保留事实，并使用适合各自场景的语气。"),
      question: w("Remove the AI tone from this text. Keep every fact, and use a tone that suits the reader.", "去掉这段文字的 AI 味，保留所有事实，语气要适合读者。"), heads: { plain: w("AI draft", "AI 草稿"), made: w("After the skill", "使用 skill 改写后") },
      rows: [
        { label: w("Website: clear", "网站说明：清楚"), plain: w("This skill is **not just a tool, but your capable assistant** for exploring the world of AI.", "这款 skill **不仅仅是一个工具，更是**你探索 AI 世界的得力助手。"), made: w("This skill helps people who do not write code **understand how AI software works**.", "这款 skill 帮不写代码的人**看懂 AI 软件是怎么工作的**。") },
        { label: w("Apology: sincere", "道歉邮件：诚恳"), plain: w("This is not only a logistical error, but also **a profound reminder** about our service process.", "这不仅是一次物流上的失误，更是对我们服务流程的**一次深刻提醒**。"), made: w("The warehouse sent your order to Hangzhou by mistake, which delayed it. **This was our mistake.**", "我们查到，是仓库把您的订单错发到了杭州，配送因此延误。**这是我们的失误。**") },
        { label: w("Personal post: relaxed", "朋友圈：轻松"), plain: w("This was not only a physical challenge, but also **a baptism of the soul**.", "这不仅是一场身体的挑战，更是**一次心灵的洗礼**。"), made: w("When I started running, 3 km **left me gasping**. I never thought I would reach the finish.", "刚开始跑步那会儿，3 公里**都喘得不行**，没想到真能跑到终点。") },
        { label: w("Report: formal", "工作汇报：正式"), plain: w("First response time fell sharply from 46 minutes to 9, achieving **a comprehensive leap in efficiency**.", "首次响应时间从 46 分钟大幅缩短至 9 分钟，实现了**效率的全面跃升**。"), made: w("First response time fell **from 46 minutes to 9**, and automatic replies resolved 38% of questions.", "首次响应时间**从 46 分钟缩短至 9 分钟**，38% 的咨询由自动回复解决。") },
      ],
      verdict: w("The four results have different tones, and every number is still there.", "四段文字各有适合场景的语气，数字全部保留。"),
      fair: w("Run on 2 January 2027 and shortened. The drafts are invented, and each named its reader and tone. In the report, the skill added that staff had less work, which the draft did not say, so check the facts after every rewrite. The skill is for Chinese; the English here is our translation.", "2027 年 1 月 2 日运行，内容有删节，草稿为虚构，每段都注明了读者和语气。改写工作汇报时，它补充了“减轻了一线同事的工作量”，原文没有这样说，因此改写后仍需核对事实。"),
    },
  },
  "agent-reach": {
    how: {
      kind: "trays", title: w("What it can read", "可以读取哪些内容"), text: w("It gives the agent one command for many sites. It only reads, and never posts.", "它为 agent 提供一个统一的命令，用来读取多个平台的内容。它只读取，不发布。"),
      trays: [
        { title: w("Without an account", "无需登录"), text: w("We tried YouTube, V2EX and Bilibili. The rest is what the project says.", "YouTube、V2EX 和 B 站经过我们测试，其余根据项目说明整理。"), items: [
          { name: w("YouTube", "YouTube"), brand: "youtube", note: w("full subtitles in 5 seconds", "5 秒读取完整字幕") },
          { name: w("Bilibili", "B 站"), brand: "bilibili", note: w("search results in 3 seconds; subtitles may need an account", "3 秒返回搜索结果，部分字幕需要登录") },
          { name: w("V2EX", "V2EX"), brand: "v2ex", note: w("10 popular posts in 2 seconds", "2 秒读取 10 篇热门帖子") },
          { name: w("GitHub", "GitHub"), brand: "github", note: w("projects, issues and pull requests", "项目、Issue 和 PR") },
          { name: w("LinkedIn", "LinkedIn"), brand: "linkedin", note: w("public job adverts", "公开的职位信息") },
          { name: w("Xueqiu", "雪球"), brand: "xueqiu", note: w("stock prices; posts need an account", "股票行情，社区帖子需要登录") },
        ] },
        { title: w("With your own account", "需要你的账号"), text: w("We did not test these. Without an account, most of them show little.", "这部分我们没有测试。未登录时，多数平台只能看到少量内容。"), items: [
          { name: w("Xiaohongshu", "小红书"), brand: "xiaohongshu", note: w("posts and comments", "笔记和评论") },
          { name: w("X", "X"), brand: "x", note: w("posts and replies", "帖子和回复") },
          { name: w("Reddit", "Reddit"), brand: "reddit", note: w("posts and some comments", "帖子和部分评论") },
          { name: w("Instagram", "Instagram"), brand: "instagram", note: w("profiles and captions", "主页和帖子的文字说明") },
          { name: w("Facebook", "Facebook"), brand: "facebook", note: w("search and profiles", "搜索和主页") },
          { name: w("BOSS Zhipin", "BOSS 直聘"), brand: "boss-zhipin", note: w("job adverts in China", "职位列表和职位描述") },
          { name: w("Xiaoyuzhou", "小宇宙"), brand: "xiaoyuzhou", note: w("podcasts as text, with a Groq key", "播客转文字，需要 Groq 密钥") },
        ] },
        { title: w("It will not do", "不会执行"), text: w("The skill rules these out.", "这些操作被 skill 明确排除。"), items: [{ name: w("Post, comment or like", "发帖、评论、点赞"), icon: "message", note: w("it only reads", "只读取内容") }, { name: w("Sign in for you", "代替你登录"), icon: "key", note: w("it never asks for a password", "不索要密码") }, { name: w("Get past a captcha", "绕过验证码"), icon: "shield", note: w("it stops and asks you", "停止操作，由你处理") }] },
      ],
    },
    inside: {
      files: [{ name: "SKILL.md", text: w("When to use it, the commands, and what to do after each kind of error", "使用时机、命令，以及各类错误的处理方法") }, { name: "references/capabilities.md", text: w("What it can do on each site", "各平台支持的功能") }, { name: "references/sessions.md", text: w("How signing in and the separate browser work", "登录方式和专用浏览器的说明") }, { name: "references/maintenance.md", text: w("Updating and removing it", "更新与卸载") }],
      rule: w("“For public content, use the agent’s own tools first. Reach fills the gaps.”", "“公开内容优先用 Agent 自带工具，Reach 补缺口。”"), why: w("An ordinary web page does not need it. It helps when the agent opens a page and finds no content there.", "普通网页不需要用到它。当 agent 打开页面却读不到正文时，它才有用。"),
    },
    example: {
      story: w("Lin finds a three-minute video with advice on getting flatmates to do their chores, and wants the main points without watching it.", "小林找到一个三分多钟的视频，介绍怎样让室友完成家务，希望直接了解其中的要点。"), project: { name: "Manly Minute: Chores and Roommates", url: "https://www.youtube.com/watch?v=KQFRFO6jcZ0" },
      question: w("Which four tips does this video give for getting flatmates to do chores? How does the deposit work?", "这个视频给了哪四条建议，让室友愿意做家务？押金怎么执行？"),
      rows: [
        { label: w("What did Claude read?", "读到了什么？"), plain: w("**Only the title** and the links at the bottom of the YouTube page.", "页面标题，其余**只有页脚和导航链接**。"), made: w("**The full subtitles** of the video.", "视频的**完整字幕**。") },
        { label: w("Which four tips?", "是哪四条建议？"), plain: w("**Could not find them** on this page.", "**没能从这个页面读到**四条建议。"), made: w("**Clear tasks, a penalty, one person to enforce the rules, and a deposit.** That person pays $10–20 less rent a month.", "**分工讲清楚、要有惩罚、设一个执行人、用押金约束。**执行人每月房租减 10–20 美元。") },
        { label: w("How does the deposit work?", "押金怎么执行？"), plain: w("To see the content, **open the video** or provide the subtitles.", "要看到内容，需要**打开视频**，或者由你提供字幕。"), made: w("Everyone puts a deposit in an envelope. Each missed chore costs money, **$5 in the video’s example**. The video does not say how large the deposit should be.", "各自把一笔押金放进信封，每漏做一次就扣钱，**视频举的例子是 5 美元**。视频没说押金总额该交多少。") },
      ],
      verdict: w("The answer was only in the subtitles, which Claude could not read without the skill.", "答案只出现在字幕里，未使用这个 skill 时，Claude 没有读到。"),
      fair: w("Run on 2 January 2027 and shortened. Without the skill, Claude used only its built-in web reader and was asked for the four tips only. Given a terminal, it may find another way to get subtitles.", "2027 年 1 月 2 日运行，内容有删节。未使用 skill 时，Claude 只用了自带的网页读取功能，问题中没有单独问押金。如果允许它使用终端，它可能会找到其他获取字幕的方法。"),
    },
  },
};
