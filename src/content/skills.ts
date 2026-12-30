import { customerMemory, type Demo, jobsToday, sentOut } from "./skill-demos.ts";
import type { Text } from "./types";

type Range = [low: number, high: number];
export type Skill = {
  /** The folder in plugins/agentic-101/skills. */
  slug: string;
  /** One of the course illustrations. */
  art: string;
  title: Text; text: Text;
  /** What the reader hands over. */
  give: Text;
  /** What came back in the run on the page, in one line each. */
  without: Text; with: Text;
  /** What a reader can type after the command. */
  ask?: Text;
  /** The run that the page shows. */
  question: Text; on: { name: Text; url?: string };
  /** The start of what Claude answered without the skill, and our remark on it. */
  plain: { text: Text; note: Text };
  demo: Demo;
  points: { title: Text; text: Text }[];
  /** Blind comparisons on questions that the skill had never met. Times and prices run from the lowest to the highest, without and with it. */
  score: { wins: number; of: number; verdict: Text; seconds: [Range, Range]; usd: [Range, Range] };
  /** When it is better to ask without it. */
  limits: Text;
  lessons: string[];
};

/** Every answer comes from a real run on 30 December 2026: Claude Code with Opus 5.6, the same question without and with the skill. */
export const skills: Skill[] = [
  {
    slug: "explain-project", art: "anatomy-of-a-harness",
    title: { en: "See how any AI project works", zh: "看懂 AI 项目怎么工作" },
    text: { en: "What the project does with your data, what the AI decides, what fixed rules decide, and what people get wrong about it. You follow one example from start to end, and you need no code for it.", zh: "项目怎么处理你的内容，哪些事由 AI 决定，哪些由固定规则决定，哪里最容易误会。它用一个例子从头讲到尾，不懂代码也能看懂。" },
    give: { en: "A project folder, yours or one you downloaded, and what you want to understand", zh: "一个项目文件夹（自己的，或者下载的开源项目），和你想弄懂的问题" },
    without: { en: "A short and complete list of who may receive your files", zh: "一份简短、齐全的清单：哪些公司可能收到你的文件" },
    with: { en: "One contract followed all the way, and the surprise that it is sent again with every question", zh: "跟着一份合同走完全程，发现每问一句，它都会被再发一次" },
    ask: { en: "I upload our company files. Who gets to see them?", zh: "我把公司文件传上去，会发给别人吗？" },
    question: { en: "If I upload our company files, what happens to them? Are they sent to anyone else?", zh: "我把公司文件传上去，它会怎么处理？会发给别人吗？" }, on: { name: { en: "AnythingLLM, open source", zh: "AnythingLLM（开源项目）" }, url: "https://github.com/Mintplex-Labs/anything-llm" },
    plain: {
      text: {
        en: "Whether they are sent to others depends on which AI model the system uses. This project is AnythingLLM. Reading and storing files happens on the server that runs it. When you ask a question, the relevant content goes to the model that is set up. If that is a cloud service such as OpenAI, the content reaches that company.\n\nAfter the upload:\n1. Text: the server reads the text of the file. The original is deleted afterwards, but the full text is saved on the server as an unencrypted file.\n2. Index: when added to a workspace, the text is cut into small pieces and stored in a database on the same machine.\n3. Questions: the system sends the best matching pieces with your question. A document dropped into the chat, or a “pinned” one, is sent in full.",
        zh: "会不会发给别人，取决于这套系统接的是哪家 AI 模型。这个项目是 AnythingLLM。文件的解析和存储默认都在运行它的那台服务器上完成。但你提问时，相关的文件内容会发给所配置的模型；如果接的是 OpenAI 之类的云端服务，内容就到了那家公司。\n\n上传后的处理：\n1. 提取文字：服务器读出文件里的文字。原文件处理后即删除，但提取出的全文会以未加密的 JSON 文件保存在服务器上。\n2. 建索引：加入工作区时，文字会被切成小段，存进本机数据库。\n3. 提问：系统把最相关的几段连同问题发给 AI 模型。直接拖进聊天框或被“固定”的文档，会发送全文，而不只是几段。",
      },
      note: { en: "The start of the answer, shortened. It is correct, shorter, and lists more places where data can go. It does not say that the file is sent again with every question.", zh: "节选自回答开头，有删节。内容正确，更短，列出的去向也更全。这一段没有说，文件会随着每次提问再发一次。" },
    },
    demo: sentOut,
    points: [
      { title: { en: "One example from start to end", zh: "一个例子讲到底" }, text: { en: "Lin and one contract go through every step. You see at which moment the text leaves the company.", zh: "小林和一份合同走完每一步，你能看到文字是在哪一刻离开公司的。" } },
      { title: { en: "What people get wrong", zh: "最容易误会的地方" }, text: { en: "It looks for what surprises people. Here: the file label disappears, but the file is still attached.", zh: "它专门找出乎意料的地方。这个例子里，文件标签不见了，文件其实还挂着。" } },
      { title: { en: "What you can do about it", zh: "告诉你该怎么做" }, text: { en: "The answer names the menu where you check or change a setting, and has a sentence for your colleagues.", zh: "回答会写明在哪个菜单里查看和修改，还有一句能直接转告同事的话。" } },
    ],
    score: { wins: 23, of: 27, verdict: { en: "With Opus 5.6 it was better on four of five questions, mostly slightly. With Sonnet 5.6 it was clearly better on both questions we tried: 18 of 18. With Opus it lost when someone had to present a whole project the next day: it followed one example and left out other parts.", zh: "用 Opus 5.6 时，五道题里四道更好，多数只是稍好。用 Sonnet 5.6 时，测的两道题都“明显更好”，18 次盲评全赢。Opus 上“明天要给同事讲整个项目”那题输了：它只讲了一条主线，漏了别的部分。" }, seconds: [[13, 104], [28, 167]], usd: [[0.15, 1.47], [0.27, 2.7]] },
    limits: { en: "If you want a quick answer, a review of the code, or an overview of every part, ask without the skill. That answer is shorter and comes faster.", zh: "想快速得到答案、检查代码，或者要一份面面俱到的介绍，不用 skill 更合适：回答更短，也更快。" },
    lessons: ["anatomy-of-a-harness", "rag", "cloud-and-local"],
  },
  {
    slug: "match-jobs", art: "delegate-and-verify",
    title: { en: "Find open AI jobs that fit your project", zh: "用你的项目找在招的 AI 岗位" },
    text: { en: "It reads what your project proves, finds AI jobs that are open today in Australia, mainland China or Hong Kong, and writes the resume entry for the best one. Then it names the one thing to build next.", zh: "它先看你的项目能证明什么，再找澳洲、中国大陆或中国香港今天还在招的 AI 岗位，为最合适的那个写好简历条目，最后告诉你接下来最该做哪一件事。" },
    give: { en: "Your project, and the kind of job and city you want", zh: "你的项目，和想找的岗位、城市" },
    without: { en: "Honest advice not to list the project yet, and a plan for what to build", zh: "一条诚实的建议：先别写进简历，外加一份改进计划" },
    with: { en: "Three jobs open that day, which to apply for first, and the resume entry for it", zh: "三个当天在招的岗位，先投哪个，以及对应的简历条目" },
    ask: { en: "AI engineer in Sydney", zh: "香港的 AI 应用开发岗位" },
    question: { en: "I built this project. I’m applying for AI engineer jobs in Sydney. What should I put on my resume, and what should I build next?", zh: "这是我做的项目。我在投悉尼的 AI engineer 岗位。简历上该写什么？接下来该做什么？" }, on: { name: { en: "The 100-line agent from this course", zh: "本课程里的 100 行 agent" }, url: "https://github.com/Misoto22/agentic-101/tree/main/examples/cart-agent" },
    plain: {
      text: {
        en: "Don’t list this project on your resume as it stands. The README calls it “the finished code of the lesson Build your own harness”. The repo has one commit, and I can’t see anything in it that’s yours. An interviewer who opens it will see that quickly, and claiming you built it could cost you the interview.\n\nIt’s still a good base to build on. Sydney ads often ask for agents, RAG, evaluation, observability and guardrails.\n\nWhat to build next: an eval system for this agent\n1. Tasks: collect 20–30 real bugs from small open-source Python repos.\n2. Sandbox: run each task in a container without network access.\n3. Traces: log every step, tool call, token count, cost and stop reason.\n4. Scoring: run each task several times.\n5. Experiments: change one thing at a time.\n6. CI gate: run a small subset on each change.",
        zh: "这个项目目前不要写进简历。README 写明它是课程“编写自己的 harness”的成品代码，仓库只有一次提交，看不出哪些是你做的。面试官打开就会发现，说成自己做的可能会丢掉面试。\n\n它仍然是很好的基础。悉尼的招聘常要求 agent、RAG、评测、可观测性和安全护栏。\n\n接下来做什么：给这个 agent 做一套评测系统\n1. 任务：从小型开源 Python 项目收集 20 到 30 个真实 bug。\n2. 沙盒：每个任务在没有网络的容器里运行。\n3. 记录：记下每一步、工具调用、token、费用和停止原因。\n4. 打分：每个任务跑几次。\n5. 实验：一次只改一处。\n6. CI 关卡：每次改动都跑一小部分。",
      },
      note: { en: "Shortened. The judges found this answer more direct about whose code it is. It names no job to apply for. It was made earlier, with fewer tools allowed than the answer with the skill.", zh: "有删节，原文是英文。评委认为它在“代码是谁写的”这一点上说得更直接，但没有给出可以投的岗位。这份回答跑得更早，当时允许用的工具也比用 skill 的那份少。" },
    },
    demo: jobsToday,
    points: [
      { title: { en: "Jobs that are really open", zh: "确实还在招的岗位" }, text: { en: "It opens each job page on the day you ask, and says so when it could not confirm one.", zh: "你提问的当天，它会逐个打开招聘页面。确认不了的，会直接说明。" } },
      { title: { en: "Text you can use tonight", zh: "今晚就能用的文字" }, text: { en: "A finished resume entry and two sentences for the application, with only what the code can back up. Check that every line is your own work.", zh: "写好的简历条目和两句申请开头，只写代码能证明的内容。每一行是不是你自己做的，还要你来核对。" } },
      { title: { en: "One thing to build, and hard questions", zh: "只补一件事，再准备追问" }, text: { en: "The gap that most of these jobs share, and three questions an interviewer will ask, the weakest spot included.", zh: "找出这些岗位共同要求、你却还缺的那一项，再列出面试官会问的三个问题，包括最薄弱的地方。" } },
    ],
    score: { wins: 24, of: 24, verdict: { en: "Better every time, clearly on one of four questions and slightly on the other three. With Sonnet 5.6 and Haiku 5.5 it was not reliable: Sonnet once stopped before it wrote the answer.", zh: "每次都更好：四道题里一道“明显更好”，三道“稍好”。用 Sonnet 5.6 和 Haiku 5.5 时不够稳定，Sonnet 有一次没写完答案就停了。" }, seconds: [[20, 65], [167, 414]], usd: [[0.14, 0.34], [0.66, 1.31]] },
    limits: { en: "For general career advice, ask without the skill. That is good too, and takes under a minute. With the skill it takes three to seven minutes. It never applies for you.", zh: "只想听一般的求职建议，不用 skill 也很好，不到一分钟就有回答。用 skill 要三到七分钟。它不会替你投递。" },
    lessons: ["build-your-own", "evals", "observability"],
  },
  {
    slug: "compare-projects", art: "choosing-tools",
    title: { en: "See how mature projects solve it", zh: "看成熟项目怎么解决同一个问题" },
    text: { en: "Before you build memory, approvals or teamwork between AIs, it reads the code of three well-known projects, plays the same case through each, and says which way suits you.", zh: "做记忆、审批或多个 AI 分工之前，它先读三个知名项目的代码，让同一个例子在每个项目里走一遍，再告诉你哪种做法适合你。" },
    give: { en: "The part you want to build, and what your product does", zh: "你想做的那一部分，和你的产品是做什么的" },
    without: { en: "A good overview of four known approaches, and which one to take", zh: "一份不错的概览：四种常见做法，建议选哪种" },
    with: { en: "What three real projects do with the same customer, and where their memory fails", zh: "同一位顾客在三个真实项目里会怎样，它们的记忆又在哪里失灵" },
    ask: { en: "how should my support AI remember customers?", zh: "客服 AI 怎么记住老顾客的偏好？" },
    question: { en: "My support AI should remember what regular customers like. How do mature projects do it, and what should I choose?", zh: "我想让客服 AI 记住老顾客的偏好。成熟的项目是怎么做的？我该选哪种？" }, on: { name: { en: "Chatwoot, LibreChat and Mem0, chosen by the skill", zh: "Chatwoot、LibreChat 和 Mem0（由 skill 选出）" } },
    plain: {
      text: {
        en: "Choose a structured customer profile: one record with fixed fields for each customer, in your own database. Put it into the prompt when a conversation starts, and update it afterwards. Leave vector databases, Mem0 and knowledge graphs for later.\n\nFour ways that mature projects use:\n\n• Fixed profile (LangGraph): one document per person. Simple, easy to check and change. Errors creep in as it grows.\n• Facts and search (Mem0, LangGraph): the AI takes single facts from conversations and searches them later. Holds a lot, may miss or repeat things.\n• The agent manages it (Letta, the memory tool of Claude): flexible, but the model decides what to keep.\n• Knowledge graph over time (Zep, Graphiti): knows what was true when. The most complex.",
        zh: "建议选“结构化顾客档案”：每位顾客在你自己的数据库里有一份字段固定的偏好档案，会话开始时整份放进 prompt，会话结束后再异步更新。先不要上向量库、Mem0 或知识图谱。\n\n成熟项目的四种做法：\n\n• 固定档案（LangGraph 的 profile 模式）：每人一份持续更新的文档。简单，可查可改；档案变大后容易出错。\n• 事实集合 + 检索（Mem0、LangGraph）：用 LLM 抽取一条条事实，用时再搜索。能容纳大量信息，可能漏检或重复。\n• agent 自己管理（Letta、Claude 的 memory tool）：灵活，但记什么由模型决定。\n• 时序知识图谱（Zep / Graphiti）：能回答“以前是什么，何时变的”，也最复杂。",
      },
      note: { en: "The start of the answer, shortened. The advice is nearly the same, and it came much faster.", zh: "节选自回答开头，有删节。结论几乎一样，而且快得多。" },
    },
    demo: customerMemory,
    points: [
      { title: { en: "Only projects that deserve it", zh: "只看值得参考的项目" }, text: { en: "At least 1,000 stars, with work still going on. In our scored tests every project it named was mature, and the stars and dates were right.", zh: "至少 1,000 star，而且仍在更新。正式测试里，它点名的项目都是成熟项目，star 数和日期也都对。" } },
      { title: { en: "The code, not the promise", zh: "看代码，不看宣传" }, text: { en: "Here it found a support product whose AI writes notes about customers that the AI answering them does not get by default.", zh: "这次它发现：有个客服产品会让 AI 记下顾客的备注，但回答顾客的那个 AI 默认拿不到。" } },
      { title: { en: "A choice for your size", zh: "按你现在的规模来选" }, text: { en: "Which way to take now, how to start, how to check that it works, and when to change to another.", zh: "现在该用哪种、怎么开始、怎么检查有没有效，以及什么时候该换另一种。" } },
    ],
    score: { wins: 10, of: 12, verdict: { en: "With Opus 5.6 it was better on three of four questions, always slightly. With Haiku 5.5 it won 18 of 18 on two questions, mainly because Haiku looks at no project without it. With Opus it lost to a shorter answer that suited the tools of that project better. The example above comes from practice, not from these questions.", zh: "用 Opus 5.6 时，四道题里三道更好，都只是稍好。用 Haiku 5.5 时，两道题 18 次盲评全赢，主要因为不用 skill 时它根本不去看别的项目。Opus 上输的那题，对方更短，推荐的工具也更适合那个项目。上面的例子来自练习，不在这四道题里。" }, seconds: [[36, 68], [286, 361]], usd: [[0.22, 1.04], [2.11, 3]] },
    limits: { en: "For a first overview, ask without the skill: the advice is often similar and takes about a minute. Use the skill before a decision that is costly to change. It takes five to six minutes. Test any code it proposes before you use it.", zh: "只想先了解有哪些做法，不用 skill 就够了：建议常常差不多，一分钟左右就有。要做一个以后很难改的决定时再用它，一次要五到六分钟。它给的代码要先测试再用。" },
    lessons: ["choosing-tools", "memory", "forgetting"],
  },
];
