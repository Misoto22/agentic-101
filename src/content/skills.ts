import type { IconName } from "@/components/icons";
import type { Text } from "./types";

/** One line of an answer, as the page draws it. */
export type SkillRow = {
  icon: IconName; text: Text; note?: Text;
  /** Where the answer points in the code. */
  code?: string;
  /** A size to compare, in percent of the longest bar, with its value in words. */
  bar?: { share: number; shown: Text };
  /** `gap` is something the answer left open, `out` was looked at and dropped. */
  state?: "gap" | "out" | "good";
  /** Six bullets of a resume with the scores the code gives them; the ones without a score are lost. */
  scores?: (number | null)[];
};
/** One answer to the question, shortened from what Claude wrote. Notes on what is missing are ours. */
export type SkillAnswer = { rows: SkillRow[]; end: Text; seconds: number; usd: number };
export type Skill = {
  /** The folder in plugins/agentic-101/skills. */
  slug: string; icon: IconName; tone: string;
  when: Text; title: Text; text: Text;
  /** What a reader can type after the command. */
  ask?: Text;
  /** The run that the page shows. */
  question: Text; on: { name: Text; url?: string; commit?: string };
  /** The one difference that can be counted. */
  count: { label: Text; before: string; after: string };
  before: SkillAnswer; after: SkillAnswer;
  changed: { title: Text; text: Text }[];
  /** What the plain answer did as well, or better. */
  fair: Text;
  lessons: string[];
};

