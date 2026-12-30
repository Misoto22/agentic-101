import { type Demo, sentOut } from "./skill-demos.ts";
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
    score: { wins: 23, of: 27, verdict: { en: "With Opus 5.6 it was better on four of five questions, mostly slightly. With Sonnet 5.6 it was clearly better on both questions we tried: 18 of 18. With Haiku 5.5 it made more wrong statements than without. With Opus it lost when someone had to present a whole project the next day: it followed one example and left out other parts.", zh: "用 Opus 5.6 时，五道题里四道更好，多数只是稍好。用 Sonnet 5.6 时，测的两道题都“明显更好”，18 次盲评全赢。用 Haiku 5.5 时，说错的事实反而更多。Opus 上“明天要给同事讲整个项目”那题输了：它只讲了一条主线，漏了别的部分。" }, seconds: [[13, 104], [28, 167]], usd: [[0.15, 1.47], [0.27, 2.7]] },
    limits: { en: "If you want a quick answer, a review of the code, or an overview of every part, ask without the skill. That answer is shorter and comes faster.", zh: "想快速得到答案、检查代码，或者要一份面面俱到的介绍，不用 skill 更合适：回答更短，也更快。" },
    lessons: ["anatomy-of-a-harness", "rag", "cloud-and-local"],
  },
];
