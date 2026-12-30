import type { LessonBody } from "../types";

export const agentLoop: LessonBody | null = {
  essence: {
    en: "An agent is a model called again and again by a loop. The loop, which is your code, decides when to stop.",
    zh: "Agent 是一个在循环中被反复调用的模型。何时停止由循环决定，而循环是你写的代码。",
  },
  sections: [
    {
      id: "one-call-is-not-enough",
      kind: "idea",
      title: { en: "One call is not enough", zh: "只调用一次是不够的" },
      blocks: [
        { type: "p", text: { en: "Ask a model to fix a failing test and it can answer once. But it has not seen the test yet. After it reads the test, it needs to see the code. After it edits the code, it needs to see whether the test passes. Each new fact calls for a new decision.", zh: "你让模型修复一个失败的测试，它可以马上给出一个回答，但这时它连测试都还没看过。看完测试，它还要看代码；改完代码，它还要知道测试有没有通过。每多知道一点，就要重新决定下一步做什么。" } },
        { type: "p", text: { en: "So the harness calls the model in a loop. Each time round is called a **step**: the model decides, the harness acts, and the result is added to the conversation.", zh: "所以 harness 会在循环里调用模型。每一轮称为**一步**：模型做决定，harness 负责执行，再把结果加进对话。" } },
        {
          type: "terms",
          items: [
            { term: { en: "Messages", zh: "消息列表" }, icon: "chats", text: { en: "The conversation so far, kept by your program and sent with every call. It grows on every step.", zh: "到目前为止的对话，由你的程序保存，每次调用都一起发出去。每执行一步，它都会变长。" } },
            { term: { en: "Stop reason", zh: "停止原因" }, icon: "flag", text: { en: "A field in every model reply, `stop_reason`, that says why the model stopped writing. The loop reads it to choose what to do next.", zh: "模型每次回复都带的字段 `stop_reason`，说明它为什么停止输出。循环根据它决定接下来做什么。" } },
            { term: { en: "Step limit", zh: "步数上限" }, icon: "hand", text: { en: "The largest number of steps you allow. When it is reached, the loop ends even if the model wants to continue.", zh: "你允许执行的最大步数。达到上限后，即使模型还想继续，循环也会结束。" } },
          ],
        },
      ],
    },
    {
      id: "one-turn-of-the-loop",
      kind: "mechanism",
      title: { en: "Go round the loop", zh: "循环怎样执行" },
      blocks: [
        { type: "p", text: { en: "Watch the message list. It is the only thing carried from one step to the next.", zh: "请留意消息列表，它是唯一从一步带到下一步的内容。" } },
        {
          type: "scene",
          scene: {
            title: { en: "Two steps, then done", zh: "用两次工具，然后完成" },
            cols: 5,
            rows: 2,
            nodes: [
              { id: "you", label: { en: "You", zh: "你" }, icon: "user", tone: "human", col: 1, row: 1 },
              { id: "messages", label: { en: "Messages", zh: "消息列表" }, icon: "chats", tone: "data", col: 2, row: 1 },
              { id: "model", label: { en: "Model", zh: "模型" }, icon: "brain", tone: "model", col: 4, row: 1 },
              { id: "check", label: { en: "Loop check", zh: "循环判断" }, icon: "loop", tone: "harness", col: 4, row: 2 },
              { id: "tools", label: { en: "Tools", zh: "工具" }, icon: "tool", tone: "tool", col: 2, row: 2 },
              { id: "answer", label: { en: "Answer", zh: "答案" }, icon: "check", tone: "human", col: 5, row: 2 },
            ],
            edges: [["you", "messages"], ["messages", "model"], ["model", "check"], ["check", "tools"], ["tools", "messages"], ["check", "answer"]],
            steps: [
              { title: { en: "The task goes in", zh: "放入任务" }, text: { en: "The list starts with one message: your request.", zh: "列表里起初只有一条消息，也就是你的要求。" }, on: ["you", "messages"], flow: [{ from: "you", to: "messages", label: { en: "fix the test", zh: "修好测试" } }] },
              { title: { en: "The model reads it all", zh: "模型读完整个列表" }, text: { en: "Every call sends the whole list, because the model remembers nothing between calls.", zh: "每次调用都发送完整列表，因为两次调用之间，模型什么都不记得。" }, on: ["messages", "model"], flow: [{ from: "messages", to: "model", label: { en: "1 message", zh: "1 条消息" } }] },
              {
                title: { en: "It asks for a tool", zh: "它请求使用工具" },
                text: { en: "The stop reason is `tool_use`. The loop takes this as “run it and come back”.", zh: "停止原因是 `tool_use`。循环据此执行工具，然后再次调用模型。" },
                on: ["model", "check"],
                flow: [{ from: "model", to: "check", label: { en: "tool_use", zh: "tool_use" } }],
                card: { title: { en: "Reply 1", zh: "第 1 次回复" }, by: "model", rows: [{ name: { en: "Stop reason", zh: "停止原因" }, value: { en: "tool_use", zh: "tool_use" } }, { name: { en: "Tool", zh: "工具" }, value: { en: "run_tests", zh: "run_tests" } }, { name: { en: "File", zh: "文件" }, value: { en: "cart.test.ts", zh: "cart.test.ts" } }, { name: { en: "id", zh: "id" }, value: { en: "toolu_01", zh: "toolu_01" } }] },
              },
              { title: { en: "The tool runs", zh: "执行工具" }, text: { en: "Your code starts the test. The model is not running at this moment.", zh: "你的代码运行测试。这段时间里，模型并没有在工作。" }, on: ["check", "tools"], flow: [{ from: "check", to: "tools", label: { en: "run_tests", zh: "run_tests" } }] },
              {
                title: { en: "The list grows", zh: "列表变长" },
                text: { en: "The request and its result are added, so the next call can see both.", zh: "请求和结果都加进列表，下一次调用就能看到它们。" },
                on: ["tools", "messages"],
                flow: [{ from: "tools", to: "messages", label: { en: "test output", zh: "测试输出" } }],
                card: { title: { en: "The list now", zh: "现在的列表" }, by: "data", rows: [{ name: { en: "1. You", zh: "1. 你" }, value: { en: "Fix the failing test", zh: "修好失败的测试" } }, { name: { en: "2. Model", zh: "2. 模型" }, value: { en: "Please run run_tests", zh: "请执行 run_tests" } }, { name: { en: "3. Tool result", zh: "3. 工具结果" }, value: { en: "Expected 90, got 100", zh: "应为 90，实际为 100" }, mark: "bad" }] },
              },
              { title: { en: "Round again", zh: "再执行一轮" }, text: { en: "With the error in view, the model asks for an edit that also runs the test. This time it passes.", zh: "看到报错后，模型请求修改代码并重新运行测试。这一次通过了。" }, on: ["messages", "model", "check", "tools"], flow: [{ from: "messages", to: "model", label: { en: "3 messages", zh: "3 条消息" } }, { from: "model", to: "check", label: { en: "tool_use", zh: "tool_use" } }, { from: "check", to: "tools", label: { en: "edit_and_test", zh: "改代码并测试" } }, { from: "tools", to: "messages", label: { en: "PASS", zh: "测试通过" } }] },
              { title: { en: "The model is done", zh: "模型完成回复" }, text: { en: "It replies without a tool request. The stop reason is `end_turn`, so the loop ends and returns the text.", zh: "这次回复里没有工具请求，停止原因是 `end_turn`。循环结束，并返回文字。" }, on: ["model", "check", "answer"], flow: [{ from: "model", to: "check", label: { en: "end_turn", zh: "end_turn" } }, { from: "check", to: "answer", label: { en: "final text", zh: "最后的回答" } }] },
            ],
          },
        },
      ],
    },
    {
      id: "the-loop-in-code",
      kind: "example",
      title: { en: "The whole loop in Python", zh: "用 Python 写出整个循环" },
      blocks: [
        { type: "p", text: { en: "This uses the official `anthropic` package. `TOOLS` is the list of tool descriptions and `run_tool` is your function that runs one of them and returns text. Both live in your own file, `my_tools.py`.", zh: "这里用的是官方的 `anthropic` 包。`TOOLS` 是工具说明的列表，`run_tool` 是你写的函数，负责执行其中一个工具并返回文字。两者都放在你自己的 `my_tools.py` 里。" } },
        {
          type: "code",
          lang: "python",
          title: { en: "agent.py", zh: "agent.py" },
          code: `import anthropic
from my_tools import TOOLS, run_tool

client = anthropic.Anthropic()

def run_agent(task, max_steps=10):
    messages = [{"role": "user", "content": task}]
    steps = 0
    while steps < max_steps:
        steps += 1
        reply = client.messages.create(
            model="claude-opus-5-6", max_tokens=16000,
            tools=TOOLS, messages=messages)
        messages.append({"role": "assistant", "content": reply.content})
        if reply.stop_reason == "end_turn":
            return "".join(b.text for b in reply.content if b.type == "text")
        if reply.stop_reason != "tool_use":
            raise RuntimeError(f"Stopped early: {reply.stop_reason}")
        results = [{"type": "tool_result", "tool_use_id": b.id,
                    "content": run_tool(b.name, b.input)}
                   for b in reply.content if b.type == "tool_use"]
        messages.append({"role": "user", "content": results})
    raise RuntimeError(f"No answer after {max_steps} steps")`,
        },
        {
          type: "list",
          items: [
            { en: "There are three ways out: a finished answer, an unexpected stop, and the step limit.", zh: "循环有三个出口：正常完成、意外停止、达到步数上限。" },
            { en: "The reply goes into the list unchanged. The next call needs the original tool request and its `id`.", zh: "模型的回复要原样放进列表，因为下一次调用需要看到原来的工具请求和它的 `id`。" },
            { en: "Tool results are sent as a `user` message. Here, “user” means your side of the conversation, not a person typing.", zh: "工具结果以 `user` 消息发送。这里的 user 指的是对话中你的程序这一方，并不表示有真人在打字。" },
          ],
        },
        {
          type: "sorter",
          data: {
            prompt: { en: "The model has just replied. What should the loop do for each stop reason?", zh: "模型刚刚回复。遇到下面每种停止原因，循环接下来该怎么做？" },
            bins: [
              { id: "continue", label: { en: "Go round again", zh: "继续循环" }, tone: "harness" },
              { id: "finish", label: { en: "Return the answer", zh: "返回答案" }, tone: "human" },
              { id: "handle", label: { en: "Stop and handle it", zh: "停下来处理" }, tone: "neutral" },
            ],
            items: [
              { label: { en: "tool_use", zh: "tool_use" }, bin: "continue", icon: "tool", why: { en: "Run the tools, add their results, and call the model again.", zh: "执行工具，加上结果，再调用模型。" } },
              { label: { en: "max_tokens", zh: "max_tokens" }, bin: "handle", icon: "scissors", why: { en: "The reply was cut off at your length limit. A tool request at the end may be incomplete, so do not run it.", zh: "回复达到了你设的长度上限，被截断了。末尾的工具请求可能不完整，不要执行。" } },
              { label: { en: "end_turn", zh: "end_turn" }, bin: "finish", icon: "check", why: { en: "The model finished its reply by itself.", zh: "模型自行完成了回复。" } },
              { label: { en: "refusal", zh: "refusal" }, bin: "handle", icon: "hand", why: { en: "The model declined. Sending the same thing again in a loop is not a plan. Tell the user, or use a fallback you chose in advance.", zh: "模型拒绝了请求。原样重发解决不了问题，应该告诉用户，或改用事先准备好的后备方案。" } },
              { label: { en: "pause_turn", zh: "pause_turn" }, bin: "continue", icon: "hourglass", why: { en: "This appears only with tools that run on Anthropic's servers, such as web search. Send the reply back to let it continue. The short loop above does not use such tools.", zh: "只有使用在 Anthropic 服务器上运行的工具（如网页搜索）时才会出现。把回复发回去，它就会继续。上面的短循环没有用到这类工具。" } },
            ],
          },
        },
      ],
    },
    {
      id: "a-plan",
      kind: "practice",
      title: { en: "Keep a plan for longer jobs", zh: "为较长的任务列计划" },
      blocks: [
        { type: "p", text: { en: "“Fix this test” takes a few turns. “Organise Friday lunch for eight” has several parts, and new results keep pushing your request further back in the list. A part can then be forgotten. One remedy is a **plan**: a short list of steps that the model writes first and updates as it works.", zh: "“修好这个测试”几轮就能完成。“安排周五八个人的午餐”却包含好几件事，而且新的结果不断加进来，你最初的要求离得越来越远，其中一件事就可能被漏掉。一种办法是列**计划**：模型先写下一份简短的步骤清单，边做边更新。" } },
        { type: "p", text: { en: "The plan is usually one more tool. The model calls it to save the list, and the harness puts the current list back in front of the model.", zh: "计划通常就是多加一个工具：模型调用它来保存清单，harness 再把最新的清单放回模型眼前。" } },
        {
          type: "scene",
          scene: {
            title: { en: "“Organise Friday lunch for eight”", zh: "“安排周五八个人的午餐”" },
            cols: 3,
            rows: 2,
            nodes: [
              { id: "you", label: { en: "You", zh: "你" }, icon: "user", tone: "human", col: 1, row: 1 },
              { id: "model", label: { en: "Model", zh: "模型" }, icon: "brain", tone: "model", col: 2, row: 1 },
              { id: "plan", label: { en: "Plan", zh: "计划" }, icon: "checklist", tone: "data", col: 3, row: 1 },
              { id: "world", label: { en: "Mail, booking", zh: "邮件与订位" }, icon: "tool", tone: "tool", col: 2, row: 2 },
            ],
            edges: [["you", "model"], ["model", "plan"], ["model", "world"]],
            steps: [
              { title: { en: "Write the steps first", zh: "先写下步骤" }, text: { en: "Before it does anything, the model saves four steps. You can read them and correct them while a change is still cheap.", zh: "动手之前，模型先保存四个步骤。你可以在这时检查和修改，此时改动的代价最小。" }, on: ["you", "model", "plan"], flow: [{ from: "you", to: "model", label: { en: "lunch for 8", zh: "八人午餐" } }, { from: "model", to: "plan", label: { en: "4 steps", zh: "4 个步骤" } }], card: { title: { en: "The plan now", zh: "现在的计划" }, by: "data", rows: [{ name: { en: "1. Ask about diets", zh: "1. 询问忌口" }, value: { en: "to do", zh: "待办" } }, { name: { en: "2. Find a table for 8", zh: "2. 找 8 人桌" }, value: { en: "to do", zh: "待办" } }, { name: { en: "3. Book it", zh: "3. 订位" }, value: { en: "to do", zh: "待办" } }, { name: { en: "4. Send the invitation", zh: "4. 发出邀请" }, value: { en: "to do", zh: "待办" } }] } },
              { title: { en: "Work and tick off", zh: "做完一步，标记一步" }, text: { en: "The replies arrive. The model marks the step as done and starts the next one.", zh: "收到大家的回复后，模型把这一步标为完成，开始下一步。" }, on: ["model", "world", "plan"], flow: [{ from: "model", to: "world", label: { en: "any diets?", zh: "有忌口吗" } }, { from: "world", to: "model", label: { en: "2 vegetarians", zh: "2 人吃素" } }, { from: "model", to: "plan", label: { en: "step 1 done", zh: "完成第 1 步" } }], card: { title: { en: "The plan now", zh: "现在的计划" }, by: "data", rows: [{ name: { en: "1. Ask about diets", zh: "1. 询问忌口" }, value: { en: "done", zh: "已完成" }, mark: "good" }, { name: { en: "2. Find a table for 8", zh: "2. 找 8 人桌" }, value: { en: "doing now", zh: "进行中" } }, { name: { en: "3. Book it", zh: "3. 订位" }, value: { en: "to do", zh: "待办" } }, { name: { en: "4. Send the invitation", zh: "4. 发出邀请" }, value: { en: "to do", zh: "待办" } }] } },
              { title: { en: "Change the plan", zh: "修改计划" }, text: { en: "The restaurant has to know about the vegetarians. Nobody could see this at the start, so the model adds a step.", zh: "餐厅需要知道有人吃素。这件事开始时无法预料，所以模型加了一步。" }, on: ["model", "plan"], flow: [{ from: "model", to: "plan", label: { en: "add step 5", zh: "增加第 5 步" } }], card: { title: { en: "The plan now", zh: "现在的计划" }, by: "data", rows: [{ name: { en: "1. Ask about diets", zh: "1. 询问忌口" }, value: { en: "done", zh: "已完成" }, mark: "good" }, { name: { en: "2. Find a table for 8", zh: "2. 找 8 人桌" }, value: { en: "done", zh: "已完成" }, mark: "good" }, { name: { en: "3. Book it", zh: "3. 订位" }, value: { en: "doing now", zh: "进行中" } }, { name: { en: "4. Send the invitation", zh: "4. 发出邀请" }, value: { en: "to do", zh: "待办" } }, { name: { en: "5. Tell the restaurant: 2 vegetarians", zh: "5. 告诉餐厅有 2 人吃素" }, value: { en: "to do", zh: "待办" } }] } },
              { title: { en: "It is about to finish", zh: "准备结束" }, text: { en: "The table is booked and the invitation is sent. That looks complete, but the harness finds an open step and sends the model back.", zh: "位子订好了，邀请也发了，看起来已经完成。但 harness 发现还有一步没做，让模型继续。" }, on: ["model", "plan"], flow: [{ from: "plan", to: "model", label: { en: "step 5 is open", zh: "第 5 步未做" }, bad: true }], card: { title: { en: "The plan now", zh: "现在的计划" }, by: "data", rows: [{ name: { en: "1. Ask about diets", zh: "1. 询问忌口" }, value: { en: "done", zh: "已完成" }, mark: "good" }, { name: { en: "2. Find a table for 8", zh: "2. 找 8 人桌" }, value: { en: "done", zh: "已完成" }, mark: "good" }, { name: { en: "3. Book it", zh: "3. 订位" }, value: { en: "done", zh: "已完成" }, mark: "good" }, { name: { en: "4. Send the invitation", zh: "4. 发出邀请" }, value: { en: "done", zh: "已完成" }, mark: "good" }, { name: { en: "5. Tell the restaurant: 2 vegetarians", zh: "5. 告诉餐厅有 2 人吃素" }, value: { en: "not done", zh: "未完成" }, mark: "bad" }] } },
              { title: { en: "Now it is done", zh: "这次真的完成了" }, text: { en: "The model writes to the restaurant, ticks the last step and answers you.", zh: "模型联系餐厅，标记最后一步，然后回复你。" }, on: ["model", "world", "plan", "you"], flow: [{ from: "model", to: "world", label: { en: "2 vegetarians", zh: "2 人吃素" } }, { from: "model", to: "plan", label: { en: "all done", zh: "全部完成" } }, { from: "model", to: "you", label: { en: "lunch is set", zh: "已安排好" } }] },
            ],
          },
        },
        {
          type: "table",
          head: [{ en: "The task", zh: "任务" }, { en: "Is a plan worth it?", zh: "需要计划吗？" }],
          rows: [
            [{ en: "One question or one small change", zh: "一个问题，或一处小改动" }, { en: "No. Writing the list takes longer than the work", zh: "不需要。写清单比做事还费时间" }],
            [{ en: "Several parts that all have to be finished", zh: "包含几件事，每一件都要做完" }, { en: "Yes. An open step is easy to see", zh: "需要。哪一步没做，一眼就能看到" }],
            [{ en: "Steps that are hard to undo", zh: "有难以撤销的步骤" }, { en: "Yes, and approve it before the work starts", zh: "需要，而且动手前要先由你批准" }],
            [{ en: "Work that goes on for hours", zh: "要持续几小时的工作" }, { en: "Yes, saved in a file. See [Long jobs in production](/learn/long-running)", zh: "需要，并保存到文件里，见[长任务与上线](/learn/long-running)" }],
          ],
        },
        { type: "note", tone: "key", title: { en: "Newer models need the list less", zh: "较新的模型不太依赖清单" }, text: { en: "Newer Claude models keep track of many steps without a written list, so Claude Code no longer gives them its list tools by default. A plan is still useful to you: you can approve it, follow the progress and check what is left.", zh: "较新的 Claude 模型不写清单也能跟住多个步骤，所以 Claude Code 默认不再为它们提供清单工具。但计划对你仍然有用：你可以先批准，再了解进度，并检查还剩什么。" } },
      ],
    },
    {
      id: "when-it-does-not-stop",
      kind: "practice",
      title: { en: "When it does not stop", zh: "循环不停止时怎么办" },
      blocks: [
        { type: "p", text: { en: "A model can repeat an action that will never work. Nothing crashes, so without a limit the loop simply continues. Each step also sends a longer list than the one before, so late steps usually cost more than early ones.", zh: "模型有时会反复尝试一个不可能成功的操作。程序没有崩溃，所以如果没有上限，循环会一直执行下去。而且每一步发送的列表都比上一步长，越往后费用通常越高。" } },
        {
          type: "scene",
          scene: {
            title: { en: "The same failure, again and again", zh: "同样的失败，一次又一次" },
            cols: 4,
            rows: 1,
            nodes: [
              { id: "model", label: { en: "Model", zh: "模型" }, icon: "brain", tone: "model", col: 1, row: 1 },
              { id: "loop", label: { en: "Loop", zh: "循环" }, icon: "loop", tone: "harness", col: 2, row: 1 },
              { id: "db", label: { en: "Database", zh: "数据库" }, icon: "database", tone: "data", col: 3, row: 1 },
              { id: "you", label: { en: "You", zh: "你" }, icon: "user", tone: "human", col: 4, row: 1 },
            ],
            edges: [["model", "loop"], ["loop", "db"], ["loop", "you"]],
            steps: [
              { title: { en: "Step 4: it fails", zh: "第 4 步：失败" }, text: { en: "The test needs a database, and the database is switched off. The error goes back to the model.", zh: "测试需要数据库，而数据库没有启动。错误信息返回给模型。" }, on: ["model", "loop", "db"], flow: [{ from: "model", to: "loop", label: { en: "run the test", zh: "运行测试" } }, { from: "loop", to: "db", label: { en: "connect", zh: "连接" } }, { from: "db", to: "loop", label: { en: "no answer", zh: "没有回应" }, bad: true }], card: { title: { en: "What has happened so far", zh: "目前的情况" }, by: "harness", rows: [{ name: { en: "Step 4", zh: "第 4 步" }, value: { en: "database not running", zh: "数据库没有启动" }, mark: "bad" }] } },
              { title: { en: "Step 5: it tries the same thing", zh: "第 5 步：还是同样的做法" }, text: { en: "Nothing has changed, so the result cannot change either. The program has not crashed, so nothing stops it.", zh: "什么都没有变，结果也就不会变。程序没有崩溃，所以没有什么会让它停下。" }, on: ["model", "loop", "db"], flow: [{ from: "model", to: "loop", label: { en: "run the test", zh: "运行测试" } }, { from: "loop", to: "db", label: { en: "connect", zh: "连接" } }, { from: "db", to: "loop", label: { en: "no answer", zh: "没有回应" }, bad: true }], card: { title: { en: "What has happened so far", zh: "目前的情况" }, by: "harness", rows: [{ name: { en: "Step 4", zh: "第 4 步" }, value: { en: "database not running", zh: "数据库没有启动" }, mark: "bad" }, { name: { en: "Step 5", zh: "第 5 步" }, value: { en: "database not running", zh: "数据库没有启动" }, mark: "bad" }] } },
              { title: { en: "Step 6: and again", zh: "第 6 步：又来一次" }, text: { en: "Every step also sends the whole list again, so each useless try costs a little more than the last.", zh: "每一步还要把整个列表重新发送一遍，所以每次无用的尝试都比上一次更贵。" }, on: ["model", "loop", "db"], flow: [{ from: "model", to: "loop", label: { en: "run the test", zh: "运行测试" } }, { from: "loop", to: "db", label: { en: "connect", zh: "连接" } }, { from: "db", to: "loop", label: { en: "no answer", zh: "没有回应" }, bad: true }], card: { title: { en: "What has happened so far", zh: "目前的情况" }, by: "harness", rows: [{ name: { en: "Step 4", zh: "第 4 步" }, value: { en: "database not running", zh: "数据库没有启动" }, mark: "bad" }, { name: { en: "Step 5", zh: "第 5 步" }, value: { en: "database not running", zh: "数据库没有启动" }, mark: "bad" }, { name: { en: "Step 6", zh: "第 6 步" }, value: { en: "database not running", zh: "数据库没有启动" }, mark: "bad" }] } },
              { title: { en: "The brake works", zh: "限制生效" }, text: { en: "The harness counts. Three identical failures in a row, and it stops and asks you.", zh: "harness 一直在计数。连续三次完全相同的失败之后，它停下来找你。" }, on: ["loop", "you"], flow: [{ from: "loop", to: "you", label: { en: "please help", zh: "请帮忙" } }], card: { title: { en: "What you see", zh: "你看到的" }, by: "harness", rows: [{ name: { en: "Stopped after", zh: "停止原因" }, value: { en: "3 identical failures", zh: "连续 3 次相同的失败" } }], verdict: { good: false, text: { en: "The database is not running. Please start it.", zh: "数据库没有启动，请先启动它。" } } } },
            ],
          },
        },
        {
          type: "table",
          head: [{ en: "Brake", zh: "限制方式" }, { en: "What it catches", zh: "能拦住什么" }],
          rows: [
            [{ en: "Step limit", zh: "步数上限" }, { en: "Any run that goes on too long", zh: "任何持续过久的运行" }],
            [{ en: "Time and cost limit", zh: "时间和费用上限" }, { en: "A few steps that are very slow or very expensive", zh: "步数不多，但特别慢或特别贵的情况" }],
            [{ en: "Repeat check", zh: "重复检查" }, { en: "The same call failing again and again", zh: "同一个调用一再失败" }],
            [{ en: "Stop button", zh: "停止按钮" }, { en: "Anything a person notices first", zh: "人比程序先察觉到的任何问题" }],
          ],
        },
        { type: "p", text: { en: "Choose the first step limit from real runs. If good runs need about 8 steps, 20 leaves room and still catches a stuck one. When the limit is reached, save the messages and tell the user what was done and what is left.", zh: "步数上限可以根据真实运行来估计。如果正常任务大约要 8 步，设成 20 就既有余量，又能拦住卡死的情况。到达上限时，保存消息列表，并告诉用户完成了什么、还剩什么。" } },
        { type: "note", tone: "warn", title: { en: "“Finished” is only a claim", zh: "“已完成”只是模型的说法" }, text: { en: "`end_turn` means the model stopped writing. It does not prove that the test passes. When a result can be checked by code, let the harness run the check before it reports success.", zh: "`end_turn` 只表示模型停止输出，并不能证明测试已经通过。凡是能用代码验证的结果，就让 harness 验证之后再报告成功。" } },
      ],
    },
  ],
  tools: [
    { name: "Claude SDK tool runner", brand: "claude", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner", text: { en: "The same loop, already written, inside the official SDK (beta). It accepts a `max_iterations` limit. Use it once you understand the loop by hand.", zh: "官方 SDK 里写好的同一个循环（测试版），可以设置 `max_iterations` 上限。建议先自己写一遍，理解循环之后再使用。" } },
    { name: "Claude Agent SDK", brand: "claude-code", url: "https://code.claude.com/docs/en/agent-sdk/overview", text: { en: "The loop of Claude Code as a library, with file and shell tools included.", zh: "以库的形式提供 Claude Code 的循环，自带读写文件和执行命令的工具。" } },
  ],
  quiz: [
    { q: { en: "Why does step 20 usually cost more than step 2?", zh: "为什么第 20 步的费用通常比第 2 步高？" }, options: [{ en: "The whole message list is sent again, and it has grown", zh: "每次都要重发整个消息列表，而列表已经变长" }, { en: "The model has to think longer about later steps", zh: "模型在后面的步骤需要思考更长时间" }, { en: "Each tool costs more every time it is used", zh: "同一个工具每多用一次，费用就会提高" }], answer: 0, miss: { 1: { en: "Some steps need more thinking than others, but that does not depend on their number.", zh: "有些步骤确实需要更多思考，但这和它是第几步无关。" }, 2: { en: "A tool has no rising price. Look at what is sent to the model on each call.", zh: "工具不会越用越贵。请留意每次调用时发送给模型的内容。" } }, why: { en: "The model keeps nothing between calls, so earlier messages and results must be sent every time.", zh: "两次调用之间模型不保留任何内容，所以之前的消息和结果每次都要重新发送。" } },
    { q: { en: "A run can end with `end_turn` while the test still fails.", zh: "一次运行可能以 `end_turn` 结束，而测试仍然没有通过。" }, answer: true, why: { en: "`end_turn` only says that the model stopped writing. The harness should run the test before it reports success.", zh: "`end_turn` 只说明模型停止输出。harness 应该先运行测试，再报告成功。" } },
    { q: { en: "A reply has the stop reason `max_tokens` and ends with a tool request. What is safest?", zh: "一次回复的停止原因是 `max_tokens`，末尾有一个工具请求。怎样处理最稳妥？" }, options: [{ en: "Run the tool, since the model asked for it", zh: "执行工具，因为模型已经请求" }, { en: "Return the text as the final answer", zh: "把文字作为最终答案返回" }, { en: "Do not run it; ask again with a higher limit", zh: "不执行，提高上限后重新请求" }], answer: 2, miss: { 0: { en: "The request may be incomplete, for example half a file. Running it could do damage.", zh: "请求可能不完整，例如只有半个文件，直接执行可能造成破坏。" }, 1: { en: "The model had not finished. It was about to use a tool.", zh: "模型还没有完成，它正准备使用工具。" } }, why: { en: "The reply was cut off, so the tool input may be missing its end.", zh: "回复被截断了，工具的输入可能缺少后半部分。" } },
    { q: { en: "An agent keeps making the same failing call. Which measures make sure that the run ends? Select all that apply.", zh: "Agent 不断重复同一个失败的调用。哪些措施能确保这次运行结束？" }, options: [{ en: "A step limit in the loop", zh: "在循环中设置步数上限" }, { en: "A line in the task asking it not to repeat itself", zh: "在任务里写明不要重复操作" }, { en: "A check that stops after three identical failures", zh: "同一调用失败三次就停止的检查" }, { en: "A limit on the cost of the run", zh: "为这次运行设置费用上限" }], answer: [0, 2, 3], miss: { 1: { en: "This is only a request to the model. It may help, but it cannot guarantee that the run ends.", zh: "这只是对模型的要求，可能有帮助，但不能保证运行一定结束。" } }, why: { en: "These three are enforced by your code, which decides when to stop. A line in the task is only text for the model, and it may still repeat the call.", zh: "这三项由你的代码执行，何时停止由代码决定。写在任务里的要求只是给模型看的文字，它仍可能重复调用。" } },
    { q: { en: "An agent has to prepare a trip with six separate bookings. What is the main benefit of a written plan here?", zh: "一个 agent 要为一次旅行完成六项预订。列出计划的主要好处是什么？" }, options: [{ en: "The model can no longer make a wrong booking", zh: "模型不会再订错" }, { en: "Anyone can see which bookings are still open", zh: "哪几项还没订，一看便知" }, { en: "The run no longer needs a step limit", zh: "运行不再需要步数上限" }], answer: 1, miss: { 0: { en: "A plan lists what to do. It does not check whether each step was done correctly.", zh: "计划只列出要做什么，不会检查每一步做得对不对。" }, 2: { en: "A model can get stuck on one step of a plan and repeat it.", zh: "模型仍可能卡在计划中的某一步，反复尝试。" } }, why: { en: "The harness and you can both compare the list with the work, so an open step is noticed before the agent reports success.", zh: "harness 和你都可以拿清单对照实际进度，在 agent 报告完成之前就能发现漏掉的步骤。" } },
  ],
  sources: [
    { label: "Claude docs: Stop reasons and fallback", url: "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons" },
    { label: "Claude docs: Handle tool calls", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls" },
    { label: "Claude Agent SDK: Track todos", url: "https://code.claude.com/docs/en/agent-sdk/todo-tracking" },
    { label: "Claude docs: Tool runner", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner" },
  ],
};
