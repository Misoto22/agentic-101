import type { IconName } from "@/components/icons";
import { type SkillCase, skillCases } from "./skill-cases.ts";
import { type Demo, sentOut } from "./skill-demos.ts";
import type { Text } from "./types";

type Range = [low: number, high: number];
type Base = {
  /** The folder in plugins/<plugin>/skills. */
  slug: string;
  /** What the reader installs. One plugin can hold several skills. A skill made by others has `by` instead. */
  plugin?: string;
  /** Who made it, where its source is, and the command that its makers give to install it. */
  by?: { name: string; url: string; install: string; elsewhere: { text: Text; code: string } };
  group: "learn" | "make" | "found";
  /** When in the making of a product it helps. */
  stage?: Text;
  /** Released before it has shown that it helps. */
  trial?: true;
  icon: IconName;
  /** One of the course illustrations. */
  art: string;
  title: Text; text: Text;
  /** What a person says to start it, short enough for a speech bubble. */
  say: Text;
  /** Other things to ask it. */
  asks: Text[];
  /** A page that the skill made in the run on the page. */
  demo?: Demo;
  /** Where to start Claude Code, after the install. */
  start: Text;
  good: Text[]; poor: Text[];
  /** Blind comparisons on questions that the skill had never met. Times and prices run from the lowest to the highest, without and with it. */
  score?: { wins: number; of: number; verdict: Text; seconds: [Range, Range]; usd: [Range, Range] };
  /** Without a score: what we know about how well it works. */
  tested?: Text;
  lessons: string[];
};
export type Skill = Base & SkillCase;

