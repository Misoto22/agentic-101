import type { LessonBody } from "../types";

export const agentLoop: LessonBody | null = {
  essence: {
    en: "An agent is a model called again and again by a loop. The loop, which is your code, decides when to stop.",
    zh: "Agent 就是在循环里反复调用模型。什么时候停，由循环说了算，而循环是你写的代码。",
  },
  sections: [
    {
      id: "one-call-is-not-enough",
      kind: "idea",
      title: { en: "One call is not enough", zh: "只调用一次，不够用" },
      blocks: [
        { type: "p", text: { en: "Ask a model to fix a failing test and it can answer once. But it has not seen the test yet. After it reads the test, it needs to see the code. After it edits the code, it needs to see whether the test passes. Each new fact calls for a new decision.", zh: "让模型修一个失败的测试，它可以马上回答一次，可这时它还没看过测试。读了测试，还得看代码；改了代码，还得知道测试过没过。每多知道一件事，就要重新做一次决定。" } },
        { type: "p", text: { en: "So the harness calls the model in a loop. Each time round is called a **step**: the model decides, the harness acts, and the result is added to the conversation.", zh: "所以 harness 会在循环里调用模型。每转一圈叫**一步**：模型做决定，harness 去执行，再把结果加进对话。" } },
        {
          type: "terms",
          items: [
            { term: { en: "Messages", zh: "消息列表" }, icon: "chats", text: { en: "The conversation so far, kept by your program and sent with every call. It grows on every step.", zh: "到目前为止的对话，由你的程序保存，每次调用都一起发出去。每走一步，它就变长一点。" } },
            { term: { en: "Stop reason", zh: "停止原因" }, icon: "flag", text: { en: "A field in every model reply, `stop_reason`, that says why the model stopped writing. The loop reads it to choose what to do next.", zh: "模型每次回复都带的字段 `stop_reason`，说明它为什么停笔。循环靠它决定接下来做什么。" } },
            { term: { en: "Step limit", zh: "步数上限" }, icon: "hand", text: { en: "The largest number of steps you allow. When it is reached, the loop ends even if the model wants to continue.", zh: "你允许它最多走多少步。到了上限，就算模型还想继续，循环也会结束。" } },
          ],
        },
      ],
    },
    {
      id: "one-turn-of-the-loop",
      kind: "mechanism",
      title: { en: "Go round the loop", zh: "跟着循环转一圈" },
      blocks: [
        { type: "p", text: { en: "Watch the message list. It is the only thing carried from one step to the next.", zh: "盯住消息列表。从这一步带到下一步的，只有它。" } },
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
              { title: { en: "The task goes in", zh: "放入任务" }, text: { en: "The list starts with one message: your request.", zh: "列表里先只有一条消息，就是你的要求。" }, on: ["you", "messages"], flow: [{ from: "you", to: "messages", label: { en: "fix the test", zh: "修好测试" } }] },
              { title: { en: "The model reads it all", zh: "模型读完整个列表" }, text: { en: "Every call sends the whole list, because the model remembers nothing between calls.", zh: "每次调用都发送完整列表，因为两次调用之间，模型什么都不记得。" }, on: ["messages", "model"], flow: [{ from: "messages", to: "model", label: { en: "1 message", zh: "1 条消息" } }] },
              {
                title: { en: "It asks for a tool", zh: "它请求使用工具" },
                text: { en: "The stop reason is `tool_use`. The loop takes this as “run it and come back”.", zh: "停止原因是 `tool_use`。循环据此知道：执行工具，然后再回来。" },
                on: ["model", "check"],
                flow: [{ from: "model", to: "check", label: { en: "tool_use", zh: "tool_use" } }],
                panel: { title: { en: "Reply 1", zh: "第 1 次回复" }, code: '{\n  "stop_reason": "tool_use",\n  "content": [{\n    "type": "tool_use",\n    "id": "toolu_01",\n    "name": "run_tests",\n    "input": { "file": "cart.test.ts" }\n  }]\n}' },
              },
              { title: { en: "The tool runs", zh: "执行工具" }, text: { en: "Your code starts the test. The model is not running at this moment.", zh: "你的代码运行测试。这段时间里，模型并没有在工作。" }, on: ["check", "tools"], flow: [{ from: "check", to: "tools", label: { en: "run_tests", zh: "run_tests" } }] },
              {
                title: { en: "The list grows", zh: "列表变长" },
                text: { en: "The request and its result are added, so the next call can see both.", zh: "请求和结果都加进列表，下一次调用就能看到它们。" },
                on: ["tools", "messages"],
                flow: [{ from: "tools", to: "messages", label: { en: "test output", zh: "测试输出" } }],
                panel: { title: { en: "The list now", zh: "现在的列表" }, code: 'user       Fix the failing test\nassistant  tool_use   run_tests\nuser       tool_result\n           FAIL expected 90, got 100' },
              },
              { title: { en: "Round again", zh: "再转一圈" }, text: { en: "With the error in view, the model asks for an edit that also runs the test. This time it passes.", zh: "看到报错后，模型请求修改代码并重跑测试。这一次通过了。" }, on: ["messages", "model", "check", "tools"], flow: [{ from: "messages", to: "model", label: { en: "3 messages", zh: "3 条消息" } }, { from: "model", to: "check", label: { en: "tool_use", zh: "tool_use" } }, { from: "check", to: "tools", label: { en: "edit_and_test", zh: "改代码并测试" } }, { from: "tools", to: "messages", label: { en: "PASS", zh: "测试通过" } }] },
              { title: { en: "The model is done", zh: "模型说完了" }, text: { en: "It replies without a tool request. The stop reason is `end_turn`, so the loop ends and returns the text.", zh: "这次回复里没有工具请求，停止原因是 `end_turn`。循环结束，把文字交给你。" }, on: ["model", "check", "answer"], flow: [{ from: "model", to: "check", label: { en: "end_turn", zh: "end_turn" } }, { from: "check", to: "answer", label: { en: "final text", zh: "最后的回答" } }] },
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
            { en: "There are three ways out: a finished answer, an unexpected stop, and the step limit.", zh: "出口有三个：正常答完、意外停下、达到步数上限。" },
            { en: "The reply goes into the list unchanged. The next call needs the original tool request and its `id`.", zh: "模型的回复要原样放进列表，因为下一次调用需要看到原来的工具请求和它的 `id`。" },
            { en: "Tool results are sent as a `user` message. Here, “user” means your side of the conversation, not a person typing.", zh: "工具结果以 `user` 消息发送。这里的 user 指对话里你的程序这一方，不一定是真人在打字。" },
          ],
        },
        {
          type: "sorter",
          data: {
            prompt: { en: "The model has just replied. What should the loop do?", zh: "模型刚刚回复。循环接下来该怎么做？" },
            bins: [
              { id: "continue", label: { en: "Go round again", zh: "再转一圈" }, tone: "harness" },
              { id: "finish", label: { en: "Return the answer", zh: "返回答案" }, tone: "human" },
              { id: "handle", label: { en: "Stop and handle it", zh: "停下来处理" }, tone: "neutral" },
            ],
            items: [
              { label: { en: "tool_use", zh: "tool_use" }, bin: "continue", icon: "tool", why: { en: "Run the tools, add their results, and call the model again.", zh: "执行工具，加上结果，再调用模型。" } },
              { label: { en: "max_tokens", zh: "max_tokens" }, bin: "handle", icon: "scissors", why: { en: "The reply was cut off at your length limit. A tool request at the end may be incomplete, so do not run it.", zh: "回复碰到了你设的长度上限，被截断了。末尾的工具请求可能不完整，不要执行。" } },
              { label: { en: "end_turn", zh: "end_turn" }, bin: "finish", icon: "check", why: { en: "The model finished its reply by itself.", zh: "模型自己把话说完了。" } },
              { label: { en: "refusal", zh: "refusal" }, bin: "handle", icon: "hand", why: { en: "The model declined. Sending the same thing again in a loop is not a plan. Tell the user, or use a fallback you chose in advance.", zh: "模型拒绝了请求。原样重发解决不了问题，应该告诉用户，或改用事先准备好的后备方案。" } },
              { label: { en: "pause_turn", zh: "pause_turn" }, bin: "continue", icon: "hourglass", why: { en: "This appears only with tools that run on Anthropic's servers, such as web search. Send the reply back to let it continue. The short loop above does not use such tools.", zh: "只有使用在 Anthropic 服务器上运行的工具（如网页搜索）时才会出现。把回复发回去，它就会接着做。上面的短循环没有用到这类工具。" } },
            ],
          },
        },
      ],
    },
    {
      id: "when-it-does-not-stop",
      kind: "practice",
      title: { en: "When it does not stop", zh: "如果它停不下来" },
      blocks: [
        { type: "p", text: { en: "A model can repeat an action that will never work. Nothing crashes, so without a limit the loop simply continues. Each step also sends a longer list than the one before, so late steps usually cost more than early ones.", zh: "模型有时会反复做一件注定不会成功的事。程序没有崩溃，所以如果没有上限，循环就会一直转下去。而且每一步发送的列表都比上一步长，越往后通常越贵。" } },
        { type: "code", lang: "bash", title: { en: "Log of a stuck run", zh: "一次卡住的运行日志" }, code: "step 4  run_tests(cart.test.ts)  ERROR database not running\nstep 5  run_tests(cart.test.ts)  ERROR database not running\nstep 6  run_tests(cart.test.ts)  ERROR database not running\nstop    same call failed 3 times" },
        {
          type: "table",
          head: [{ en: "Brake", zh: "刹车" }, { en: "What it catches", zh: "能拦住什么" }],
          rows: [
            [{ en: "Step limit", zh: "步数上限" }, { en: "Any run that goes on too long", zh: "一切走得太久的运行" }],
            [{ en: "Time and cost limit", zh: "时间和费用上限" }, { en: "A few steps that are very slow or very expensive", zh: "步数不多，但特别慢或特别贵的情况" }],
            [{ en: "Repeat check", zh: "重复检查" }, { en: "The same call failing again and again", zh: "同一个调用一再失败" }],
            [{ en: "Stop button", zh: "停止按钮" }, { en: "Anything a person notices first", zh: "人先发现的任何问题" }],
          ],
        },
        { type: "p", text: { en: "Choose the first step limit from real runs. If good runs need about 8 steps, 20 leaves room and still catches a stuck one. When the limit is reached, save the messages and tell the user what was done and what is left.", zh: "步数上限可以从真实运行里估出来。如果正常任务大约要 8 步，设成 20 就既有余量，又能拦住卡死的情况。到达上限时，保存消息列表，并告诉用户做完了什么、还剩什么。" } },
        { type: "note", tone: "warn", title: { en: "“Finished” is only a claim", zh: "“做完了”只是模型的说法" }, text: { en: "`end_turn` means the model stopped writing. It does not prove that the test passes. When a result can be checked by code, let the harness run the check before it reports success.", zh: "`end_turn` 只表示模型不再往下写，并不能证明测试真的通过。凡是能用代码验证的结果，就让 harness 验证之后再报告成功。" } },
      ],
    },
  ],
  tools: [
    { name: "Claude SDK tool runner", brand: "claude", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner", text: { en: "The same loop, already written, inside the official SDK (beta). It accepts a `max_iterations` limit. Use it once you understand the loop by hand.", zh: "官方 SDK 里写好的同一个循环（测试版），可以设置 `max_iterations` 上限。先亲手弄懂循环，再用它省事。" } },
    { name: "Claude Agent SDK", brand: "claude-code", url: "https://code.claude.com/docs/en/agent-sdk/overview", text: { en: "The loop of Claude Code as a library, with file and shell tools included.", zh: "把 Claude Code 的循环做成了库，自带读写文件和执行命令的工具。" } },
  ],
  quiz: [
    { q: { en: "A reply has the stop reason `max_tokens` and ends with a tool request. What is safest?", zh: "一次回复的停止原因是 `max_tokens`，末尾有一个工具请求。怎么做最稳妥？" }, options: [{ en: "Run the tool, since the model asked for it", zh: "执行工具，反正模型已经请求了" }, { en: "Return the text as the final answer", zh: "把文字当作最终答案返回" }, { en: "Do not run it; ask again with a higher limit", zh: "不执行，调高上限后重新请求" }], answer: 2, why: { en: "The reply was cut off, so the tool input may be missing its end.", zh: "回复被截断了，工具的输入可能缺了后半段。" } },
    { q: { en: "Why does step 20 usually cost more than step 2?", zh: "为什么第 20 步通常比第 2 步贵？" }, options: [{ en: "The whole message list is sent again, and it has grown", zh: "每次都要重发整个消息列表，而它已经变长了" }, { en: "The model gets tired and thinks longer", zh: "模型累了，要想更久" }, { en: "Tools charge more each time", zh: "工具每用一次就涨价" }], answer: 0, why: { en: "The model keeps nothing between calls, so earlier messages and results must be sent every time.", zh: "两次调用之间模型什么都不保留，所以之前的消息和结果每次都得重新发送。" } },
    { q: { en: "Where does the step limit have to live to be reliable?", zh: "步数上限写在哪里才可靠？" }, options: [{ en: "In the instructions to the model", zh: "写在给模型的说明里" }, { en: "In the loop's code", zh: "写在循环的代码里" }, { en: "In a tool description", zh: "写在工具说明里" }], answer: 1, why: { en: "The model may miscount or ignore a written instruction. The loop's counter always runs.", zh: "写给模型的要求，它可能数错，也可能忽略。循环里的计数器每次都会执行。" } },
  ],
  sources: [
    { label: "Claude docs: Stop reasons and fallback", url: "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons" },
    { label: "Claude docs: Handle tool calls", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls" },
    { label: "Claude docs: Tool runner", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner" },
  ],
};
