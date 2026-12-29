import type { Text, Tone } from "./types";

/** One request, step by step. `add` are the pieces that join the context; token counts are illustrative. */
export const run: { chip: Text; title: Text; text: Text; add?: { label: Text; tokens: number; tone: Tone }[]; show: { kind: "ask" | "list" | "call" | "result" | "answer"; label: Text; body: Text } }[] = [
  {
    chip: { en: "Ask", zh: "提要求" }, title: { en: "You ask for one thing", zh: "你提出一个要求" },
    text: { en: "It starts with an ordinary sentence. At this point nothing has been read and nothing has been done.", zh: "任务从一句普通的话开始。此时，模型还没有读取任何文件，也没有执行任何操作。" },
    show: { kind: "ask", label: { en: "You", zh: "你" }, body: { en: "The login test is failing. Please fix it.", zh: "登录测试没有通过，请修复。" } },
  },
  {
    chip: { en: "Pack", zh: "打包" }, title: { en: "The harness packs everything the model will see", zh: "Harness 组装模型所需的内容" },
    text: { en: "The model remembers nothing between calls. So the harness sends its instructions, the list of tools and your sentence together. This pack is the context.", zh: "模型在两次调用之间不保留记忆，因此 harness 每次都要提供说明、工具清单和你的要求。这些内容合称上下文（context）。" },
    add: [{ label: { en: "Instructions", zh: "说明" }, tokens: 2100, tone: "harness" }, { label: { en: "Tool list", zh: "工具清单" }, tokens: 1400, tone: "tool" }, { label: { en: "Your request", zh: "你的要求" }, tokens: 20, tone: "human" }],
    show: { kind: "list", label: { en: "Tools it may ask for", zh: "它可以请求的工具" }, body: { en: "read_file\nedit_file\nrun_tests", zh: "read_file\nedit_file\nrun_tests" } },
  },
  {
    chip: { en: "Decide", zh: "决定" }, title: { en: "The model writes only the next step", zh: "模型提出下一步" },
    text: { en: "It cannot run anything. It writes a request in a fixed format, naming the tool and the details. That is tool calling.", zh: "模型本身无法执行操作，只会按固定格式写出请求，说明使用哪个工具、参数是什么。这就是工具调用（tool calling）。" },
    add: [{ label: { en: "Tool request", zh: "工具请求" }, tokens: 60, tone: "model" }],
    show: { kind: "call", label: { en: "Model", zh: "模型" }, body: { en: '{\n  "tool": "run_tests",\n  "input": { "path": "tests/login" }\n}', zh: '{\n  "tool": "run_tests",\n  "input": { "path": "tests/login" }\n}' } },
  },
  {
    chip: { en: "Act", zh: "动手" }, title: { en: "The harness does the work and brings back the result", zh: "Harness 执行请求并返回结果" },
    text: { en: "It checks permission, runs the tests, and puts the output on top of the pile. Now the model has a fact to work with.", zh: "Harness 先检查权限，再运行测试，然后把输出加入上下文。这样，模型就有了判断的依据。" },
    add: [{ label: { en: "Test output", zh: "测试输出" }, tokens: 900, tone: "tool" }],
    show: { kind: "result", label: { en: "run_tests", zh: "run_tests" }, body: { en: "FAIL  tests/login\n  expected 401, got 500\n  at session.ts:42", zh: "FAIL  tests/login\n  expected 401, got 500\n  at session.ts:42" } },
  },
  {
    chip: { en: "Go round", zh: "再来几轮" }, title: { en: "The same loop runs again, with a taller pile", zh: "循环继续，上下文不断增长" },
    text: { en: "Read the file, change a line, run the tests again. Every turn the model reads the whole pile from the start, which is why long tasks cost more.", zh: "读取文件、修改代码、再次运行测试。每一轮，模型都要从头读取全部内容，因此任务越长，费用越高。" },
    add: [{ label: { en: "File contents", zh: "文件内容" }, tokens: 1800, tone: "tool" }, { label: { en: "The edit", zh: "改动" }, tokens: 240, tone: "model" }, { label: { en: "Tests pass", zh: "测试通过" }, tokens: 300, tone: "tool" }],
    show: { kind: "result", label: { en: "Three more turns", zh: "又执行了三轮" }, body: { en: "read_file   session.ts\nedit_file   session.ts:42\nrun_tests   PASS  12 of 12", zh: "read_file   session.ts\nedit_file   session.ts:42\nrun_tests   PASS  12 of 12" } },
  },
  {
    chip: { en: "Stop", zh: "停下" }, title: { en: "No more tool requests, so the loop ends", zh: "不再请求工具时，循环结束" },
    text: { en: "The model answers in plain words. The model did the thinking and the harness did everything else. Together they are an agent.", zh: "模型用一段文字给出最终回答。模型负责推理，harness 负责其余工作，两者合起来就是 agent。" },
    add: [{ label: { en: "Answer", zh: "回答" }, tokens: 80, tone: "model" }],
    show: { kind: "answer", label: { en: "Answer", zh: "回答" }, body: { en: "Fixed. An expired session was read as if it still existed, so the server crashed. It now returns 401, and all 12 tests pass.", zh: "已修复。会话过期后，代码仍将其视为有效，导致服务器报错。现在会正确返回 401，12 个测试全部通过。" } },
  },
];
/** The example sentence for the attention demo. Each row says how much a word looks at the others. */
export const attention: { words: { en: string[]; zh: string[] }; start: { en: number; zh: number }; look: { en: Record<number, number[]>; zh: Record<number, number[]> } } = {
  words: { en: ["The", "cat", "did", "not", "cross", "the", "road", "because", "it", "was", "tired"], zh: ["小猫", "没有", "过", "马路", "，", "因为", "它", "太", "累", "了"] },
  start: { en: 8, zh: 6 },
  look: {
    en: { 1: [0.1, 0, 0.05, 0.05, 0.35, 0, 0.1, 0, 0.1, 0, 0.35], 4: [0, 0.5, 0.05, 0.3, 0, 0, 0.6, 0, 0, 0, 0.1], 6: [0, 0.1, 0, 0, 0.7, 0.15, 0, 0, 0.05, 0, 0], 8: [0.05, 0.85, 0, 0, 0.1, 0, 0.12, 0.05, 0, 0.08, 0.4], 10: [0, 0.55, 0, 0.05, 0.1, 0, 0, 0.1, 0.6, 0.15, 0] },
    zh: { 0: [0, 0.05, 0.3, 0.1, 0, 0, 0.1, 0, 0.35, 0], 2: [0.5, 0.35, 0, 0.6, 0, 0, 0, 0, 0.05, 0], 3: [0.1, 0, 0.7, 0, 0, 0, 0.05, 0, 0, 0], 6: [0.85, 0, 0.1, 0.12, 0, 0.05, 0, 0.05, 0.4, 0], 8: [0.55, 0.05, 0.1, 0, 0, 0.1, 0.6, 0.3, 0, 0.1] },
  },
};