const base: Base[] = [
  {
    slug: "explain-project", icon: "idea", plugin: "agentic-101", group: "learn", art: "anatomy-of-a-harness",
    title: { en: "Let your agent explain an AI app to you", zh: "让 agent 讲解一个 AI 软件" },
    text: { en: "You want to know how an AI app works, but you cannot read code. With this free skill, an agent on your computer reads the code for you, answers your questions, and explains with an example from everyday life.", zh: "不懂代码，也可以了解一个 AI 软件的工作原理。Agent 会阅读它的源代码，用日常例子回答你的问题。" },

    say: { en: "Who gets to see the files I upload?", zh: "我上传的文件，谁能看到？" },
    asks: [{ en: "How does it remember what I said?", zh: "它怎么记住我说过的话？" }, { en: "When does it stop by itself?", zh: "它什么时候会自己停下来？" }],
    demo: sentOut,
    start: { en: "Go to the folder of an app’s code, start Claude Code and ask your question.", zh: "进入软件代码所在的文件夹，启动 Claude Code，然后提问。" },
    good: [
      { en: "You found an open source AI app and want to learn from it", zh: "想了解一个开源 AI 软件的工作原理" },
      { en: "You have to decide whether your company can use a tool", zh: "要判断公司能不能用某个 AI 工具" },
      { en: "You want to know how one part works, such as its memory", zh: "想了解其中某个部分，例如它如何保存记忆" },
    ],
    poor: [
      { en: "You want a quick answer: Claude without it is faster and shorter", zh: "只需要简短的答案，这时直接问 Claude 更快" },
      { en: "You only chat with Claude on the web and do not want to install anything", zh: "只使用网页版 Claude，不打算在电脑上安装软件" },
      { en: "You need every part of an app covered, bugs found, or code changed", zh: "需要完整介绍整个软件，或者需要查找 bug、修改代码" },
    ],
    score: { wins: 23, of: 27, verdict: { en: "With Opus 5.6 the answers were better on four of five questions, mostly by a little. With Sonnet 5.6 they were clearly better on both questions we tried. With Haiku 5.5 they held more mistakes than without the skill, so use a larger model.", zh: "使用 Opus 5.6 时，五道题中有四道的回答更好，多数差距较小。使用 Sonnet 5.6 时，测试的两道题都有明显提升。使用 Haiku 5.5 时，错误比未安装 skill 时更多，因此建议使用更大的模型。" }, seconds: [[13, 104], [28, 167]], usd: [[0.15, 1.47], [0.27, 2.7]] },
    lessons: ["anatomy-of-a-harness", "rag", "cloud-and-local"],
  },
  {
    slug: "look-before-build", icon: "search", plugin: "look-before-build", group: "make", stage: { en: "Before you start", zh: "开始之前" }, art: "page-tools",
    title: { en: "See what exists before you build", zh: "先查有没有现成的产品" },
    text: { en: "You have something in mind and wonder whether it has been made already. The agent searches app stores, GitHub and the web, opens the closest matches, and tells you whether to use one of them or make your own.", zh: "开始做产品之前，agent 会搜索应用商店、GitHub 和网页，仔细查看最接近的几个产品，然后建议你使用现成的还是自己开发。" },

    say: { en: "Is there an app for sharing chores?", zh: "有没有现成的家务分配软件？" },
    asks: [{ en: "How do other apps handle refunds?", zh: "其他软件如何处理退款？" }, { en: "Find good map screens to learn from", zh: "找几个设计得好的地图页面供我参考" }],
    start: { en: "Start Claude Code in any folder and ask.", zh: "在任意文件夹里启动 Claude Code，然后提问。" },
    good: [{ en: "You have an idea and have not started yet", zh: "有了想法，还没有开始做" }, { en: "You are about to add a feature that others surely have", zh: "准备添加一个常见的功能" }, { en: "You want good designs to learn from", zh: "需要优秀的设计作为参考" }],
    poor: [{ en: "You want to compare prices before you buy something", zh: "购物前比较价格" }, { en: "You want to know how one programming interface works", zh: "查询某个编程接口的用法" }],
    tested: { en: "We have compared it only once, in the example above. One run cannot show how much it helps on average.", zh: "目前只有上面的一次对比，还不能说明它的平均效果。" },
    lessons: ["choosing-tools", "build-your-own", "delegate-and-verify"],
  },
  {
    slug: "product-idea", icon: "target", plugin: "product-playbook", group: "make", stage: { en: "Think it through", zh: "确定方案" }, art: "choosing-tools",
    title: { en: "Turn an idea into a plan you can build", zh: "把想法整理成可执行的方案" },
    text: { en: "One sentence is enough to start. The agent checks whether the product exists, helps you decide what to leave out, finds a name that is free, and draws the main screens for you to try.", zh: "用一句话描述你的想法。Agent 会先调查同类产品，再和你确定第一版的范围，查找可用的名字，并做出主要页面供你试用。" },

    say: { en: "Is this idea worth making?", zh: "这个想法值得做吗？" },
    asks: [{ en: "Only find me a name", zh: "只帮我起一个名字" }, { en: "Redesign this screen, but look at good ones first", zh: "重新设计这个页面，先找一些优秀的例子" }],
    start: { en: "Make an empty folder, start Claude Code in it and describe your idea.", zh: "新建一个空文件夹，在里面启动 Claude Code，说出你的想法。" },
    good: [{ en: "You want to make a website or an app and do not know where to begin", zh: "想做网站或 App，不知道从哪里开始" }, { en: "You need a name, or want to know whether one is taken", zh: "需要给产品命名，或者确认名字是否已被使用" }, { en: "You want to redesign screens and look at good ones first", zh: "想重新设计页面，并参考同类产品" }],
    poor: [{ en: "You want to add one feature to something that already runs", zh: "只需要给现有产品添加一个功能" }, { en: "The plan is settled: go straight to building", zh: "方案已经确定，可以直接使用“开发并上线产品”" }],
    tested: { en: "We tested it together with the building skill. Claude made small websites from 14 ideas, and AI judges preferred the version made with the skills in all 30 comparisons, by 1.4 points out of 10 on average. That is less than the goal we had set. Apps have not been tested.", zh: "它与“开发并上线产品”一起测试。Claude 根据 14 个想法制作了小型网站，在 30 次对比中，AI 评委都认为使用 skill 的版本更好，平均高 1.4 分（满分 10 分），但没有达到我们事先设定的目标。目前还没有测试 App。" },
    lessons: ["build-your-own", "prompting", "frontend-backend"],
  },
  {
    slug: "product-build", icon: "rocket", plugin: "product-playbook", group: "make", stage: { en: "Make it", zh: "开发" }, art: "build-your-own",
    title: { en: "Build a product and put it online", zh: "开发并上线产品" },
    text: { en: "The agent plans the parts, builds them and checks them before launch. It also helps people find the finished product, through Google, AI answers and the App Store.", zh: "Agent 会规划产品的各个部分，完成开发，并在上线前逐项检查。上线后，它还可以改善产品在搜索引擎、AI 回答和 App Store 中的曝光。" },

    say: { en: "Make it, ready to launch", zh: "把它做出来，达到可以上线的程度" },
    asks: [{ en: "My site is online but nobody finds it", zh: "网站已经上线，但搜索不到" }, { en: "How do I get AI to mention my site?", zh: "怎样让 AI 在回答中引用我的网站？" }],
    start: { en: "Go to the folder of your product, start Claude Code and say what you want.", zh: "进入产品所在的文件夹，启动 Claude Code，说出你要做什么。" },
    good: [{ en: "You want a whole product, not one piece of code", zh: "需要开发一个完整的产品" }, { en: "You are about to launch and do not want to forget anything", zh: "即将上线，需要确认没有遗漏" }, { en: "Your product is online and too few people find it", zh: "产品已经上线，但用户较少" }],
    poor: [{ en: "You want to fix one bug or add one feature", zh: "只需要修复一个 bug 或添加一个功能" }, { en: "You only want to know what is missing: use “Check a product before launch”", zh: "只需要检查还缺什么，可以使用“上线前检查产品”" }],
    tested: { en: "We tested it together with the idea skill. Claude made small websites from 14 ideas, and AI judges preferred the version made with the skills in all 30 comparisons, by 1.4 points out of 10 on average. That is less than the goal we had set. Apps and services have not been tested, and neither have the newest rules on being found.", zh: "它与“把想法整理成可执行的方案”一起测试。Claude 根据 14 个想法制作了小型网站，在 30 次对比中，AI 评委都认为使用 skill 的版本更好，平均高 1.4 分（满分 10 分），但没有达到我们事先设定的目标。App、后台服务和新增的推广规则还没有测试。" },
    lessons: ["code-to-production", "frontend-backend", "subagents"],
  },
  {
    slug: "product-audit", icon: "checklist", plugin: "product-playbook", group: "make", stage: { en: "Before launch", zh: "上线前" }, art: "delegate-and-verify", trial: true,
    title: { en: "Check a product before launch", zh: "上线前检查产品" },
    text: { en: "The agent reads your project and tells you what is missing before launch, and where the same price, colour or text is written twice and no longer agrees. It changes nothing.", zh: "Agent 会检查你的项目，列出上线前缺少的内容，并找出在不同位置重复出现、但已经不一致的价格、颜色和文案。它不会修改任何文件。" },

    say: { en: "What is missing before I launch?", zh: "上线前还缺什么？" },
    asks: [{ en: "Do the website and the app say the same?", zh: "网站和 App 的内容一致吗？" }, { en: "Check how search engines see my site", zh: "检查搜索引擎能否正确读取我的网站" }],
    start: { en: "Go to the folder of your project, start Claude Code and ask.", zh: "进入项目所在的文件夹，启动 Claude Code，然后提问。" },
    good: [{ en: "You want a second look before you go public", zh: "公开发布前需要再检查一次" }, { en: "The website, the app and the server should agree", zh: "需要确认网站、App 和后台的内容一致" }],
    poor: [{ en: "You want a quick opinion: plain Claude did just as well in our test", zh: "只需要快速了解情况，在我们的测试中，直接问 Claude 的效果相同" }, { en: "You are looking for bugs in new code", zh: "需要在新写的代码中查找 bug" }],
    tested: { en: "Not yet. In one early test, Claude found all 14 problems on our list with the skill and without it. That is why it is marked as a trial.", zh: "目前没有发现它能提升效果。在早期的一次测试中，无论是否安装 skill，Claude 都找到了清单上的全部 14 个问题，因此它仍标为“试用版”。" },
    lessons: ["evals", "observability", "code-to-production"],
  },
  {
    slug: "product-setup", icon: "tool", plugin: "product-playbook", group: "make", stage: { en: "The first time", zh: "首次使用" }, art: "command-line",
    title: { en: "Get your computer ready", zh: "检查开发环境" },
    text: { en: "Making a product takes tools and accounts. The agent checks which ones work on your computer, says which ones you are missing, and connects a picture or video generator if you want one.", zh: "开发产品需要一些工具和账号。Agent 会检查你的电脑上有哪些可以使用、还缺少哪些，也可以帮你连接图片或视频生成工具。" },

    say: { en: "Is my computer ready?", zh: "我的电脑可以开始开发了吗？" },
    asks: [{ en: "Connect a picture generator", zh: "帮我连接一个图片生成工具" }, { en: "Why does this step fail?", zh: "这一步为什么失败？" }],
    start: { en: "Start Claude Code in your project and ask.", zh: "在项目里启动 Claude Code，然后提问。" },
    good: [{ en: "You are using the product skills for the first time", zh: "第一次使用这套产品 skill" }, { en: "You want the agent to make pictures or videos for your product", zh: "希望 agent 为产品生成图片或视频" }, { en: "A step failed because a tool or a login was missing", zh: "某个步骤因缺少工具或未登录而失败" }],
    poor: [{ en: "Your tools already work", zh: "所需工具都已经可以正常使用" }],
    tested: { en: "We have compared it only once, in the example above. One run cannot show how much it helps on average.", zh: "目前只有上面的一次对比，还不能说明它的平均效果。" },
    lessons: ["command-line", "cloud-and-local", "api-and-sdk"],
  },
  {
    slug: "humanizer-zh", icon: "text", group: "found", art: "prompting", by: { name: "ai-zixun", url: "https://github.com/ai-zixun/humanizer-zh", install: "npx skills add ai-zixun/humanizer-zh -g -a claude-code", elsewhere: { text: { en: "Name your agent at the end of the command. This one is for Codex.", zh: "把命令末尾换成你使用的 agent，下面以 Codex 为例。" }, code: "npx skills add ai-zixun/humanizer-zh -g -a codex" } },
    title: { en: "Make Chinese text sound less like AI", zh: "减少中文里的 AI 味" },
    text: { en: "It rewrites Chinese text that sounds like AI or like a translation, and keeps the facts. It scored highest of the six skills we compared.", zh: "改写带有 AI 痕迹或翻译腔的中文，同时保留事实。在我们比较的六个同类 skill 中，它的得分最高。" },
    say: { en: "Make this sound less like AI", zh: "去掉这段文字的 AI 味" },
    asks: [{ en: "Point out what sounds like AI, change nothing", zh: "只指出哪些地方像 AI 写的，不要修改" }, { en: "Polish this lightly and keep my tone", zh: "轻度润色，保留我的语气" }],
    start: { en: "Start Claude Code, ask, and paste your text.", zh: "启动 Claude Code，提出要求并粘贴文字。" },
    good: [{ en: "A Chinese draft is full of set phrases", zh: "中文草稿中套话较多" }, { en: "A translation into Chinese reads stiffly", zh: "译文读起来生硬" }, { en: "One message has to suit different readers", zh: "同一内容需要适应不同的读者" }],
    poor: [{ en: "The text is in English: blader/humanizer is made for that", zh: "英文文本，可以使用 blader/humanizer" }, { en: "It is a contract or legal text, where every word counts", zh: "合同或法律文本，措辞不宜改动" }, { en: "You want to get past an AI detector", zh: "希望绕过 AI 检测" }],
    tested: { en: "It scored 25.9 out of 30. Claude with one plain request and no skill scored 24.3, so for a short text you can also just ask. The judges were AI models, and there was one run with four texts.", zh: "它的得分是 25.9 分（满分 30 分），不使用 skill、直接提出要求时是 24.3 分。因此处理短文时，直接向 Claude 提出要求也可以。评委是 AI 模型，测试只进行了一次，共四段文字。" },
    lessons: ["prompting", "evals", "skills"],
  },
  {
    slug: "agent-reach", icon: "play", group: "found", art: "browser-and-computer-use", by: { name: "Panniantong", url: "https://github.com/Panniantong/Agent-Reach", install: 'claude "Install Agent Reach: https://raw.githubusercontent.com/Panniantong/Agent-Reach/main/docs/install.md"', elsewhere: { text: { en: "Send your agent this message. It reads the instructions and installs the tool.", zh: "把下面这句话发给你的 agent，它会阅读说明并完成安装。" }, code: "Install Agent Reach: https://raw.githubusercontent.com/Panniantong/Agent-Reach/main/docs/install.md" } },
    title: { en: "Let your agent read videos and social posts", zh: "让 agent 读取视频和社交平台" },
    text: { en: "Agents often cannot see what is in a video or a social post. This skill lets them search and read YouTube, Bilibili, Xiaohongshu, Reddit and more.", zh: "Agent 自带的工具常常读不到视频字幕和社交平台的帖子。安装后，它可以搜索和读取 YouTube、B 站、小红书、Reddit 等平台的内容。" },
    say: { en: "What does this video say?", zh: "这个视频讲了什么？" },
    asks: [{ en: "What do people on Reddit say about this app?", zh: "Reddit 上的用户怎么评价这个软件？" }, { en: "Find three Bilibili videos for beginners", zh: "在 B 站找三个适合初学者的视频" }],
    start: { en: "Start Claude Code, paste a link and ask.", zh: "启动 Claude Code，粘贴链接并提问。" },
    good: [{ en: "You want the main points of a long video", zh: "需要了解长视频的要点" }, { en: "You want to know what real users say", zh: "希望了解真实用户的评价" }, { en: "The agent opened a link and found no content", zh: "Agent 打开链接后读不到正文" }],
    poor: [{ en: "An ordinary article: the agent can read it already", zh: "普通网页文章，agent 可以直接读取" }, { en: "You want to post or reply", zh: "需要发帖或回复" }, { en: "You do not want a tool to use your signed-in accounts", zh: "不希望工具使用你已登录的账号" }],
    tested: { en: "We tried YouTube, V2EX and Bilibili on 2 January 2027, and all three worked. Sites change often, so any of them can stop working for a while. Some sites limit accounts that use automatic tools, so read their rules before you sign in.", zh: "我们在 2027 年 1 月 2 日测试了 YouTube、V2EX 和 B 站，三个平台都能正常使用。平台经常调整，个别功能可能暂时失效。有些平台会限制使用自动化工具的账号，登录前请先了解平台规则。" },
    lessons: ["tool-calling", "browser-and-computer-use", "permissions"],
  },
];
/** What each skill is, with the run that shows it. */
export const skills: Skill[] = base.map((s) => ({ ...s, ...skillCases[s.slug] }));
