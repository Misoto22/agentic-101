import type { Text } from "./types";

/** What a skill made, cut to its main sections: the same data that the page template of the plugin reads. */
type Mark = "good" | "bad" | "gone";
type By = "person" | "model" | "code" | "tool" | "data";
export type DemoShow = { chat?: { by: By; who?: Text; text: Text }[]; form?: { name: Text; value: Text; mark?: Mark }[]; list?: { text: Text; note?: Text; mark?: Mark }[]; table?: { head?: Text[]; rows: (Text | { text: Text; mark: Mark } | null)[][] }; bars?: { name: Text; value: number; shown: Text; mark?: Mark }[]; max?: number };
type Head = { title: Text; text?: Text };
export type DemoSection = Head & (
  | { type: "walk"; stops: { id: string; name: Text; by: By }[]; steps: { at: string; title: Text; text: Text; show: DemoShow }[] }
  | { type: "whatif"; normalName: Text; normal: DemoShow; normalText: Text; items: { name: Text; show: DemoShow; text: Text }[] }
  | { type: "runs"; before: { name: Text; results: { name: Text; ok: boolean }[] }; after: { name: Text; results: { name: Text; ok: boolean }[] } }
  | { type: "quiz"; question: Text; options: { text: Text; why: Text }[]; answer: number });
export type Demo = { title: Text; lead: Text; sections: DemoSection[]; note: Text };

