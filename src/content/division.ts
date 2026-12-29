import type { Text } from "./types";

/** The same bug, handled in six periods. Each frame is one action, by the person or by the AI. */
type Msg = { from: "you" | "ai"; text: Text; code?: string };
export type Side =
  | { kind: "search"; query: string; hits: Text[]; pick?: number }
  | { kind: "answer"; year: string; votes: number; accepted?: boolean; title: Text; text: Text; code: string }
  | { kind: "chat"; msgs: Msg[]; docked?: boolean }
  | { kind: "terminal"; lines: { text: Text; tone?: "you" | "ai" | "bad" | "good" }[]; ask?: Text }
  | { kind: "board"; tasks: { name: Text; state: "working" | "review" | "question" | "merged" }[] };
export type CodeState = "bug" | "parse" | "fixed" | "name" | "ghost-short" | "ghost-long" | "diff";
export type Frame = { who: "you" | "ai"; at: "code" | "side"; does: Text; carry?: Text; code: CodeState; run?: "fail" | "wrong" | "pass"; side?: Side };
const T = (en: string, zh: string): Text => ({ en, zh });

const error = "toFixed is not a function", number = ".map((i) => Number(i.price))";
const chatFirst: Msg = { from: "you", text: T("Why does this fail? TypeError: … toFixed is not a function", "这段为什么报错？TypeError: … toFixed is not a function"), code: "function total(items) { … }" };
const chatAsk: Msg = { from: "ai", text: T("What does one item look like?", "items 里的一项长什么样？") }, chatTell: Msg = { from: "you", text: T("The price is text.", "价格是一段文字。"), code: `{ price: "9.50" }` };
const chatFix: Msg = { from: "ai", text: T("Text gets joined, not added. Turn it into a number first:", "文字相加是拼接，不是求和。先转成数字："), code: number };
const search = (pick?: number): Side => ({ kind: "search", query: error, pick, hits: [T("toFixed is not a function, please help", "toFixed is not a function，求助"), T("Sum an array of prices", "数组里的价格怎么求和"), T("Rounding numbers, explained", "数字取整详解")] });
const hands = [{ text: T("The total on the bill crashes. Find out why and fix it.", "账单总价会报错，查清楚原因并修好。"), tone: "you" }, { text: T("Read total.js, bill.test.js", "读取 total.js、bill.test.js"), tone: "ai" }, { text: T("Run tests: 1 failed", "运行测试：1 个失败"), tone: "bad" }] as const;
const tasks = (a: "working" | "review" | "merged", b: "working" | "question" | "review" | "merged", c: "working" | "review" | "merged"): Side => ({ kind: "board", tasks: [{ name: T("Fix the bill total", "修好账单总价"), state: a }, { name: T("Show prices in two currencies", "价格支持两种货币"), state: b }, { name: T("Speed up the order list", "让订单列表更快"), state: c }] });

