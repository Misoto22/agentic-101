import type { LessonBody } from "../types";

export const modelVsHarness: LessonBody | null = {
  essence: {
    en: "The model decides what to do next. The harness is the program that carries out the decision.",
    zh: "模型决定下一步做什么，harness 是执行这个决定的程序。",
  },
  sections: [
    {
      id: "two-things",
      kind: "idea",
      title: { en: "Two things people call “AI”", zh: "人们所说的“AI”包含两样东西" },
      blocks: [
        { type: "p", text: { en: "Say you ask Claude Code to fix a failing test. It opens files, edits one, runs the test again and tells you it passes. Two separate things did that work.", zh: "假设你让 Claude Code 修一个失败的测试。它打开文件，改了一处，重新运行测试，然后告诉你通过了。完成这项工作的是两样不同的东西。" } },
        {
          type: "terms",
          items: [
            { term: { en: "Model", zh: "模型" }, icon: "brain", text: { en: "The part that thinks, such as Opus 5.6. It receives text and returns text. It cannot open a file, run a test, or remember your last message by itself.", zh: "负责思考的部分，例如 Opus 5.6。它收到文字，返回文字。它自己不能打开文件，不能运行测试，也记不住你的上一句话。" } },
            { term: { en: "Harness", zh: "Harness" }, icon: "harness", text: { en: "The program around the model, such as Claude Code. It sends text to the model, reads the answer, does what it asks, and sends back the result.", zh: "包在模型外面的程序，例如 Claude Code。它把文字发给模型，读取回答，按要求执行，再把结果发回去。" } },
          ],
        },
        { type: "p", text: { en: "Together they make an **agent**: a model working in a loop inside a harness. You give it a goal. It takes a step, looks at the result and decides on the next one, until the job is done or it needs you.", zh: "两者合在一起，就是一个 **agent**：模型在 harness 里循环工作。你给出目标，它每走一步就查看结果，再决定下一步，直到任务完成，或者需要你来决定。" } },
        { type: "p", text: { en: "The word comes from horses. A harness is the set of straps that turns a strong animal into something that can pull a cart. The strength was there already. The harness gives it a direction and a load.", zh: "harness 原意是马具。马本来就有力气，套上马具，力气才有了方向，才能拉车。模型和 harness 的关系也是这样。" } },
      ],
    },
    {
      id: "watch-it-work",
      kind: "mechanism",
      title: { en: "Watch one request go through", zh: "一次请求的完整过程" },
      blocks: [
        { type: "p", text: { en: "Follow who does what. Notice that the model never touches the file.", zh: "留意每一步是谁做的。你会发现，模型始终没有接触过文件。" } },
        {
          type: "scene",
          scene: {
            title: { en: "“Fix the failing test”", zh: "“修好这个失败的测试”" },
            cols: 4,
            rows: 2,
            nodes: [
              { id: "you", label: { en: "You", zh: "你" }, icon: "user", tone: "human", col: 1, row: 1 },
              { id: "harness", label: { en: "Harness", zh: "Harness" }, icon: "harness", tone: "harness", col: 2, row: 1 },
              { id: "model", label: { en: "Model", zh: "模型" }, icon: "brain", tone: "model", col: 4, row: 1 },
              { id: "files", label: { en: "Your project", zh: "你的项目" }, icon: "folder", tone: "tool", col: 2, row: 2 },
            ],
            edges: [["you", "harness"], ["harness", "model"], ["harness", "files"]],
            steps: [
              { title: { en: "You ask", zh: "你提出要求" }, text: { en: "Your sentence goes to the harness, not to the model.", zh: "这句话先到 harness，而不是直接到模型。" }, on: ["you", "harness"], flow: [{ from: "you", to: "harness", label: { en: "request", zh: "要求" } }] },
              {
                title: { en: "The harness packs a message", zh: "Harness 打包消息" },
                text: { en: "It adds instructions and a list of tools, then sends everything to the model.", zh: "它加上说明和可用工具的清单，一起发给模型。" },
                on: ["harness", "model"],
                flow: [{ from: "harness", to: "model", label: { en: "text", zh: "文字" } }],
                card: { title: { en: "What the model receives", zh: "模型收到的内容" }, by: "harness", rows: [{ name: { en: "Instructions", zh: "说明" }, value: { en: "You are a coding agent...", zh: "你是一个编程 agent……" } }, { name: { en: "Tools it may ask for", zh: "可以请求的工具" }, value: { en: "read_file, edit_file, run", zh: "read_file, edit_file, run" } }, { name: { en: "Your message", zh: "你的消息" }, value: { en: "Fix the failing test", zh: "修好失败的测试" } }] },
              },
              {
                title: { en: "The model answers with a wish", zh: "模型返回一个“请求”" },
                text: { en: "It writes down which tool it wants. That is still only text. Nothing has run yet.", zh: "它写下想用哪个工具。这仍然只是文字，此时什么都还没有执行。" },
                on: ["model", "harness"],
                flow: [{ from: "model", to: "harness", label: { en: "tool request", zh: "工具请求" } }],
                card: { title: { en: "What the model returns", zh: "模型返回的内容" }, by: "model", rows: [{ name: { en: "This is", zh: "类型" }, value: { en: "a request to use a tool", zh: "使用工具的请求" } }, { name: { en: "Tool", zh: "工具" }, value: { en: "read_file", zh: "read_file" } }, { name: { en: "File", zh: "文件" }, value: { en: "tests/cart.test.ts", zh: "tests/cart.test.ts" } }] },
              },
              { title: { en: "The harness does it", zh: "Harness 执行请求" }, text: { en: "It checks that this is allowed, then opens the file on your computer.", zh: "它先确认这个动作被允许，再在你的电脑上打开文件。" }, on: ["harness", "files"], flow: [{ from: "harness", to: "files", label: { en: "open file", zh: "打开文件" } }] },
              { title: { en: "The result goes back", zh: "返回结果" }, text: { en: "The harness sends the file text to the model and asks again. This repeats until the model has nothing left to request.", zh: "harness 把文件内容发给模型，再问一次。如此反复，直到模型不再提出请求。" }, on: ["harness", "model"], flow: [{ from: "harness", to: "model", label: { en: "file text", zh: "文件内容" } }] },
              { title: { en: "You get the answer", zh: "你得到答案" }, text: { en: "The model writes a final message. The harness shows it to you.", zh: "模型写出最后一段话，由 harness 显示给你。" }, on: ["you", "harness", "model"], flow: [{ from: "harness", to: "you", label: { en: "“It passes now”", zh: "“现在通过了”" } }] },
            ],
          },
        },
      ],
    },
    {
      id: "sort-them",
      kind: "example",
      title: { en: "Model, harness, or neither?", zh: "是模型，是 harness，还是都不是？" },
      blocks: [
        {
          type: "sorter",
          data: {
            prompt: { en: "Put each name where it belongs. The reason appears after you choose.", zh: "把每个名字放到对应的类别，选择后会显示原因。" },
            bins: [
              { id: "model", label: { en: "Model", zh: "模型" }, tone: "model" },
              { id: "harness", label: { en: "Harness", zh: "Harness" }, tone: "harness" },
              { id: "neither", label: { en: "Neither", zh: "都不是" }, tone: "neutral" },
            ],
            items: [
              { label: { en: "Opus 5.6", zh: "Opus 5.6" }, bin: "model", brand: "claude", why: { en: "It turns text into text. Many different programs can use it.", zh: "它把文字变成文字，很多不同的程序都可以使用它。" } },
              { label: { en: "Claude Code", zh: "Claude Code" }, bin: "harness", brand: "claude-code", why: { en: "It runs the loop, the tools and the permission checks. You can switch the model inside it.", zh: "它负责循环、工具和权限检查，里面用的模型可以换。" } },
              { label: { en: "Grok Build (was Cursor)", zh: "Grok Build（原 Cursor）" }, bin: "harness", brand: "cursor", why: { en: "An editor with an agent harness inside. It offers models from several companies.", zh: "它是一个内置 agent harness 的编辑器，可以选用多家公司的模型。" } },
              { label: { en: "DeepSeek V4.1", zh: "DeepSeek V4.1" }, bin: "model", brand: "deepseek", why: { en: "A model with open weights. You still need a harness to make it act.", zh: "它是开放权重的模型，要让它执行操作，仍然需要一个 harness。" } },
              { label: { en: "MCP", zh: "MCP" }, bin: "neither", brand: "mcp", why: { en: "A protocol: an agreed way for a harness to talk to tools.", zh: "它是一种协议，约定了 harness 和工具之间怎样通信。" } },
              { label: { en: "PostgreSQL", zh: "PostgreSQL" }, bin: "neither", brand: "postgres", why: { en: "A database. An agent may use it, through a tool the harness provides.", zh: "它是数据库。agent 可以通过 harness 提供的工具来使用它。" } },
            ],
          },
        },
      ],
    },
    {
      id: "why-it-matters",
      kind: "practice",
      title: { en: "Why the difference is useful", zh: "区分两者有什么用" },
      blocks: [
        { type: "p", text: { en: "When an agent fails, the first question is which half failed. The fix is different.", zh: "Agent 出错时，先判断是哪一部分的问题，因为解决方法不同。" } },
        {
          type: "table",
          head: [{ en: "What you see", zh: "你看到的现象" }, { en: "Usually", zh: "通常是" }, { en: "What to try", zh: "可以怎么做" }],
          rows: [
            [{ en: "It misreads a clear instruction", zh: "指令很清楚，它仍然理解错" }, { en: "Model", zh: "模型" }, { en: "A stronger model, or a simpler task", zh: "换更强的模型，或把任务拆小" }],
            [{ en: "It never looked at the right file", zh: "它没有查看相关的文件" }, { en: "Harness", zh: "Harness" }, { en: "Better search tools or context", zh: "改进搜索工具或上下文" }],
            [{ en: "It forgot what you agreed earlier", zh: "它忘了之前约定的事" }, { en: "Harness", zh: "Harness" }, { en: "Memory, or a better summary", zh: "加记忆，或改进摘要" }],
            [{ en: "It ran a command it should not have", zh: "它执行了不该执行的命令" }, { en: "Harness", zh: "Harness" }, { en: "Permission rules", zh: "设置权限规则" }],
          ],
        },
        { type: "note", tone: "key", title: { en: "Remember", zh: "记住" }, text: { en: "You usually cannot change the model. You can change everything about the harness. That is why most agentic engineering is harness engineering.", zh: "你通常无法改变模型，但可以改变 harness 的每个部分。所以 agentic engineering 的大部分工作是 harness engineering。" } },
      ],
    },
  ],
  tools: [
    { name: "Claude Code", brand: "claude-code", url: "https://code.claude.com/docs", text: { en: "A ready-made harness for coding. Useful for seeing what a harness does before you build one.", zh: "现成的编程 harness。自己构建之前，可以先用它了解 harness 的作用。" } },
    { name: "Claude API", brand: "claude", url: "https://platform.claude.com/docs", text: { en: "Direct access to the model. You bring the harness.", zh: "直接调用模型，harness 由你自己来写。" } },
  ],
  quiz: [
    { q: { en: "You switch Claude Code from Opus 5.6 to Sonnet 5.6. What changed?", zh: "你在 Claude Code 里把 Opus 5.6 换成 Sonnet 5.6。改变的是什么？" }, options: [{ en: "The harness", zh: "harness" }, { en: "The model", zh: "模型" }, { en: "Both", zh: "两者都变了" }], answer: 1, miss: { 0: { en: "Claude Code is the harness, and you are still using it.", zh: "Claude Code 就是 harness，而你仍然在使用它。" }, 2: { en: "Only one of the two was replaced. Think about which one Claude Code is.", zh: "两者只换了一个。想一想，Claude Code 属于哪一个？" } }, why: { en: "The program, its tools and its rules stay the same. Only the part that decides is different.", zh: "程序、工具和规则都没有变，更换的只是做决定的部分。" } },
    { q: { en: "When the model returns a request to read a file, the file has already been opened.", zh: "模型返回“读取文件”的请求时，文件已经被打开了。" }, answer: false, why: { en: "The request is only text. The harness checks it, opens the file and sends the content back.", zh: "这个请求只是文字。harness 检查之后才会打开文件，并把内容发回给模型。" } },
    { q: { en: "An agent ran a command that it should never run in your project. Which change addresses this most directly?", zh: "Agent 在你的项目里执行了一条不该执行的命令。哪种改动能最直接地解决这个问题？" }, options: [{ en: "Switch to a stronger model", zh: "换成更强的模型" }, { en: "Give the agent more memory", zh: "为 agent 增加记忆" }, { en: "Set permission rules in the harness", zh: "在 harness 里设置权限规则" }], answer: 2, miss: { 0: { en: "A stronger model makes fewer mistakes, but nothing stops the command when it does make one.", zh: "更强的模型犯错更少，但它一旦犯错，仍然没有任何东西能拦住命令。" }, 1: { en: "Memory gives the model more to read. It does not stop a command.", zh: "记忆只是让模型多读到一些内容，不能拦住命令。" } }, why: { en: "The harness carries out commands, so it is the place to refuse them. A stronger model still only writes requests.", zh: "命令由 harness 执行，所以应该在这里拦截。更强的模型仍然只是写出请求。" } },
    { q: { en: "An agent is fixing a failing test. Which parts of the work does the harness do? Choose all that apply.", zh: "Agent 正在修复一个失败的测试。哪些工作由 harness 完成？" }, options: [{ en: "Send the list of tools to the model", zh: "把工具清单发给模型" }, { en: "Check whether an action is allowed", zh: "检查某个动作是否被允许" }, { en: "Decide which file to read next", zh: "决定下一步读取哪个文件" }, { en: "Run the test on the computer", zh: "在电脑上运行测试" }], answer: [0, 1, 3], miss: { 2: { en: "Choosing the next file is a decision, and decisions come from the model.", zh: "选择读取哪个文件是在做决定，而做决定的是模型。" } }, why: { en: "The harness prepares messages, checks permissions and runs tools. Deciding which file to read is the model's part, even though the harness then opens it.", zh: "harness 负责准备消息、检查权限和运行工具。打开文件的虽然是 harness，但决定读取哪个文件的是模型。" } },
  ],
  sources: [
    { label: "Claude Code: How Claude Code works", url: "https://code.claude.com/docs/en/how-claude-code-works" },
    { label: "Anthropic: Building effective agents", url: "https://www.anthropic.com/engineering/building-effective-agents" },
  ],
};
