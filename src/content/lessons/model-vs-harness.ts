import type { LessonBody } from "../types";

export const modelVsHarness: LessonBody | null = {
  essence: {
    en: "The model decides what to do next. The harness is the program that lets that decision happen.",
    zh: "模型决定下一步做什么，harness 是让这个决定真正发生的程序。",
  },
  sections: [
    {
      id: "two-things",
      kind: "idea",
      title: { en: "Two things people call “AI”", zh: "大家说的“AI”，其实是两样东西" },
      blocks: [
        { type: "p", text: { en: "Say you ask Claude Code to fix a failing test. It opens files, edits one, runs the test again and tells you it passes. Two separate things did that work.", zh: "假设你让 Claude Code 修一个失败的测试。它打开文件，改了一处，重新跑测试，然后告诉你通过了。做这件事的，其实是两样东西。" } },
        {
          type: "terms",
          items: [
            { term: { en: "Model", zh: "模型" }, icon: "brain", text: { en: "The part that thinks, such as Opus 5.6. It receives text and returns text. It cannot open a file, run a test, or remember your last message by itself.", zh: "负责思考的部分，例如 Opus 5.6。它收到文字，返回文字。单靠它自己，打不开文件，跑不了测试，也记不住你的上一句话。" } },
            { term: { en: "Harness", zh: "Harness" }, icon: "harness", text: { en: "Claude Code. An ordinary program that sends text to the model, reads the answer, does what it asks, and sends back the result.", zh: "Claude Code。它是一个普通程序：把文字发给模型，读取回答，照着去做，再把结果发回去。" } },
          ],
        },
        { type: "p", text: { en: "The word comes from horses. A harness is the set of straps that turns a strong animal into something that can pull a cart. The strength was there already. The harness gives it a direction and a load.", zh: "harness 原意是马具。马本来就有力气，套上马具，力气才有了方向，才能拉车。模型和 harness 的关系也是这样。" } },
      ],
    },
    {
      id: "watch-it-work",
      kind: "mechanism",
      title: { en: "Watch one request go through", zh: "看一次请求怎么走完" },
      blocks: [
        { type: "p", text: { en: "Follow who does what. Notice that the model never touches the file.", zh: "留意每一步是谁做的。你会发现，模型从头到尾没有碰过文件。" } },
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
                panel: { title: { en: "What the model receives", zh: "模型收到的内容" }, code: '{\n  "system": "You are a coding agent...",\n  "tools": ["read_file", "edit_file", "run"],\n  "messages": [\n    { "role": "user",\n      "content": "Fix the failing test" }\n  ]\n}' },
              },
              {
                title: { en: "The model answers with a wish", zh: "模型回了一个“请求”" },
                text: { en: "It writes down which tool it wants. That is still only text. Nothing has run yet.", zh: "它写下想用哪个工具。这仍然只是文字，此时什么都还没有执行。" },
                on: ["model", "harness"],
                flow: [{ from: "model", to: "harness", label: { en: "tool request", zh: "工具请求" } }],
                panel: { title: { en: "What the model returns", zh: "模型返回的内容" }, code: '{\n  "type": "tool_use",\n  "name": "read_file",\n  "input": { "path": "tests/cart.test.ts" }\n}' },
              },
              { title: { en: "The harness does it", zh: "Harness 动手执行" }, text: { en: "It checks that this is allowed, then opens the file on your computer.", zh: "它先确认这个动作被允许，再在你的电脑上打开文件。" }, on: ["harness", "files"], flow: [{ from: "harness", to: "files", label: { en: "open file", zh: "打开文件" } }] },
              { title: { en: "The result goes back", zh: "结果送回去" }, text: { en: "The harness sends the file text to the model and asks again. This repeats until the model has nothing left to request.", zh: "harness 把文件内容发给模型，再问一次。如此反复，直到模型不再提出请求。" }, on: ["harness", "model"], flow: [{ from: "harness", to: "model", label: { en: "file text", zh: "文件内容" } }] },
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
            prompt: { en: "Put each name where it belongs. The reason appears after you choose.", zh: "把每个名字放到它该在的位置，选完会看到原因。" },
            bins: [
              { id: "model", label: { en: "Model", zh: "模型" }, tone: "model" },
              { id: "harness", label: { en: "Harness", zh: "Harness" }, tone: "harness" },
              { id: "neither", label: { en: "Neither", zh: "都不是" }, tone: "neutral" },
            ],
            items: [
              { label: { en: "Opus 5.6", zh: "Opus 5.6" }, bin: "model", brand: "claude", why: { en: "It turns text into text. Many different programs can use it.", zh: "它把文字变成文字，很多不同的程序都可以使用它。" } },
              { label: { en: "Claude Code", zh: "Claude Code" }, bin: "harness", brand: "claude-code", why: { en: "It runs the loop, the tools and the permission checks. You can switch the model inside it.", zh: "它负责循环、工具和权限检查，里面用的模型可以换。" } },
              { label: { en: "Grok Build (was Cursor)", zh: "Grok Build（原 Cursor）" }, bin: "harness", brand: "cursor", why: { en: "An editor with an agent harness inside. It offers models from several companies.", zh: "它是一个内置 agent harness 的编辑器，可以选用多家公司的模型。" } },
              { label: { en: "DeepSeek V4.1", zh: "DeepSeek V4.1" }, bin: "model", brand: "deepseek", why: { en: "A model with open weights. You still need a harness to make it act.", zh: "它是开放权重的模型，想让它做事，仍然需要一个 harness。" } },
              { label: { en: "MCP", zh: "MCP" }, bin: "neither", brand: "mcp", why: { en: "A protocol: an agreed way for a harness to talk to tools.", zh: "它是一种协议，约定了 harness 和工具之间怎么对话。" } },
              { label: { en: "PostgreSQL", zh: "PostgreSQL" }, bin: "neither", brand: "postgres", why: { en: "A database. An agent may use it, through a tool the harness provides.", zh: "它是数据库。agent 可以通过 harness 提供的工具来使用它。" } },
            ],
          },
        },
      ],
    },
    {
      id: "why-it-matters",
      kind: "practice",
      title: { en: "Why the difference is useful", zh: "分清它们有什么用" },
      blocks: [
        { type: "p", text: { en: "When an agent fails, the first question is which half failed. The fix is different.", zh: "Agent 出错时，先问是哪一半的问题，因为修法完全不同。" } },
        {
          type: "table",
          head: [{ en: "What you see", zh: "你看到的现象" }, { en: "Usually", zh: "多半是" }, { en: "What to try", zh: "可以怎么做" }],
          rows: [
            [{ en: "It misreads a clear instruction", zh: "说得很清楚，它还是理解错" }, { en: "Model", zh: "模型" }, { en: "A stronger model, or a simpler task", zh: "换更强的模型，或把任务拆小" }],
            [{ en: "It never looked at the right file", zh: "它没去看该看的文件" }, { en: "Harness", zh: "Harness" }, { en: "Better search tools or context", zh: "改进搜索工具或上下文" }],
            [{ en: "It forgot what you agreed earlier", zh: "它忘了前面说好的事" }, { en: "Harness", zh: "Harness" }, { en: "Memory, or a better summary", zh: "加记忆，或改进摘要" }],
            [{ en: "It ran a command it should not have", zh: "它执行了不该执行的命令" }, { en: "Harness", zh: "Harness" }, { en: "Permission rules", zh: "设置权限规则" }],
          ],
        },
        { type: "note", tone: "key", title: { en: "Remember", zh: "记住" }, text: { en: "You usually cannot change the model. You can change everything about the harness. That is why most agentic engineering is harness engineering.", zh: "模型通常改不了，harness 却处处可以改。所以 agentic engineering 的大部分工作，其实是在做 harness。" } },
      ],
    },
  ],
  tools: [
    { name: "Claude Code", brand: "claude-code", url: "https://code.claude.com/docs", text: { en: "A ready-made harness for coding. Good for feeling what a harness does before you build one.", zh: "现成的编程 harness。自己动手做之前，先用它体会 harness 在做什么。" } },
    { name: "Claude API", brand: "claude", url: "https://platform.claude.com/docs", text: { en: "Direct access to the model. You bring the harness.", zh: "直接调用模型，harness 由你自己来写。" } },
  ],
  quiz: [
    { q: { en: "You switch Claude Code from Opus 5.6 to Sonnet 5.6. What changed?", zh: "你在 Claude Code 里把 Opus 5.6 换成 Sonnet 5.6，变的是什么？" }, options: [{ en: "The harness", zh: "harness" }, { en: "The model", zh: "模型" }, { en: "Both", zh: "两者都变了" }], answer: 1, why: { en: "The program, its tools and its rules stay the same. Only the part that decides is different.", zh: "程序、工具和规则都没变，换掉的只是做决定的那部分。" } },
    { q: { en: "Who opens the file when an agent “reads a file”?", zh: "Agent “读取文件”时，真正打开文件的是谁？" }, options: [{ en: "The model", zh: "模型" }, { en: "The harness", zh: "harness" }, { en: "The user", zh: "用户" }], answer: 1, why: { en: "The model only writes a request. The harness opens the file and sends the text back.", zh: "模型只是写下请求，打开文件并把内容送回去的是 harness。" } },
  ],
  sources: [
    { label: "Claude Code: How Claude Code works", url: "https://code.claude.com/docs/en/how-claude-code-works" },
    { label: "Anthropic: Building effective agents", url: "https://www.anthropic.com/engineering/building-effective-agents" },
  ],
};