/** Every answer comes from a real run on 30 December 2026: Claude Code with Opus 5.6, read-only, the same question once without and once with the skill. */
export const skills: Skill[] = [
  {
    slug: "research-similar", icon: "compass", tone: "text-model", when: { en: "Before you build", zh: "动手之前" },
    title: { en: "Find references worth reading", zh: "找到值得参考的项目" },
    text: { en: "Finds similar open source projects, checks that they are mature, and says which of their ideas your project needs now.", zh: "寻找同类开源项目，核实它们是否成熟，再判断你的项目现在需要借鉴哪些做法。" },
    ask: { en: "a support agent that remembers customers", zh: "能记住客户的客服 agent" },
    question: { en: "I want to build a support agent that remembers customers. Find a few similar open source projects and see how they do memory and the agent loop.", zh: "我想做一个能记住客户的客服 agent。帮我找几个同类的开源项目参考，看看它们的记忆和 agent 循环是怎么做的。" },
    on: { name: { en: "An empty folder", zh: "空文件夹" } },
    count: { label: { en: "Projects with their stars looked up", zh: "查过 star 数的项目" }, before: "0", after: "10" },
    before: {
      rows: [
        { icon: "folder", text: { en: "Parlant", zh: "Parlant" }, note: { en: "Stars not looked up", zh: "没有查 star 数" }, state: "gap" },
        { icon: "folder", text: { en: "Chatwoot", zh: "Chatwoot" }, note: { en: "Stars not looked up", zh: "没有查 star 数" }, state: "gap" },
        { icon: "folder", text: { en: "Mem0", zh: "Mem0" }, note: { en: "Stars not looked up", zh: "没有查 star 数" }, state: "gap" },
        { icon: "folder", text: { en: "Letta Code", zh: "Letta Code" }, note: { en: "Stars not looked up", zh: "没有查 star 数" }, state: "gap" },
        { icon: "folder", text: { en: "OpenAI's support demo", zh: "OpenAI 客服示例" }, note: { en: "A demo, listed with the rest", zh: "演示项目，和其他项目并列" }, state: "gap" },
      ],
      end: { en: "Five projects, chosen by what they do and by reading their code.", zh: "五个项目，依据是项目定位和源码。" }, seconds: 153.7, usd: 1.82,
    },
    after: {
      rows: [
        { icon: "folder", text: { en: "Mem0", zh: "Mem0" }, note: { en: "23 commits by 9 people in 90 days", zh: "近 90 天 9 人提交 23 次" }, bar: { share: 100, shown: { en: "71,155 stars", zh: "71,155 star" } }, state: "good" },
        { icon: "folder", text: { en: "Chatwoot", zh: "Chatwoot" }, note: { en: "500 commits by 26 people in 90 days", zh: "近 90 天 26 人提交 500 次" }, bar: { share: 59, shown: { en: "42,098 stars", zh: "42,098 star" } }, state: "good" },
        { icon: "folder", text: { en: "Graphiti", zh: "Graphiti" }, note: { en: "108 commits by 22 people in 90 days", zh: "近 90 天 22 人提交 108 次" }, bar: { share: 48, shown: { en: "34,042 stars", zh: "34,042 star" } }, state: "good" },
        { icon: "folder", text: { en: "Parlant", zh: "Parlant" }, note: { en: "139 commits by 7 people, 130 of them by one", zh: "近 90 天 7 人提交 139 次，其中 130 次来自同一人" }, bar: { share: 26, shown: { en: "18,425 stars", zh: "18,425 star" } }, state: "good" },
        { icon: "folder", text: { en: "Papercups", zh: "Papercups" }, note: { en: "Last push in February 2024", zh: "最后一次推送在 2024 年 2 月" }, state: "out" },
        { icon: "folder", text: { en: "OpenAI's support demo", zh: "OpenAI 客服示例" }, note: { en: "A demo project", zh: "只是演示项目" }, state: "out" },
      ],
      end: { en: "Four kept, six set aside, each with the reason.", zh: "留下四个，另外六个没有选，并写明原因。" }, seconds: 242.1, usd: 2.34,
    },
    changed: [
      { title: { en: "Maturity is checked", zh: "先核实是否成熟" }, text: { en: "Stars, age, recent commits, how many people make them, tests and downloads. A project that stopped in 2024 does not make the list.", zh: "核实 star 数、创建时间、近期提交、参与人数、测试和下载量。2024 年就停更的项目不会入选。" } },
      { title: { en: "The same questions for each project", zh: "用同一组问题对比" }, text: { en: "When does it write a memory? What happens when a fact changes? When does the loop stop? How does it know who is asking? The table has a column for your project too.", zh: "什么时候写记忆？事实变了怎么办？循环何时停止？怎么确认是本人？对比表里也有一列留给你的项目。" } },
      { title: { en: "It says what to leave out", zh: "说明哪些暂时不用做" }, text: { en: "Four things to do now, two for later with the sign to wait for, and one not needed: the knowledge graph.", zh: "四项现在做；两项以后再做，并写明时机；知识图谱暂时不需要。" } },
    ],
    fair: { en: "Both answers read the source code and found that Chatwoot writes notes about a customer that its customer-facing agent never reads. GitHub's search was blocked in both runs. The plain answer said that it had not checked stars; the skill found the numbers another way.", zh: "两份回答都读了源码，都发现 Chatwoot 会写客户笔记，但面向客户的 agent 并不读取。两次运行都不能使用 GitHub 的查询接口：不用 skill 的回答说明了没有核对 star 数，用 skill 的回答则通过其他途径查到了数字。" },
    lessons: ["memory", "agent-loop", "permissions", "choosing-tools"],
  },
  {
    slug: "study-repo", icon: "books", tone: "text-harness", when: { en: "When you learn", zh: "学习的时候" },
    title: { en: "Understand an open source project", zh: "读懂一个开源项目" },
    text: { en: "Follows one mechanism through the code with a single example. You guess first, then check yourself at the end.", zh: "用一个例子沿着代码讲清一个机制。先让你猜，最后再检查是否真的懂了。" },
    ask: { en: "how does it forget old memories?", zh: "它是怎么遗忘旧记忆的？" },
    question: { en: "How does it forget old memories?", zh: "它是怎么遗忘旧记忆的？" },
    on: { name: { en: "Mem0", zh: "Mem0" }, url: "https://github.com/mem0ai/mem0/tree/01e71093f862b7a76d83384433f7be3a955da06e", commit: "01e7109" },
    count: { label: { en: "Moments where you think or try something", zh: "让你思考或动手的环节" }, before: "0", after: "3" },
    before: {
      rows: [
        { icon: "check", text: { en: "The conclusion: it never forgets by itself", zh: "结论：它不会自动遗忘" } },
        { icon: "file", text: { en: "Four steps of adding a memory", zh: "写入记忆的四个步骤" } },
        { icon: "file", text: { en: "A table of four ways to make a memory disappear", zh: "一张表：让记忆消失的四种方式" } },
        { icon: "file", text: { en: "Which of two conflicting memories is found", zh: "新旧矛盾时会搜到哪一条" } },
        { icon: "file", text: { en: "Advice for your own code", zh: "使用建议" } },
      ],
      end: { en: "A correct explanation to read.", zh: "一份正确的说明，读完即止。" }, seconds: 28.9, usd: 0.67,
    },
    after: {
      rows: [
        { icon: "idea", text: { en: "Guess first: you lived in Perth, then moved to Sydney. What is left in the store?", zh: "先猜：以前住珀斯，今天搬到悉尼，库里会剩下什么？" }, state: "good" },
        { icon: "search", text: { en: "Find old memories about it", zh: "找出相关的旧记忆" }, code: "main.py:928" },
        { icon: "funnel", text: { en: "Skip only identical text", zh: "只跳过文字完全相同的" }, code: "main.py:1022" },
        { icon: "database", text: { en: "Store Sydney next to Perth", zh: "存入悉尼，珀斯仍然保留" }, code: "main.py:1057" },
        { icon: "terminal", text: { en: "Run it: Perth still wins, whatever the dates say", zh: "动手运行：改什么日期，珀斯都排在前面" }, note: { en: "Example scores: Perth 0.82, Sydney 0.78", zh: "示例分数：珀斯 0.82，悉尼 0.78" }, code: "scoring.py:118", state: "good" },
        { icon: "checklist", text: { en: "Check: what breaks if expired memories are removed after the top results are picked?", zh: "检查：如果先取前几条，再过滤过期记忆，会出什么问题？" }, state: "good" },
      ],
      end: { en: "The same conclusion, and a way to test that you understood it.", zh: "结论相同，还能检验自己是否真的懂了。" }, seconds: 70.2, usd: 1.18,
    },
    changed: [
      { title: { en: "One example from start to end", zh: "一个例子贯穿始终" }, text: { en: "The move from Perth to Sydney goes through six steps of the code, each with its file and line.", zh: "“从珀斯搬到悉尼”走完代码里的六个步骤，每一步都标明文件和行号。" } },
      { title: { en: "You take part", zh: "你要参与进来" }, text: { en: "A guess at the start, a small experiment that needs no API key, and a question at the end. We ran the experiment: it prints what the answer said it would.", zh: "开头先猜，中间有一个不需要 API key 的小实验，最后再回答一个问题。我们运行了这个实验，结果和回答里写的一致。" } },
      { title: { en: "Old code is marked as old", zh: "标明哪些是旧代码" }, text: { en: "Of four things that look like forgetting, it says which are in use, which only raise an error and which are left over from an earlier version.", zh: "四种看似“遗忘”的机制中，哪些在用、哪些只会报错、哪些是旧版本留下的，都写清楚了。" } },
    ],
    fair: { en: "The plain answer reached the same conclusion in less than half the time. If you only need the fact, ask without the skill.", zh: "不用 skill 也得到了相同的结论，用时不到一半。如果只想知道结论，直接问就够了。" },
    lessons: ["forgetting", "memory", "rag"],
  },
  {
    slug: "review-project", icon: "map", tone: "text-tool", when: { en: "When you take stock", zh: "梳理现状时" },
    title: { en: "See what AI your project uses", zh: "看清项目用了哪些 AI" },
    text: { en: "Lists the AI parts of a project, where each one is in the code and whether it is in use, and follows one request through them.", zh: "列出项目里的 AI 部件、所在的代码位置和是否在用，并跟着一次请求走完全程。" },
    question: { en: "Summarise which AI techniques this project uses.", zh: "总结一下这个项目用了哪些 AI 技术。" },
    on: { name: { en: "Resume Matcher", zh: "Resume Matcher" }, url: "https://github.com/srbhr/Resume-Matcher/tree/b88adf3237e597e698c256551a722a34cc00e77d", commit: "b88adf3" },
    count: { label: { en: "References to an exact line of code", zh: "标到具体行的代码位置" }, before: "0", after: "19" },
    before: {
      rows: [
        { icon: "plug", text: { en: "Model access through LiteLLM", zh: "用 LiteLLM 接入各家模型" }, note: { en: "File named, no line", zh: "写了文件名，没有行号" } },
        { icon: "text", text: { en: "Seven features that call a model", zh: "七项调用模型的功能" } },
        { icon: "shield", text: { en: "Checks against invented facts", zh: "防编造的检查" } },
        { icon: "tool", text: { en: "An MCP server for other agents", zh: "供其他 agent 使用的 MCP 服务" }, note: { en: "Folder named", zh: "写了文件夹名" } },
        { icon: "flask", text: { en: "Evals, one kind judged by a model", zh: "评测，其中一种由模型打分" }, note: { en: "Folder named", zh: "写了文件夹名" } },
      ],
      end: { en: "A good overview of what the project can do.", zh: "一份清楚的功能概览。" }, seconds: 30.7, usd: 0.53,
    },
    after: {
      rows: [
        { icon: "plug", text: { en: "Model calls", zh: "模型调用" }, note: { en: "In use", zh: "使用中" }, code: "llm.py:604", state: "good" },
        { icon: "text", text: { en: "Prompts, four strengths of rewriting", zh: "提示词，四种改写强度" }, note: { en: "In use", zh: "使用中" }, code: "templates.py:566", state: "good" },
        { icon: "shield", text: { en: "Every edit is checked by code", zh: "每条修改都由代码检查" }, note: { en: "In use", zh: "使用中" }, code: "improver.py:409", state: "good" },
        { icon: "tool", text: { en: "MCP server with 27 tools", zh: "MCP 服务，27 个工具" }, note: { en: "Optional, for other agents", zh: "可选，供外部 agent 使用" }, code: "server.py:69", state: "good" },
        { icon: "flask", text: { en: "Evals, with a model as judge", zh: "评测，由模型打分" }, note: { en: "Built, off by default", zh: "已实现，默认关闭" }, code: "test_tailoring_eval.py:59", state: "good" },
        { icon: "search", text: { en: "RAG, memory, its own agent loop", zh: "RAG、记忆、自己的 agent 循环" }, note: { en: "Searched for twice, not found", zh: "换词搜索两轮，没有找到" }, state: "out" },
      ],
      end: { en: "A map you can check: open the line and look.", zh: "一张可以核对的地图：打开那一行就能看到。" }, seconds: 77.8, usd: 1.6,
    },
    changed: [
      { title: { en: "It names the kind of system", zh: "说清系统类型" }, text: { en: "Code decides every step and the model only returns text, so this is a fixed workflow and not an agent.", zh: "每一步由代码决定，模型只返回文本，所以它是固定工作流，不是 agent。" } },
      { title: { en: "One request, seven stops", zh: "跟着一次请求走七步" }, text: { en: "From the button in the browser to the last fact check, each stop with its line of code.", zh: "从前端发起请求到最后的事实检查，每一步都标明代码位置。" } },
      { title: { en: "It says what it did not check", zh: "写明没有检查的部分" }, text: { en: "Cover letters and parsing were only located, not read closely. Nothing was run, so it does not judge the quality of the output.", zh: "求职信和简历解析只确认了位置，没有细读。项目没有运行，所以不评价生成质量。" } },
    ],
    fair: { en: "The plain answer is quicker to read and covers the features better. Both noticed that the match score is worked out by fixed rules and not by a model.", zh: "不用 skill 的回答读起来更快，功能也介绍得更全。两份回答都指出：匹配分数由固定规则计算，并不是 AI 打的。" },
    lessons: ["model-vs-harness", "anatomy-of-a-harness", "mcp", "evals"],
  },
  {
    slug: "improve-project", icon: "stairs", tone: "text-human", when: { en: "When you improve", zh: "改进项目时" },
    title: { en: "Decide what to improve first", zh: "决定先改进什么" },
    text: { en: "At most five suggestions in order. Each says what goes wrong today, the first step, and how to tell that it worked.", zh: "最多五条建议，按价值排序。每条都写明现在会出什么错、第一步做什么、怎样验证有效。" },
    question: { en: "What could be improved in the AI part of this project?", zh: "这个项目的 AI 部分有什么可以改进的？" },
    on: { name: { en: "Resume Matcher", zh: "Resume Matcher" }, url: "https://github.com/srbhr/Resume-Matcher/tree/b88adf3237e597e698c256551a722a34cc00e77d", commit: "b88adf3" },
    count: { label: { en: "Suggestions that say how to test the change", zh: "写明怎么验证的建议" }, before: "1/9", after: "5/5" },
    before: {
      rows: [
        { icon: "flag", text: { en: "Third of nine suggestions", zh: "九条建议中的第三条" } },
        { icon: "warning", text: { en: "A bullet the model forgets to score counts as 0 and may be deleted first", zh: "模型漏评的要点记 0 分，可能被优先删掉" }, code: "bullet_scoring.py:163" },
        { icon: "tool", text: { en: "Score the missing ones again, or fall back to keyword scores", zh: "补评缺失的要点，仍缺的用关键词分数" } },
        { icon: "checklist", text: { en: "How to test it", zh: "怎么验证" }, note: { en: "Not mentioned", zh: "没有写" }, state: "gap" },
      ],
      end: { en: "A sound finding, one of nine to choose from.", zh: "发现是对的，但要自己从九条里挑。" }, seconds: 64.4, usd: 1.17,
    },
    after: {
      rows: [
        { icon: "flag", text: { en: "First of five, because real experience is lost and nobody sees it", zh: "五条中的第一条，因为真实经历会丢失，而且界面上看不出来" }, state: "good" },
        { icon: "warning", text: { en: "Six bullets, keep three, and the model forgets two", zh: "六条要点留三条，模型漏评了前两条" }, note: { en: "The four scores are examples", zh: "其余四个分数为示意" }, scores: [null, null, 82, 74, 61, 40], code: "bullet_selector.py:104" },
        { icon: "tool", text: { en: "First step: use the keyword scores that already exist, and add a warning", zh: "第一步：用现成的关键词分数补上，并加一条警告" }, state: "good" },
        { icon: "checklist", text: { en: "Test: the model skips a bullet, and its score must not be 0", zh: "验证：让模型漏评一条，断言它不是 0 分" }, state: "good" },
        { icon: "scales", text: { en: "Small change. Risk: the two scores use different scales", zh: "工作量小。风险：两种分数的尺度不同" }, state: "good" },
      ],
      end: { en: "The same finding, ready to work on.", zh: "同一个发现，可以直接动手。" }, seconds: 118.5, usd: 1.89,
    },
    changed: [
      { title: { en: "It shows who gets hurt", zh: "说清对用户的影响" }, text: { en: "The finding is followed to the end: the bullets are removed, the result looks normal, and the user sees only how many were kept.", zh: "顺着问题追到底：要点被删，结果显示正常，用户只能看到保留了几条。" } },
      { title: { en: "Fewer, in order", zh: "更少，而且有顺序" }, text: { en: "Five suggestions with a reason for the first, so you do not have to rank nine yourself.", zh: "只有五条，并说明为什么第一条排最前，不用自己给九条排序。" } },
      { title: { en: "It says what to leave alone", zh: "指出哪些不用改" }, text: { en: "Three choices should stay. One example: logs leave out resume text on purpose, to protect privacy.", zh: "有三处建议保持现状。例如日志不记录简历正文，是为了保护隐私。" } },
    ],
    fair: { en: "The plain answer listed more, and one of its points is missing from the other: keywords are matched letter by letter, so “C” also matches “C++”. It is worth reading both when you plan a larger change.", zh: "不用 skill 的回答列得更多，其中一条是用 skill 时没有提到的：关键词按字面匹配，“C”会命中“C++”。如果要做较大的改动，两种回答都值得看。" },
    lessons: ["evals", "observability", "cost-and-latency"],
  },
  {
    slug: "write-resume", icon: "file", tone: "text-data", when: { en: "When you apply", zh: "求职的时候" },
    title: { en: "Put the project on your resume", zh: "把项目写进简历" },
    text: { en: "Writes only what the code supports or you confirm, shows the proof for each line, and prepares you for questions about it.", zh: "只写代码能证明或你确认过的内容，为每一条附上依据，并准备好面试官可能追问的问题。" },
    ask: { en: "AI engineer", zh: "AI engineer" },
    question: { en: "Put this project on my resume. I am applying for AI engineer roles.", zh: "帮我把这个项目写进简历，目标岗位是 AI engineer。" },
    on: { name: { en: "This website", zh: "本网站" }, url: "https://github.com/Misoto22/agentic-101/tree/d594cf11d0de5667b022c624e4306562b2690a43", commit: "d594cf1" },
    count: { label: { en: "Resume lines with the code that proves them", zh: "附有代码依据的简历条目" }, before: "0/5", after: "4/4" },
    before: {
      rows: [
        { icon: "file", text: { en: "Built BM25 ranking for search in English and Chinese, without a vector database", zh: "为中英文检索实现 BM25 排序，无需向量数据库" } },
        { icon: "code", text: { en: "Where the code is", zh: "代码在哪里" }, note: { en: "File named, no line", zh: "只提到文件名" }, state: "gap" },
        { icon: "user", text: { en: "Did you do this yourself?", zh: "是你自己做的吗？" }, note: { en: "“Remove what you cannot explain”", zh: "“讲不清的条目就删掉”" } },
        { icon: "chats", text: { en: "What an interviewer may ask", zh: "面试官会问什么" }, note: { en: "Not mentioned", zh: "没有写" }, state: "gap" },
      ],
      end: { en: "Five lines ready to paste, in Chinese and English.", zh: "五条可以直接粘贴的内容，中英文都有。" }, seconds: 54.3, usd: 0.64,
    },
    after: {
      rows: [
        { icon: "file", text: { en: "Built BM25 search for English and Chinese; the site and the MCP tools share the same ranking", zh: "实现中英文 BM25 检索，网站搜索与 MCP 工具共用排序逻辑" } },
        { icon: "code", text: { en: "Proof in the code", zh: "代码依据" }, code: "src/lib/search.ts:13", state: "good" },
        { icon: "user", text: { en: "Asks you: which parts did you design or write yourself?", zh: "问你：哪些部分是你自己设计或编写的？" }, state: "good" },
        { icon: "chats", text: { en: "Be ready for: why no embeddings? When is BM25 not enough?", zh: "准备回答：为什么不用 embedding？什么时候 BM25 不够用？" }, state: "good" },
        { icon: "wrong", text: { en: "“RAG system”", zh: "“RAG 系统”" }, note: { en: "Left out: no model answers from the results", zh: "没有写：检索结果没有交给模型生成答案" }, state: "out" },
      ],
      end: { en: "Four lines, each with something to back it up.", zh: "四条内容，每条都有依据。" }, seconds: 60.3, usd: 0.66,
    },
    changed: [
      { title: { en: "Every line has its proof", zh: "每条都有依据" }, text: { en: "A table links each claim to its file and line, so you can read the code again before the interview.", zh: "一张表把每条内容对应到文件和行号，面试前可以重新读一遍代码。" } },
      { title: { en: "It asks before it claims", zh: "先问你，再下结论" }, text: { en: "Code shows that a feature exists, not who built it. Five questions cover your part, the dates, the users and real test results.", zh: "代码只能证明功能存在，不能证明是谁做的。五个问题涵盖你的分工、时间、用户和真实运行结果。" } },
      { title: { en: "It prepares the interview", zh: "顺便准备面试" }, text: { en: "Likely questions for each line, with the code to look at and the lesson to review.", zh: "列出每条内容可能被追问的问题，附上该看的代码和该复习的课程。" } },
    ],
    fair: { en: "Both answers warned against calling this a RAG system and named evals as the biggest gap. The plain answer also gave an English version straight away.", zh: "两份回答都提醒不要写成“RAG 系统”，也都指出最大的短板是评测。不用 skill 的回答还直接给出了英文版。" },
    lessons: ["build-your-own", "evals", "rag"],
  },
];