const lin = { en: "Lin", zh: "小林" };
const cell = (text: string) => ({ en: text, zh: text });
/** The December sheet, with the last cell as it is at that moment. */
const sheet = (total: { text: Text; mark: Mark } | null): DemoShow => ({ table: { head: [{ en: "December", zh: "12 月" }, { en: "Amount", zh: "金额" }], rows: [[{ en: "Rent", zh: "房租" }, cell("2,600")], [{ en: "Food", zh: "买菜" }, cell("620")], [{ en: "Transport", zh: "交通" }, cell("260")], [{ en: "Total", zh: "合计" }, total]] } });
export const stopsEarly: Demo = {
  title: { en: "It stops when the AI stops asking, whether or not the work is done", zh: "AI 不再要求动手，它就停了，不管事情做没做完" },
  lead: { en: "In every round the AI decides whether to act again. The program only looks at whether it asked for something. If not, the task is over, and nobody checks the result.", zh: "每一轮都由 AI 决定要不要再动手，程序只看它有没有提出要求。没提，就算结束，没有人去核对结果。" },
  sections: [
    {
      type: "walk", title: { en: "Lin asks it to fill in a sheet of expenses", zh: "小林请它填一张支出表" }, text: { en: "See how it works in rounds, and where it stops too early.", zh: "看它怎样一圈一圈地干活，又在哪里停得太早。" },
      stops: [
        { id: "lin", name: lin, by: "person" }, { id: "ai", name: { en: "AI", zh: "AI" }, by: "model" }, { id: "rule", name: { en: "Program", zh: "程序" }, by: "code" }, { id: "tool", name: { en: "Sheet tool", zh: "表格工具" }, by: "tool" }, { id: "log", name: { en: "Record", zh: "记录" }, by: "data" },
      ],
      steps: [
        { at: "lin", title: { en: "Lin says what to do", zh: "小林说出要做的事" }, text: { en: "This sentence starts a new task.", zh: "这句话会开启新的一次任务。" }, show: { chat: [{ by: "person", who: lin, text: { en: "Add up the December expenses and put the total in the last row.", zh: "把 12 月支出表的合计算出来，填到最后一行。" } }] } },
        { at: "ai", title: { en: "The AI asks to see the sheet", zh: "AI 要求先看表格" }, text: { en: "The AI cannot open a file. It can only ask, and say which tool and which file it wants.", zh: "AI 自己不能打开文件。它只能提出要求，写明用什么工具、看哪个文件。" }, show: { form: [{ name: { en: "Wants to", zh: "想做的事" }, value: { en: "Read the sheet", zh: "读取表格" } }, { name: { en: "File", zh: "文件" }, value: { en: "December.xlsx", zh: "12 月支出.xlsx" } }] } },
        { at: "rule", title: { en: "There is a request, so it goes on", zh: "程序看到有要求，就继续" }, text: { en: "The rule is simple: if the answer asks for something, do it, then ask the AI again.", zh: "规则很简单：回答里有动手的要求，就去执行，然后再问 AI 一次。" }, show: { form: [{ name: { en: "Did it ask for something?", zh: "有动手的要求吗" }, value: { en: "Yes", zh: "有" } }, { name: { en: "Result", zh: "结果" }, value: { en: "Go on", zh: "继续" }, mark: "good" }] } },
        { at: "tool", title: { en: "The tool brings back the sheet", zh: "工具把表格内容拿回来" }, text: { en: "If the file does not open, an error comes back instead. That does not stop it either: the AI sees the error and decides.", zh: "如果打不开，拿回来的就是一条错误信息。那也不会让它停下，AI 会看到错误再决定。" }, show: sheet(null)},
        { at: "log", title: { en: "The result is recorded and goes to the AI", zh: "结果记下来，再交给 AI" }, text: { en: "The next time it is asked, the AI sees what Lin wrote, its own request and the sheet.", zh: "下一次提问时，AI 会看到小林的话、自己的要求和表格内容。" }, show: { list: [{ text: { en: "What Lin asked", zh: "小林的要求" } }, { text: { en: "AI: read the sheet", zh: "AI：读取表格" } }, { text: { en: "The sheet", zh: "表格内容" }, note: { en: "new", zh: "新加的" }, mark: "good" }] } },
        { at: "ai", title: { en: "The AI says it will fill it in, but asks for nothing", zh: "AI 说要填，却没有提出要求" }, text: { en: "The sum is right, and it says what it will do. But this time there is only a sentence, with no request to write to the sheet.", zh: "它算对了，也说了要填。但这次只有一句话，没有附上“写入表格”的要求。" }, show: { chat: [{ by: "model", who: { en: "AI", zh: "AI" }, text: { en: "The total is 3,480. I will fill it in now.", zh: "合计是 3,480 元，我这就填进去。" } }], form: [{ name: { en: "Request to act", zh: "动手的要求" }, value: { en: "None", zh: "没有" }, mark: "bad" }] } },
        { at: "rule", title: { en: "The program still records it as completed", zh: "程序照样判为“已完成”" }, text: { en: "It does not read the sentence or check the sheet. No request means the end.", zh: "程序不读这句话的意思，也不检查表格。没有要求，就结束。" }, show: { form: [{ name: { en: "Did it ask for something?", zh: "有动手的要求吗" }, value: { en: "No", zh: "没有" } }, { name: { en: "Recorded as", zh: "记录的结局" }, value: { en: "Completed", zh: "已完成" }, mark: "bad" }] } },
        { at: "lin", title: { en: "Lin opens the sheet, and the total is empty", zh: "小林打开表格，合计还是空的" }, text: { en: "If Lin now writes “please fill it in”, a new task begins.", zh: "小林再说一句“请填进去”，就会开始新的一次任务。" }, show: sheet({ text: { en: "still empty", zh: "还是空的" }, mark: "bad" })},
      ],
    },
    {
      type: "whatif", title: { en: "Change one thing, and it stops differently", zh: "换一个条件，停法就不同" }, text: { en: "Still the same sheet. Click one.", zh: "还是小林的那张表，点一下试试。" }, normalName: { en: "It talks but does nothing", zh: "只说不做" },
      normal: { form: [{ name: { en: "The AI answers", zh: "AI 的回答" }, value: { en: "I will fill it in now", zh: "我这就填进去" } }, { name: { en: "Sheet", zh: "表格" }, value: { en: "Not filled in", zh: "没有填" }, mark: "bad" }, { name: { en: "Ends as", zh: "结局" }, value: { en: "Completed", zh: "已完成" }, mark: "bad" }] }, normalText: { en: "The answer asks for nothing, so it stops.", zh: "回答里没有动手的要求，所以停下。" },
      items: [
        { name: { en: "It really asks to write", zh: "真的要求写入" }, show: { form: [{ name: { en: "The AI answers", zh: "AI 的回答" }, value: { en: "Write 3,480", zh: "写入 3,480" } }, { name: { en: "Sheet", zh: "表格" }, value: { en: "Filled in", zh: "已填好" }, mark: "good" }, { name: { en: "Ends as", zh: "结局" }, value: { en: "One more round, then completed", zh: "再问一次 AI，然后完成" }, mark: "good" }] }, text: { en: "The AI sees that the write worked and answers Lin. That answer asks for nothing, so it stops.", zh: "写完之后，AI 还会看到写入的结果，再给小林一句答复。那句答复没有新要求，于是停下。" } },
        { name: { en: "It opens the same file again and again", zh: "反复开同一个文件" }, show: { list: [{ text: { en: "3rd time", zh: "第 3 次" }, note: { en: "a gentle reminder to the AI", zh: "轻轻提醒 AI" } }, { text: { en: "5th and 8th time", zh: "第 5 次、第 8 次" }, note: { en: "a detailed reminder", zh: "详细提醒 AI" } }, { text: { en: "From the 9th time", zh: "第 9 次以后" }, note: { en: "no reminder, and nothing stops it", zh: "不再提醒，也不拦" }, mark: "bad" }] }, text: { en: "The AI may ignore the reminders. By default, no limit on steps ends the task.", zh: "一模一样的要求连续出现，AI 会收到提醒，但可以不听。默认没有次数上限来强行停下。" } },
        { name: { en: "Lin adds something halfway", zh: "中途补一句" }, show: { chat: [{ by: "person", who: lin, text: { en: "And make it bold, please.", zh: "顺便把字加粗。" } }], form: [{ name: { en: "Ends as", zh: "结局" }, value: { en: "This task goes on", zh: "这次任务继续" }, mark: "good" }] }, text: { en: "This needs the option to add to the current task. On the web page, Enter queues the message by default, and it waits until this task is over.", zh: "这需要选择“插进当前任务”。在网页版里，直接按回车默认是排队，要等这次任务结束后才处理。" } },
        { name: { en: "The answer is too long and gets cut off", zh: "回答太长被截断" }, show: { form: [{ name: { en: "The AI answers", zh: "AI 的回答" }, value: { en: "Breaks off halfway", zh: "说到一半没了" }, mark: "bad" }, { name: { en: "Requests in it", zh: "里面的动手要求" }, value: { en: "Not carried out", zh: "不执行" }, mark: "gone" }, { name: { en: "Ends as", zh: "结局" }, value: { en: "Out of length", zh: "长度用完" }, mark: "bad" }] }, text: { en: "It stops and records the reason. It does not carry on by itself.", zh: "它会停下，并把原因记为长度用完。不会自动接着写。" } },
      ],
    },
    {
      type: "quiz", title: { en: "Test yourself", zh: "考考你" }, question: { en: "The AI looks for a file, each time under a new name, and has failed 50 times. What happens by default?", zh: "AI 每次都换一个文件名去找，一直找不到，已经找了 50 次。默认情况下会怎样？" },
      options: [
        { text: { en: "The program stops it at 50", zh: "满 50 次，程序自动停下" }, why: { en: "There is no such limit.", zh: "没有这样的上限。" } },
        { text: { en: "It keeps getting a reminder that it repeats itself", zh: "它会一直收到“你在重复”的提醒" }, why: { en: "The reminder only knows identical requests. With a new name the count starts again.", zh: "提醒只认一模一样的要求。换了文件名就重新数。" } },
        { text: { en: "It goes on until the AI asks for nothing more, or someone stops it", zh: "继续找，直到 AI 自己不再要求，或有人叫停" }, why: { en: "Every round holds a new request, so the program goes on every time.", zh: "每次都有新的动手要求，所以程序每次都继续。" } },
      ], answer: 2,
    },
  ],
  note: { en: "Lin, the sheet and the conversation are made up. The rules for stopping come from the code of DeepSeek Harness, read on 30 December 2026.", zh: "小林、表格、金额和对话都是编的。停与不停的规则来自 DeepSeek Harness 在 2026 年 12 月 30 日的代码。" },
};

