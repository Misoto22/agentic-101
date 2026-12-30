import { type Demo, sentOut } from "./skill-demos.ts";
import type { Text } from "./types";

type Range = [low: number, high: number];
/** One of the two answers on the page: sentences from a real run, and what the reader knows after it. */
type Answer = { quotes: Text[]; result: Text };
export type Skill = {
  /** The folder in plugins/agentic-101/skills. */
  slug: string;
  /** One of the course illustrations. */
  art: string;
  title: Text; text: Text;
  /** What a reader does with it: open, ask, read. */
  steps: { open: { title: Text; text: Text; items: Text[] }; ask: { title: Text; text: Text; items: Text[] }; read: { title: Text; text: Text; answer: Text } };
  /** The run on the page. `story` says who asks and why, for someone who has never heard of the project. */
  example: { story: Text; project: { name: string; url: string }; question: Text; plain: Answer; made: Answer; fair: Text; page: Text };
  demo: Demo;
  good: Text[]; poor: Text[];
  /** Blind comparisons on questions that the skill had never met. Times and prices run from the lowest to the highest, without and with it. */
  score: { wins: number; of: number; verdict: Text; seconds: [Range, Range]; usd: [Range, Range] };
  lessons: string[];
};

/** Every answer comes from a real run on 30 December 2026: Claude Code with Opus 5.6, the same question without and with the skill. */
export const skills: Skill[] = [
  {
    slug: "explain-project", art: "anatomy-of-a-harness",
    title: { en: "Let Claude explain an AI app to you", zh: "让 Claude 给你讲懂一个 AI 软件" },
    text: { en: "You want to know how an AI app works, but you cannot read code. With this free skill, Claude Code on your computer reads the code for you, answers your questions, and explains with an example from everyday life.", zh: "想知道一个 AI 软件怎么工作，自己又看不懂代码？装上这个免费的 skill，你电脑上的 Claude Code 就会替你读代码，回答你的问题，用生活里的例子讲给你听。" },
    steps: {
      open: { title: { en: "Open the app’s code", zh: "打开软件的代码" }, text: { en: "Many AI apps publish their code on GitHub. Download it and open the folder in Claude Code.", zh: "很多 AI 软件的代码在 GitHub 上公开。下载到电脑，用 Claude Code 打开那个文件夹。" }, items: [{ en: "A chat tool for company files", zh: "能问公司文件的聊天工具" }, { en: "A coding assistant", zh: "写代码的助手" }, { en: "An app your company built", zh: "公司自己做的软件" }] },
      ask: { title: { en: "Ask what you want to know", zh: "问你想知道的" }, text: { en: "In your own words. You need no technical terms.", zh: "用平常的话就行，不需要专业词。" }, items: [{ en: "Who gets to see the files I upload?", zh: "我传上去的文件，谁能看到？" }, { en: "How does it remember what I said?", zh: "它怎么记住我说过的话？" }, { en: "When does it stop by itself?", zh: "它什么时候会自己停下来？" }] },
      read: { title: { en: "Get an explanation you can follow", zh: "得到看得懂的讲解" }, text: { en: "One example from start to end, what people often get wrong, and what to do about it.", zh: "一个从头讲到尾的例子，容易误会的地方，以及你该怎么做。" }, answer: { en: "Uploading does not send your files to anyone. Asking a question does.", zh: "上传本身不会把文件发给别人，提问的时候才会。" } },
    },
    example: {
      story: { en: "Lin works in the office of a small company and does not write code. The company wants to use AnythingLLM, a free program that lets you upload files and ask an AI about them. Before anyone uploads a contract, Lin wants to know where it goes.", zh: "小林在一家小公司做行政，不写代码。公司想用 AnythingLLM，这是一个免费软件，可以上传文件，再向 AI 提问。在同事把合同传上去之前，小林想先弄清楚：文件会去哪里？" },
      project: { name: "AnythingLLM", url: "https://github.com/Mintplex-Labs/anything-llm" },
      question: { en: "If I upload our company files, what happens to them? Are they sent to anyone else?", zh: "我把公司文件传上去，它会怎么处理？会发给别人吗？" },
      plain: {
        quotes: [
          { en: "Whether they are sent to others depends on which AI model the system uses.", zh: "会不会发给别人，取决于这套系统接的是哪家 AI 模型。" },
          { en: "Index: when added to a workspace, the text is cut into small pieces, turned into vectors by a local model by default, and stored in a database on the same machine.", zh: "建索引：加入工作区时，文字会被切成小段，默认由本机模型转成向量，存进本机数据库。" },
          { en: "Questions: the system sends the best matching pieces with the question. A document dropped into the chat, or a “pinned” one, is sent in full.", zh: "提问：系统把最相关的几段连同问题发给 AI 模型。直接拖进聊天框或被“固定”的文档，会发送全文。" },
        ],
        result: { en: "Lin knows that files may go to the company behind the model.", zh: "小林知道了：文件有可能发给模型公司。" },
      },
      made: {
        quotes: [
          { en: "Uploading does not send the file to anyone. But with a cloud model, the text goes to that company as soon as you ask a question.", zh: "上传本身不会把文件发给别人；但如果用的是云端模型，你一提问，文件里的文字就会发给那家公司。" },
          { en: "In the same conversation Lin asks for a birthday wish, and the full contract is sent again. The file label is gone from the input box, but the file is still attached.", zh: "小林在同一对话里让它写生日祝福，合同全文又发了一次。输入框里的文件标签消失了，但文件还挂在对话里。" },
          { en: "You can tell your colleagues: use a local model for confidential files, and switch off web search.", zh: "转告同事可以这样说：机密文件只用本机模型，并关掉联网搜索。" },
        ],
        result: { en: "Lin knows when the file leaves, that it leaves again with every question, and what to tell the others.", zh: "小林知道了：文件在哪一刻发出去，每问一句都会再发一次，以及该怎么提醒同事。" },
      },
      fair: { en: "Both answers are real and shortened. Both are correct. The one without the skill came faster, is shorter, and lists more places where data can go. The one with the skill is for people who want to understand, not for those who need a complete list.", zh: "两份都是真实的回答，有删节，内容都正确。不用 skill 的那份更快、更短，列出的文件去向也更全。想真正弄懂，用 skill；只要一份清单，直接问就好。" },
      page: { en: "When a process has several steps, Claude can also make a page that plays it. This is the one Lin got. Press “Next”, or try another situation.", zh: "过程比较长的时候，Claude 还可以做一个能播放的网页。这就是小林拿到的那个。点“下一步”，或者换一种情况试试。" },
    },
    demo: sentOut,
    good: [
      { en: "You found an open source AI app and want to learn from it", zh: "看到一个开源的 AI 软件，想弄懂它、向它学习" },
      { en: "You have to decide whether your company can use a tool", zh: "要判断公司能不能用某个 AI 工具" },
      { en: "You want to know how one part works, such as its memory", zh: "想知道其中一部分怎么工作，例如它怎么记事" },
    ],
    poor: [
      { en: "You want a quick answer: Claude without it is faster and shorter", zh: "只想快点得到答案：不装它，Claude 答得更快、更短" },
      { en: "You only chat with Claude on the web and do not want to install anything", zh: "只在网页上和 Claude 聊天，不想在电脑上装东西" },
      { en: "You need every part of an app covered, bugs found, or code changed", zh: "要面面俱到地介绍整个软件，或者想找 bug、改代码" },
    ],
    score: { wins: 23, of: 27, verdict: { en: "With Opus 5.6 the answers were better on four of five questions, mostly by a little. With Sonnet 5.6 they were clearly better on both questions we tried. With Haiku 5.5 they held more mistakes than without the skill, so use a larger model.", zh: "用 Opus 5.6 时，五道题里四道更好，多数只是稍好。用 Sonnet 5.6 时，测的两道题都明显更好。用 Haiku 5.5 时，说错的地方反而更多，所以请用更大的模型。" }, seconds: [[13, 104], [28, 167]], usd: [[0.15, 1.47], [0.27, 2.7]] },
    lessons: ["anatomy-of-a-harness", "rag", "cloud-and-local"],
  },
];
