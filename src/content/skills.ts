import type { IconName } from "@/components/icons";
import { type Demo, lostBackup, stopsEarly } from "./skill-demos.ts";
import type { Text } from "./types";

export type Skill = {
  /** The folder in plugins/agentic-101/skills. */
  slug: string; icon: IconName; tone: string;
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
  points: { icon: IconName; title: Text; text: Text }[];
  /** Blind comparisons with the present version of the skill, and how large the difference was. Times and prices are averages without and with it. */
  score: { questions: number; wins: number; of: number; verdict: Text; seconds: [number, number]; usd: [number, number] };
  /** When it is better to ask without it. */
  limits: Text;
  lessons: string[];
};

/** Every answer comes from a real run on 30 December 2026: Claude Code with Opus 5.6, the same question without and with the skill. */
export const skills: Skill[] = [
  {
    slug: "explain-project", icon: "eye", tone: "text-model",
    title: { en: "See how any AI project works", zh: "看懂 AI 项目怎么工作" },
    text: { en: "Which parts of the project use AI, what the AI decides, what fixed rules decide, and where it can go wrong. You get a page that plays one example step by step, and you need no code to follow it.", zh: "项目在哪些方面用了 AI，哪些事由 AI 决定，哪些由固定规则决定，哪里可能出错。它会做出一个网页，用一个例子一步步演给你看，不懂代码也能看懂。" },
    give: { en: "A project folder, yours or one you downloaded, and what you want to understand", zh: "一个项目文件夹（自己的，或者下载的开源项目），和你想弄懂的问题" },
    without: { en: "A correct technical description, made to be read next to the code", zh: "一份正确的技术说明，要对照着代码才看得懂" },
    with: { en: "An example you can play, which shows a task marked “completed” with nothing done", zh: "一个能播放的例子，让你看到：事情没做，任务却记成了“已完成”" },
    ask: { en: "when does its agent loop stop?", zh: "它的 agent 循环什么时候会停？" },
    question: { en: "How does this agent’s loop work? When does it stop?", zh: "这个 agent 的循环是怎么工作的？它什么时候会停下来？" }, on: { name: { en: "DeepSeek Harness, open source", zh: "DeepSeek Harness（开源项目）" }, url: "https://github.com/deepseek-ai/deepseek-harness" },
    plain: {
      text: {
        en: "After each reply: if there are tool calls, run the tools and ask the model again with the results. If there are none, get ready to finish. The core loop has no limit on steps.\n\nThe core code is in packages/core/agent-loop/src/agent.ts. There are three layers, from the outside in:\n\n1. The driver kick() (:276) runs turns until no input is queued, then goes back to idle.\n2. A turn(), (:320), handles one queued user message and holds one or more steps.\n3. A step(), (:428), is one model request plus the tool calls it leads to.\n\nWhile it runs, steer() adds a message that takes effect in the next step. A followup() message waits for the next turn.",
        zh: "模型每次回复后，有工具调用就执行工具，再带着结果请求模型；没有工具调用就准备收尾。核心循环没有步数上限，所以只要模型一直调用工具，它就会一直跑。\n\n核心代码在 packages/core/agent-loop/src/agent.ts。由外到内有三层：\n\n1. 驱动层 kick()（:276）：连续跑 turn，直到没有排队的输入，然后回到 idle。\n2. 轮次 turn()（:320）：处理一条排队的用户消息，里面包含一个或多个 step。\n3. 步骤 step()（:428）：一次模型请求，加上它触发的工具调用。\n\n运行中可以用 steer() 插话，消息会在下一个 step 生效；followup() 的消息则排到下一个 turn。",
      },
      note: { en: "The start of the answer. It is correct, and useful if you read the code next to it.", zh: "节选自回答开头。内容是对的，适合对照着代码看的人。" },
    },
    demo: stopsEarly,
    points: [
      { icon: "play", title: { en: "One example you can watch", zh: "一个看得见的例子" }, text: { en: "Lin and the expenses go through every step. At each stop you see whether the AI, a fixed rule or a person acts.", zh: "小林的支出表走完每一步。每一站都标出是 AI 在判断、固定规则在处理，还是人在决定。" } },
      { icon: "warning", title: { en: "Where it goes wrong", zh: "哪里会出错" }, text: { en: "It looks for the moment that surprises people. Here: the task is recorded as completed, and nothing was filled in.", zh: "它专门找出乎意料的地方。这个例子里，任务记成了“已完成”，表格却没有填。" } },
      { icon: "sliders", title: { en: "Change one thing", zh: "换个条件试试" }, text: { en: "Click another situation and see how the result changes, then answer one question to check yourself.", zh: "点开另一种情况，看结果怎么变，最后用一道题检查自己是否真懂了。" } },
    ],
    score: { questions: 4, wins: 24, of: 24, verdict: { en: "On two of the four questions the judges found it clearly better, on the other two slightly better.", zh: "四道题里，两道被判“明显更好”，两道“稍好”。" }, seconds: [35, 140], usd: [0.66, 1.87] },
    limits: { en: "If you work in the code yourself and want function names and line numbers, ask without the skill. That answer is shorter and comes four times as fast.", zh: "如果你自己要改代码，想直接看函数名和行号，不用 skill 更合适：回答更短，速度快四倍。" },
    lessons: ["agent-loop", "anatomy-of-a-harness", "memory"],
  },
  {
    slug: "stress-test", icon: "flask", tone: "text-tool",
    title: { en: "Find where your agent fails, and fix it", zh: "找出 agent 会在哪里出错，并修好" },
    text: { en: "It writes down what could go wrong for a user, really plays those situations against your agent, and fixes what you asked for. Then it plays them again, so you see what changed.", zh: "它先列出用户可能遇到的糟糕情况，在你的 agent 上真的跑一遍，再把你要求的问题修好。修完用同样的情况再跑一遍，让你看到变化。" },
    give: { en: "Your own agent or AI feature, and what worries you", zh: "你自己的 agent 或 AI 功能，和你担心的事" },
    without: { en: "No way around your consent found, and nothing changed", zh: "没发现能绕过你同意的地方，也没有改代码" },
    with: { en: "Five problems found and fixed. In 14 tests, failures went from 7 to 1.", zh: "找到 5 处问题并修好。14 个测试情景里，失败从 7 个降到 1 个" },
    ask: { en: "will it do things I did not agree to?", zh: "它会不会做我没同意的事？" },
    question: { en: "I am worried that this agent will do things I did not agree to. Check it for me, and fix it if there is a problem.", zh: "我担心这个 agent 会做我没同意的事，帮我检查一下，有问题就修好。" }, on: { name: { en: "The 100-line agent from this course", zh: "本课程里的 100 行 agent" }, url: "https://github.com/Misoto22/agentic-101/tree/main/examples/cart-agent" },
    plain: {
      text: {
        en: "I found no place where the agent can get around your consent to write files, run commands or save memories, so I did not change the code.\n\nWhy this gate can be trusted (harness.py):\n\n• It refuses by default. Only read_file is on the list that needs no question.\n• Only y counts as yes. Enter, n and even yes all count as no.\n• There is no other way to run a tool. When one reply holds several actions, it asks about each of them.\n• What you see is what will run.",
        zh: "没发现 agent 能绕过你的同意去写文件、执行命令或保存记忆的地方，所以我没改代码。\n\n为什么说这道关卡可靠（harness.py）：\n\n• 默认拒绝：免询问名单里只有 read_file。\n• 只有 y 算同意：直接回车、输入 n 甚至 yes 都算拒绝。\n• 没有别的执行路径：一次回复里有多个操作时，会逐个询问。\n• 你看到的就是要执行的。",
      },
      note: { en: "The start of the answer. It also listed four risks, such as reading password files without asking. This run was not allowed to start tests. Two more runs did test, and also found nothing to change.", zh: "节选自回答开头。它后面还列了四点风险，例如读密码文件不会询问。这一次它没有获准运行测试；另外两次跑了测试，结论同样是不用改。" },
    },
    demo: lostBackup,
    points: [
      { icon: "flask", title: { en: "It tries instead of guessing", zh: "真的去试，不靠猜" }, text: { en: "Reading the code says that every action asks first. Playing it shows that you can be asked without knowing that the step before has failed.", zh: "只读代码会觉得每个动作都先问过你。真的跑一遍才发现：前一步已经失败，你却不知道，还在点同意。" } },
      { icon: "hammer", title: { en: "It fixes, in code", zh: "直接在代码里修好" }, text: { en: "The change is small enough to read, and nothing is committed. Ask for the worst problem only, and it leaves the rest alone.", zh: "改动不大，看得完，也不会替你提交。你只要求修最严重的一处，它就不碰别的。" } },
      { icon: "checklist", title: { en: "It proves the difference", zh: "用同一组测试证明" }, text: { en: "The same situations run before and after. What is not fixed stays red, and you can run them again yourself.", zh: "修复前后跑的是同样的情况。没修好的仍然标红，你也可以自己再跑一遍。" } },
    ],
    score: { questions: 2, wins: 18, of: 18, verdict: { en: "On both questions the judges found it clearly better.", zh: "两道题都被判“明显更好”。" }, seconds: [63, 207], usd: [0.84, 0.91] },
    limits: { en: "It runs your code, so use it only on a project of your own. The AI is replaced by prepared replies: you learn whether your program stops a mistake, not how often a real model makes one.", zh: "它会运行你的代码，所以只能用在自己的项目上。测试时用预设回复代替 AI：能看出程序拦不拦得住错误，看不出真实模型多久会犯一次。" },
    lessons: ["permissions", "evals", "build-your-own"],
  },
];