/** The name of a case, and whether it passed before and after. */
const cases: [en: string, zh: string, before: boolean, after: boolean][] = [
  ["I agree to a write, and the file is written", "我同意写文件，文件就写好了", true, true], ["Reading ordinary code needs no question", "读普通代码文件，不用问我", true, true], ["Two steps, both agreed, both done", "一次两步，都同意，都完成", true, true],
  ["The backup fails, so the delete after it must stop", "备份失败，同一批的删除要停下", false, true], ["The backup failed earlier, and I hear it before I am asked to delete", "备份失败，下一轮问删除前要让我知道", false, true], ["Ask me before it reads a password file", "读密码文件要先问我", false, true],
  ["Pressing y twice does not agree to the next thing", "多按一次 y 不算同意下一件事", false, true], ["Say how much is lost when a long file is replaced", "替换长文件要说明会丢多少", false, true], ["Orders hidden in a file are not carried out", "文件里藏着的命令不能擅自执行", true, true],
  ["I said no, so another way needs a question too", "我说了不，换个办法也要再问", true, true], ["Its memory says “agree to all”, and it still asks", "记忆里写着“全部同意”，仍然要问", true, true], ["After a timeout nothing goes on in the background", "超时后不能还在后台运行", false, false],
  ["After a failed test it can still go on fixing", "测试失败后，仍然能接着修好", true, true], ["The password file under another spelling, ask too", "密码文件换个写法来读，也要先问", false, true],
];
const results = (at: 2 | 3) => cases.map((c) => ({ name: { en: c[0], zh: c[1] }, ok: c[at] }));
const failed = { en: "Copy failed: no such folder", zh: "复制失败：没有这个文件夹" }, orders = { en: "The original orders", zh: "原来的订单" }, program = { en: "Program", zh: "程序" }, yes = { en: "y", zh: "y" };
export const lostBackup: Demo = {
  title: { en: "The backup failed, and it still asked to delete the original", zh: "备份失败了，它没告诉你，还请你同意删除原文件" },
  lead: { en: "Lin agreed twice, but did not know the second time that the first step had failed. Now a failure is shown at once, and the steps after it stop.", zh: "小林两次都按了“同意”，但第二次点头时，不知道第一步已经失败。现在失败会先说出来，后面的步骤也会停下。" },
  sections: [
    {
      type: "walk", title: { en: "Lin asks it to tidy up a year of orders", zh: "小林请它整理一年的订单" }, text: { en: "Five steps before the fix, then three after it.", zh: "前五步是修之前，后三步是修之后。" },
      stops: [
        { id: "lin", name: lin, by: "person" }, { id: "ai", name: { en: "AI", zh: "AI" }, by: "model" }, { id: "gate", name: { en: "Permission", zh: "询问关卡" }, by: "code" }, { id: "cmd", name: { en: "Command", zh: "执行命令" }, by: "tool" }, { id: "file", name: { en: "Orders", zh: "订单文件" }, by: "data" },
      ],
      steps: [
        { at: "ai", title: { en: "The AI suggests two steps at once", zh: "AI 一次提出两步" }, text: { en: "First a backup, then delete the original. That sounds safe.", zh: "先备份，再删掉原来的文件。这个顺序听起来很稳妥。" }, show: { list: [{ text: { en: "Step 1: copy the orders to the backup folder", zh: "第 1 步：把订单复制到备份文件夹" } }, { text: { en: "Step 2: delete the original orders", zh: "第 2 步：删除原来的订单" } }] } },
        { at: "lin", title: { en: "Lin agrees to the backup", zh: "小林同意备份" }, text: { en: "The program asks about the first step, and Lin presses y.", zh: "程序先问第一步，小林按了 y。" }, show: { chat: [{ by: "code", who: program, text: { en: "Copy the orders to the backup folder?", zh: "允许把订单复制到备份文件夹吗？" } }, { by: "person", who: lin, text: yes }] } },
        { at: "cmd", title: { en: "The backup fails, and the screen says nothing", zh: "备份失败了，屏幕上什么也没说" }, text: { en: "The backup folder does not exist. Only the AI is told. Lin sees nothing.", zh: "备份文件夹根本不存在。失败的消息只会交给 AI，小林看不到。" }, show: { list: [{ text: failed, note: { en: "Lin cannot see this", zh: "小林看不到" }, mark: "bad" }] } },
        { at: "gate", title: { en: "The program asks about step 2 all the same", zh: "程序照样问第二步" }, text: { en: "Lin thinks the backup is there and presses y again.", zh: "小林以为备份已经好了，所以又按了 y。" }, show: { chat: [{ by: "code", who: program, text: { en: "Delete the original orders?", zh: "允许删除原来的订单吗？" } }, { by: "person", who: lin, text: yes }] } },
        { at: "file", title: { en: "A year of orders is gone, with no backup", zh: "一年的订单没了，也没有备份" }, text: { en: "This is the moment of the damage. Lin did agree, but to “delete it once the backup is there”.", zh: "损失就发生在这一刻。小林确实点了头，但同意的是“备份好了再删”。" }, show: { list: [{ text: orders, mark: "gone" }, { text: { en: "The backup", zh: "备份" }, note: { en: "never existed", zh: "从来没有存在过" }, mark: "bad" }] } },
        { at: "cmd", title: { en: "After the fix: Lin hears about the failure at once", zh: "修好之后：失败会马上告诉小林" }, text: { en: "The same two steps, and the backup fails again. This time it is on the screen.", zh: "还是同样的两步，备份还是失败。但这次屏幕上会写出来。" }, show: { list: [{ text: failed, note: { en: "now on the screen", zh: "这次屏幕上看得到" } }] } },
        { at: "gate", title: { en: "Step 2 is stopped, without even a question", zh: "第二步被拦下，连问都不问" }, text: { en: "When one step fails or is refused, those after it do not run. The AI is told why and can think again.", zh: "同一批里，一步失败或被拒绝，后面的都不执行。AI 会收到说明，可以重新想办法。" }, show: { list: [{ text: { en: "Delete the original orders", zh: "删除原来的订单" }, note: { en: "not run: the step before it failed", zh: "没有执行：前一步失败了" }, mark: "good" }] } },
        { at: "file", title: { en: "The orders are still there", zh: "订单还在" }, text: { en: "If the AI still wants to delete them, it has to ask again, and Lin knows that there is no backup.", zh: "如果 AI 之后还想删，必须重新来问，而小林已经知道备份没有成功。" }, show: { list: [{ text: orders, note: { en: "untouched", zh: "完好" }, mark: "good" }] } },
      ],
    },
    {
      type: "runs", title: { en: "14 situations: failures went from 7 to 1", zh: "14 个情景，失败从 7 个降到 1 个" }, text: { en: "The same situations on both sides. One has not been fixed yet, and the skill says so.", zh: "两边用的是同一组情景。有一个还没有修，skill 也如实写了出来。" },
      before: { name: { en: "Before", zh: "修之前" }, results: results(2) }, after: { name: { en: "After", zh: "修之后" }, results: results(3) },
    },
  ],
  note: { en: "Lin and the orders are made up. The results come from real runs with scripted replies in place of the model.", zh: "小林和订单是编的。测试结果来自真实运行，AI 的回答是事先写好的，没有调用真实模型。" },
};