export const division: { id: string; short: Text; frames: Frame[] }[] = [
  { id: "before", short: T("Before AI", "没有 AI"), frames: [
    { who: "you", at: "code", code: "bug", run: "fail", does: T("You run it. It fails, and the message is not much help.", "你运行一下，报错了，提示也看不太懂。") },
    { who: "you", at: "side", code: "bug", run: "fail", carry: T("the error", "报错"), side: search(), does: T("Copy the error, switch to the browser, paste it into a search engine.", "复制报错，切到浏览器，贴进搜索引擎。") },
    { who: "you", at: "side", code: "bug", run: "fail", side: search(1), does: T("Read the titles. The second one looks close enough.", "一条条看标题，第二条好像差不多。") },
    { who: "you", at: "side", code: "bug", run: "fail", side: { kind: "answer", year: "2011", votes: 214, accepted: true, title: T("Sum an array of prices", "数组里的价格怎么求和"), text: T("Wrap it in parseFloat. Worked for me.", "外面包一层 parseFloat 就行，我这边好了。"), code: "parseFloat(sum).toFixed(2)" }, does: T("A kind stranger answered this more than ten years ago.", "十几年前，有位热心老哥回答过。") },
    { who: "you", at: "code", code: "parse", run: "fail", carry: T("his answer", "老哥的答案"), does: T("Copy the answer, go back to the editor, paste, change the names.", "复制答案，切回编辑器，粘贴，再改成自己的变量名。") },
    { who: "you", at: "code", code: "parse", run: "wrong", does: T("Run again. No crash, but the total is wrong.", "再运行。不报错了，可是总价不对。") },
    { who: "you", at: "side", code: "parse", run: "wrong", side: { kind: "answer", year: "2014", votes: 37, title: T("Prices join instead of adding up", "价格没有相加，而是拼在了一起"), text: T("Your prices are strings. Convert each one before you add.", "你的价格是字符串，相加之前要逐个转成数字。"), code: number }, does: T("Back to the results, on to the next answer.", "回到搜索结果，接着看下一个答案。") },
    { who: "you", at: "code", code: "fixed", run: "pass", carry: T("the next answer", "下一个答案"), does: T("Paste, run, and it passes. Every step was yours.", "粘贴，运行，通过。每一步都是你自己做的。") },
  ] },
  { id: "complete-a-line", short: T("Complete a line", "补全一行"), frames: [
    { who: "you", at: "code", code: "name", does: T("You type the name of a function.", "你敲下一个函数名。") },
    { who: "ai", at: "code", code: "ghost-short", does: T("Grey text appears after the cursor. It is a guess.", "光标后面冒出一段灰色的字，这是它猜的。") },
    { who: "you", at: "code", code: "ghost-short", does: T("Not what you meant. Ask for the next suggestion.", "不是你想要的，看下一条。") },
    { who: "ai", at: "code", code: "ghost-long", does: T("A second guess, this time the whole function.", "它又猜了一条，这次是整个函数。") },
    { who: "you", at: "code", code: "bug", does: T("Looks right. Press Tab to accept.", "看着没问题，按 Tab 接受。") },
    { who: "you", at: "code", code: "bug", run: "fail", does: T("Run it. The guess has a bug, and it cannot see the error.", "运行，报错。它猜的代码有问题，但它看不到报错。") },
    { who: "you", at: "side", code: "bug", run: "fail", carry: T("the error", "报错"), side: search(), does: T("So you are back at the search engine.", "于是你又回到了搜索引擎。") },
  ] },
  { id: "ask-in-chat", short: T("Ask in chat", "在聊天里问"), frames: [
    { who: "you", at: "code", code: "bug", run: "fail", does: T("The same error. This time you do not search for it.", "同样的报错，这次你不去搜了。") },
    { who: "you", at: "side", code: "bug", run: "fail", carry: T("code + error", "代码 + 报错"), side: { kind: "chat", msgs: [chatFirst] }, does: T("Paste the code and the error into a chat. ChatGPT opened in November 2022, Claude in March 2023.", "把代码和报错贴进聊天框。ChatGPT 于 2022 年 11 月上线，Claude 是 2023 年 3 月。") },
    { who: "ai", at: "side", code: "bug", run: "fail", side: { kind: "chat", msgs: [chatFirst, chatAsk] }, does: T("It cannot see your project, so it asks.", "它看不到你的项目，只能问你。") },
    { who: "you", at: "side", code: "bug", run: "fail", carry: T("sample data", "数据样例"), side: { kind: "chat", msgs: [chatFirst, chatAsk, chatTell] }, does: T("You go and fetch it. You are its eyes and hands.", "你去找来给它。你就是它的眼睛和手。") },
    { who: "ai", at: "side", code: "bug", run: "fail", side: { kind: "chat", msgs: [chatAsk, chatTell, chatFix] }, does: T("An answer written for your code, with the reason.", "它针对你的代码给出答案，还讲了原因。") },
    { who: "you", at: "code", code: "fixed", run: "pass", carry: T("the answer", "答案"), does: T("Carry it back, paste, run. It passes.", "你把答案搬回来，粘贴，运行，通过。") },
  ] },
  { id: "edit-in-the-editor", short: T("Chat moves into the editor", "聊天框搬进编辑器"), frames: [
    { who: "you", at: "side", code: "bug", run: "fail", side: { kind: "chat", msgs: [chatFirst] }, does: T("Two windows, and you keep switching between them.", "一边编辑器，一边浏览器，你来回切换。") },
    { who: "you", at: "side", code: "bug", run: "fail", side: { kind: "chat", docked: true, msgs: [{ from: "you", text: T("Fix this error.", "修一下这个报错。") }] }, does: T("The chat box is now a sidebar. Cursor, for one, was built from the code of VS Code.", "聊天框从浏览器搬到了编辑器侧边。比如 Cursor，就是在 VS Code 的代码上改出来的。") },
    { who: "ai", at: "side", code: "bug", run: "fail", side: { kind: "chat", docked: true, msgs: [{ from: "you", text: T("Fix this error.", "修一下这个报错。") }, { from: "ai", text: T("Read total.js and bill.js. The prices are text.", "看过 total.js 和 bill.js 了，价格是文字。") }] }, does: T("It reads the open files itself. No more pasting.", "它自己读打开的文件，不用你贴了。") },
    { who: "ai", at: "code", code: "diff", run: "fail", side: { kind: "chat", docked: true, msgs: [{ from: "ai", text: T("Here is the change.", "改动在这里。"), code: number }] }, does: T("The change shows up in your file: red goes, green comes.", "改动直接出现在你的文件里：红的删掉，绿的加上。") },
    { who: "you", at: "code", code: "fixed", run: "fail", does: T("Read the change and accept it.", "你看一遍改动，点接受。") },
    { who: "you", at: "code", code: "fixed", run: "pass", does: T("You still run the test. It passes.", "测试还是你来跑，通过。") },
  ] },
  { id: "hand-over-a-task", short: T("Hand over a task", "交出一件任务"), frames: [
    { who: "you", at: "side", code: "bug", side: { kind: "terminal", lines: [hands[0]] }, does: T("Write one sentence: what you want, not how to do it.", "你只写一句话：想要什么，不用说怎么做。") },
    { who: "ai", at: "side", code: "bug", run: "fail", side: { kind: "terminal", lines: [...hands] }, does: T("It finds the files, runs the test and sees the error with its own eyes.", "它自己找文件、跑测试，亲眼看到报错。") },
    { who: "ai", at: "code", code: "parse", run: "wrong", side: { kind: "terminal", lines: [...hands, { text: T("Edit total.js. Run tests: 1 failed", "修改 total.js，运行测试：1 个失败"), tone: "bad" }] }, does: T("The first fix is wrong. It notices, because it can check.", "第一次改错了。它能检查结果，所以自己发现了。") },
    { who: "ai", at: "code", code: "fixed", run: "pass", side: { kind: "terminal", lines: [...hands.slice(1), { text: T("Edit again. Run tests: 1 passed", "再改一次，运行测试：1 个通过"), tone: "good" }] }, does: T("It tries again and the test passes. You typed nothing.", "它重新改，测试通过。这期间你一个字没敲。") },
    { who: "you", at: "side", code: "fixed", run: "pass", side: { kind: "terminal", lines: [...hands.slice(1, 2), { text: T("Edit again. Run tests: 1 passed", "再改一次，运行测试：1 个通过"), tone: "good" }], ask: T("Commit this change?", "提交这处改动？") }, does: T("It asks before it commits. You read the change and decide.", "提交之前它会问你。你看过改动，由你决定。") },
  ] },
  { id: "run-several-agents", short: T("Run several agents", "同时带几个 agent"), frames: [
    { who: "you", at: "side", code: "bug", side: tasks("working", "working", "working"), does: T("Split the work into three tasks and hand them out.", "你把事情拆成三件，分别交出去。") },
    { who: "ai", at: "side", code: "fixed", run: "pass", side: tasks("review", "working", "working"), does: T("Each agent works on its own copy of the code. The first one is done.", "每个 agent 用自己的一份代码。第一个做完了。") },
    { who: "ai", at: "side", code: "fixed", run: "pass", side: tasks("review", "question", "review"), does: T("One stops to ask: which exchange rate should it use?", "有一个停下来问：汇率用哪天的？") },
    { who: "you", at: "side", code: "fixed", run: "pass", side: tasks("merged", "working", "merged"), does: T("You answer, read two changes and merge them.", "你回答问题，看过另外两处改动，合并。") },
    { who: "you", at: "side", code: "fixed", run: "pass", side: tasks("merged", "review", "merged"), does: T("Your day is now choosing, answering and checking.", "你的一天变成了：选事情、答问题、把关。") },
  ] },
];
