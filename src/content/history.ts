import type { Text } from "./types";

export type Lane = "harness" | "model" | "media";

/** date is YYYY-MM (or YYYY-MM-DD). big marks the turning points (about 3-4 per lane). */
export const history: { id: string; lane: Lane; date: string; big?: boolean; brand?: string; name: string; what: Text; why: Text; source: { label: string; url: string } }[] = [
  {
    id: "wavenet", lane: "media", date: "2016-09-08", brand: "deepmind", name: "WaveNet",
    what: { en: "DeepMind showed a neural network that builds speech one audio sample at a time.", zh: "DeepMind 展示了一个神经网络，逐个采样点地生成语音。" },
    why: { en: "Synthetic voices began to sound less like stitched-together recordings.", zh: "合成语音听起来不再像由录音片段拼接而成。" },
    source: { label: "Google DeepMind: WaveNet", url: "https://deepmind.google/blog/wavenet-a-generative-model-for-raw-audio/" },
  },
  {
    id: "transformer", lane: "model", date: "2017-06-12", big: true, brand: "google", name: "Attention Is All You Need",
    what: { en: "This paper introduced the Transformer, a network built on attention alone.", zh: "这篇论文提出了 Transformer，一种完全基于注意力机制的网络结构。" },
    why: { en: "Nothing changed at the keyboard yet, but GPT-style models were later built on this design.", zh: "它当时对日常编程没有直接影响，但后来的 GPT 等模型都以它为基础。" },
    source: { label: "arXiv: Attention Is All You Need", url: "https://arxiv.org/abs/1706.03762" },
  },
  {
    id: "deep-tabnine", lane: "harness", date: "2019-07", brand: "tabnine", name: "Deep TabNine",
    what: { en: "The TabNine plugin gained a GPT-2 based model trained on about two million GitHub files.", zh: "TabNine 插件用上了基于 GPT-2 的模型，训练数据是约两百万个 GitHub 文件。" },
    why: { en: "The editor could guess the rest of a line, and you accepted it or kept typing.", zh: "编辑器能猜出这一行剩下的内容，你可以接受，也可以继续自己写。" },
    source: { label: "Synced: Deep TabNine", url: "https://syncedreview.com/2019/07/18/deep-tabnine-a-powerful-ai-code-autocompleter-for-developers/" },
  },
  {
    id: "gpt-3", lane: "model", date: "2020-05-28", brand: "openai", name: "GPT-3",
    what: { en: "OpenAI described a language model that could pick up a task from a few examples in the prompt.", zh: "OpenAI 发表了 GPT-3。只需在提示中给出几个例子，它就能按同样的方式完成任务。" },
    why: { en: "Writing a good prompt could replace training a separate model for some tasks.", zh: "部分任务不再需要单独训练模型，编写合适的提示即可。" },
    source: { label: "arXiv: Language Models are Few-Shot Learners", url: "https://arxiv.org/abs/2005.14165" },
  },
  {
    id: "dall-e", lane: "media", date: "2021-01-05", brand: "openai", name: "DALL·E",
    what: { en: "OpenAI showed a 12-billion-parameter model that turns a written caption into an image.", zh: "OpenAI 展示了一个 120 亿参数的模型，能根据文字描述生成图片。" },
    why: { en: "A sentence became a way to ask for a picture.", zh: "用一句话描述，就可以得到一张图片。" },
    source: { label: "OpenAI: DALL·E", url: "https://openai.com/index/dall-e/" },
  },
  {
    id: "github-copilot", lane: "harness", date: "2021-06-29", big: true, brand: "github", name: "GitHub Copilot",
    what: { en: "GitHub opened a technical preview that suggested whole lines and functions inside the editor.", zh: "GitHub 开放技术预览，在编辑器里直接给出整行代码甚至整个函数的建议。" },
    why: { en: "You could write a comment or a function name and review a draft of the body.", zh: "写一句注释或一个函数名，就能得到一份可供审查的函数草稿。" },
    source: { label: "GitHub: Introducing GitHub Copilot", url: "https://github.blog/news-insights/product-news/introducing-github-copilot-ai-pair-programmer/" },
  },
  {
    id: "codex-model", lane: "model", date: "2021-07-07", brand: "openai", name: "Codex (2021 model)",
    what: { en: "OpenAI published a GPT model tuned on public GitHub code. A version of it powered Copilot.", zh: "OpenAI 发表了用 GitHub 公开代码微调的 GPT 模型，Copilot 用的就是它的一个版本。" },
    why: { en: "A plain description could become a short working program. The 2025 agent reuses the name.", zh: "用自然语言描述需求，就可能得到一小段可运行的程序。2025 年的 Codex agent 沿用了这个名称。" },
    source: { label: "arXiv: Evaluating Large Language Models Trained on Code", url: "https://arxiv.org/abs/2107.03374" },
  },
  {
    id: "midjourney", lane: "media", date: "2022-08", brand: "midjourney", name: "Midjourney",
    what: { en: "By this summer, about a million people were in the Discord community of this image generator.", zh: "到这年夏天，这个图像生成工具的 Discord 社区已有约一百万人。" },
    why: { en: "People without drawing skills could make images by typing in a chat, and learn from each other's prompts.", zh: "不会绘画的人也能通过文字生成图片，并互相学习提示词的写法。" },
    source: { label: "The Verge: Interview with Midjourney's founder", url: "https://www.theverge.com/2022/8/2/23287173/ai-image-generation-art-midjourney-multiverse-interview-david-holz" },
  },
  {
    id: "stable-diffusion", lane: "media", date: "2022-08-22", big: true, brand: "stability", name: "Stable Diffusion",
    what: { en: "Stability AI released an image model with downloadable weights and code.", zh: "Stability AI 发布了图像模型，权重和代码都可以下载。" },
    why: { en: "Developers could run and adapt an image generator themselves, without going through a hosted service.", zh: "开发者可以自己运行、改造图像生成模型，不必依赖别人的在线服务。" },
    source: { label: "Stability AI: Stable Diffusion public release", url: "https://stability.ai/news-updates/stable-diffusion-public-release" },
  },
  {
    id: "whisper", lane: "media", date: "2022-09-21", brand: "openai", name: "Whisper",
    what: { en: "OpenAI open-sourced a speech recognition model trained on 680,000 hours of audio.", zh: "OpenAI 开源了一个语音识别模型，训练用了 68 万小时的音频。" },
    why: { en: "Adding speech-to-text to your own program became much easier.", zh: "给自己的程序加上语音转文字，变得容易多了。" },
    source: { label: "OpenAI: Introducing Whisper", url: "https://openai.com/index/whisper/" },
  },
  {
    id: "chatgpt-tab", lane: "harness", date: "2022-11-30", brand: "openai", name: "ChatGPT in a browser tab",
    what: { en: "ChatGPT opened as a free research preview: a chat box that also answered questions about code.", zh: "ChatGPT 以免费研究预览的形式上线，在这个聊天框里也能问代码问题。" },
    why: { en: "You pasted in an error and pasted back a fix. You were the link between the AI and your files.", zh: "把报错粘贴进去，再把修改方案粘贴回来。AI 和你的文件之间，全靠你来回搬运。" },
    source: { label: "OpenAI: Introducing ChatGPT", url: "https://openai.com/index/chatgpt/" },
  },
  {
    id: "gpt-3-5", lane: "model", date: "2022-11-30", big: true, brand: "openai", name: "GPT-3.5",
    what: { en: "The model behind ChatGPT was tuned from the GPT-3.5 series with human feedback.", zh: "ChatGPT 背后的模型由 GPT-3.5 系列微调而来，训练中用到了人类反馈。" },
    why: { en: "You could ask in ordinary words, then correct it with a follow-up question.", zh: "可以用自然语言提问，并通过追问来纠正错误。" },
    source: { label: "OpenAI: Introducing ChatGPT", url: "https://openai.com/index/chatgpt/" },
  },
  {
    id: "cursor", lane: "harness", date: "2023-03", brand: "cursor", name: "Cursor",
    what: { en: "Anysphere launched its own editor, built on a fork of the open-source VS Code. Accounts of the launch month differ.", zh: "Anysphere 推出自己的编辑器，基于开源的 VS Code 分支开发。具体上线月份，各方说法不一。" },
    why: { en: "Owning the whole editor let it put AI into chat, edits and code search, beyond what a side panel could do.", zh: "由于掌控整个编辑器，它可以把 AI 融入对话、代码修改和代码搜索，而不限于侧边栏。" },
    source: { label: "Contrary Research: Cursor", url: "https://research.contrary.com/company/cursor" },
  },
  {
    id: "gpt-4", lane: "model", date: "2023-03-14", brand: "openai", name: "GPT-4",
    what: { en: "OpenAI released a stronger model that accepts text and images, with text access first.", zh: "OpenAI 发布了更强的模型，能接受文字和图片，最初只开放文字输入。" },
    why: { en: "Longer coding questions became worth asking, though the answers still needed checking.", zh: "它可以协助处理更复杂的编程问题，但答案仍需检查。" },
    source: { label: "OpenAI: GPT-4", url: "https://openai.com/index/gpt-4-research/" },
  },
  {
    id: "autogpt", lane: "harness", date: "2023-04-12", brand: "autogpt", name: "AutoGPT",
    what: { en: "An open-source experiment published its first release, running GPT-4 in a loop toward a goal you set.", zh: "这个开源实验发布了第一个版本：由用户设定目标，GPT-4 循环运行，直到完成。" },
    why: { en: "You could set a goal and watch the model choose its own next steps. The project itself warned about cost and weak results on real tasks.", zh: "设定目标后，可以看到模型自行决定下一步。项目方也提醒，它费用较高，在真实任务中未必有效。" },
    source: { label: "GitHub: AutoGPT v0.1.0", url: "https://github.com/Significant-Gravitas/AutoGPT/tree/v0.1.0" },
  },
  {
    id: "function-calling", lane: "harness", date: "2023-06-13", big: true, brand: "openai", name: "Function calling",
    what: { en: "OpenAI's API let a model answer with the name of a function and its arguments as JSON.", zh: "OpenAI 的 API 让模型可以用 JSON 返回要调用的函数名和参数。" },
    why: { en: "Your program could act on the model's request without guessing at loose text.", zh: "程序可以直接执行模型的请求，不必再从一段文字中推测它的意图。" },
    source: { label: "OpenAI: Function calling and other API updates", url: "https://openai.com/index/function-calling-and-other-api-updates/" },
  },
  {
    id: "gpt-4v", lane: "media", date: "2023-09-25", big: true, brand: "openai", name: "GPT-4V",
    what: { en: "OpenAI began rolling out image input and voice conversations in ChatGPT.", zh: "OpenAI 开始在 ChatGPT 里推出图片输入和语音对话。" },
    why: { en: "You could show a screenshot instead of describing what was on the screen.", zh: "可以直接提供截图，不必再用文字描述屏幕内容。" },
    source: { label: "OpenAI: ChatGPT can now see, hear, and speak", url: "https://openai.com/index/chatgpt-can-now-see-hear-and-speak/" },
  },
  {
    id: "sora", lane: "media", date: "2024-02-15", big: true, brand: "openai", name: "Sora",
    what: { en: "OpenAI showed a model that could make up to a minute of video from text.", zh: "OpenAI 展示了能根据文字生成最长一分钟视频的模型。" },
    why: { en: "Few people could try it at first. The later Sora product closed in April 2026.", zh: "起初只有少数人能试用。后来上线的 Sora 产品已在 2026 年 4 月关闭。" },
    source: { label: "OpenAI: Video generation models as world simulators", url: "https://openai.com/index/video-generation-models-as-world-simulators/" },
  },
  {
    id: "claude-3", lane: "model", date: "2024-03-04", brand: "claude", name: "Claude 3",
    what: { en: "Anthropic released Haiku, Sonnet and Opus, with image input and a 200K-token context window.", zh: "Anthropic 发布 Haiku、Sonnet 和 Opus 三个模型，支持图片输入和 20 万 token 的上下文。" },
    why: { en: "You could give it many files at once, and choose between speed, cost and strength.", zh: "可以一次给它很多文件，也可以在速度、价格和能力之间做选择。" },
    source: { label: "Anthropic: Claude 3 model family", url: "https://www.anthropic.com/news/claude-3-family" },
  },
  {
    id: "devin", lane: "harness", date: "2024-03-12", brand: "devin", name: "Devin",
    what: { en: "Cognition previewed an agent with its own shell, editor and browser. “First AI software engineer” was the company's own label.", zh: "Cognition 预览了一个自带终端、编辑器和浏览器的 agent。“首个 AI 软件工程师”是该公司自己的说法。" },
    why: { en: "It suggested a new way to work: assign a ticket and come back later. Access was by waitlist.", zh: "它提出了一种新的工作方式：先分派任务，稍后再查看结果。当时需要排队申请使用。" },
    source: { label: "Cognition: Introducing Devin", url: "https://cognition.com/blog/introducing-devin" },
  },
  {
    id: "gpt-4o", lane: "media", date: "2024-05-13", brand: "openai", name: "GPT-4o",
    what: { en: "OpenAI announced one model trained across text, images and audio, able to answer speech in about a third of a second.", zh: "OpenAI 发布了同时处理文字、图像和声音的模型，听到语音后约三分之一秒就能回应。" },
    why: { en: "Talking to a model could feel close to a normal conversation.", zh: "与模型对话的节奏开始接近日常交谈。" },
    source: { label: "OpenAI: Hello GPT-4o", url: "https://openai.com/index/hello-gpt-4o/" },
  },
  {
    id: "openai-o1", lane: "model", date: "2024-09-12", big: true, brand: "openai", name: "OpenAI o1",
    what: { en: "OpenAI introduced a model trained to work through a long chain of thought before answering.", zh: "OpenAI 推出 o1，它经过训练，会先进行一长串思考再回答。" },
    why: { en: "You could trade waiting time for better answers on hard problems.", zh: "遇到难题时，可以用更长的等待时间换取更好的答案。" },
    source: { label: "OpenAI: Learning to reason with LLMs", url: "https://openai.com/index/learning-to-reason-with-llms/" },
  },
  {
    id: "mcp", lane: "harness", date: "2024-11-25", brand: "mcp", name: "Model Context Protocol",
    what: { en: "Anthropic open-sourced a shared way to connect AI apps to tools and data.", zh: "Anthropic 开源了一套通用约定，用来把 AI 应用接到工具和数据上。" },
    why: { en: "A connection built once could be used from many different AI apps.", zh: "一个连接只需编写一次，就能在许多 AI 应用中使用。" },
    source: { label: "Anthropic: Introducing the Model Context Protocol", url: "https://www.anthropic.com/news/model-context-protocol" },
  },
  {
    id: "deepseek-r1", lane: "model", date: "2025-01-20", brand: "deepseek", name: "DeepSeek-R1",
    what: { en: "DeepSeek released a reasoning model with open weights under the MIT license.", zh: "DeepSeek 以 MIT 许可发布了开放权重的推理模型。" },
    why: { en: "You could download a reasoning model, and smaller versions of it, and run them on your own machines.", zh: "推理模型可以下载到自己的机器上运行，也有更小的版本可供选择。" },
    source: { label: "DeepSeek: DeepSeek-R1 release", url: "https://api-docs.deepseek.com/news/news250120" },
  },
  {
    id: "claude-code", lane: "harness", date: "2025-02-24", big: true, brand: "claude-code", name: "Claude Code",
    what: { en: "Anthropic previewed a terminal tool that reads code, edits files, runs tests and uses Git.", zh: "Anthropic 推出预览版终端工具，能读代码、改文件、跑测试，也会用 Git。" },
    why: { en: "You could describe a whole task from the terminal and review the changes.", zh: "在终端中说明整项任务，然后审查它所做的修改。" },
    source: { label: "Anthropic: Claude 3.7 Sonnet and Claude Code", url: "https://www.anthropic.com/news/claude-3-7-sonnet" },
  },
  {
    id: "4o-image", lane: "media", date: "2025-03-25", big: true, brand: "openai", name: "4o image generation",
    what: { en: "OpenAI built image generation into GPT-4o itself, with better text inside pictures.", zh: "OpenAI 将图像生成能力直接集成到 GPT-4o 中，图片中的文字也更加准确。" },
    why: { en: "You could refine a poster or diagram by talking, keeping the earlier context.", zh: "可以在对话中逐步修改海报或示意图，模型会参考之前的内容。" },
    source: { label: "OpenAI: Introducing 4o Image Generation", url: "https://openai.com/index/introducing-4o-image-generation/" },
  },
  {
    id: "codex-agent", lane: "harness", date: "2025-05-16", brand: "codex", name: "Codex (cloud agent)",
    what: { en: "OpenAI previewed an agent that runs each coding task in its own cloud sandbox. A Codex CLI had come out in April.", zh: "OpenAI 推出预览版 agent，每个编程任务都在独立的云端沙箱里运行。Codex CLI 则在 4 月先行发布。" },
    why: { en: "You could start several tasks, leave, and review the results as pull requests.", zh: "可以同时分派多个任务，完成后再以 pull request 的形式审查。" },
    source: { label: "OpenAI: Introducing Codex", url: "https://openai.com/index/introducing-codex/" },
  },
  {
    id: "veo-3", lane: "media", date: "2025-05-20", brand: "gemini", name: "Veo 3",
    what: { en: "Google announced a video model that also generates sound, including dialogue.", zh: "Google 发布的视频模型能同时生成声音，包括人物对白。" },
    why: { en: "One prompt could give you a clip with sound, without a separate audio step.", zh: "一条提示就能得到有声片段，不用再单独配音。" },
    source: { label: "Google: Veo 3, Imagen 4 and Flow", url: "https://blog.google/innovation-and-ai/products/generative-media-models-io-2025/" },
  },
  {
    id: "claude-4", lane: "model", date: "2025-05-22", big: true, brand: "claude", name: "Claude Opus 4 and Sonnet 4",
    what: { en: "Anthropic released models aimed at long tasks, able to use tools while thinking.", zh: "Anthropic 发布了面向长任务的模型，思考过程中也能使用工具。" },
    why: { en: "Anthropic reported work lasting several hours, so handing over a larger job became realistic.", zh: "Anthropic 称它能连续工作数小时，把更大的任务交给 agent 开始变得可行。" },
    source: { label: "Anthropic: Introducing Claude 4", url: "https://www.anthropic.com/news/claude-4" },
  },
  {
    id: "gpt-5", lane: "model", date: "2025-08-07", brand: "openai", name: "GPT-5",
    what: { en: "OpenAI combined quick answers and longer thinking in one system that chooses between them.", zh: "OpenAI 把快速回答和深入思考合进一个系统，由它自己决定用哪种。" },
    why: { en: "You no longer had to pick a separate reasoning model for each question.", zh: "不必再为每个问题单独选择推理模型。" },
    source: { label: "OpenAI: Introducing GPT-5", url: "https://openai.com/index/introducing-gpt-5/" },
  },
  {
    id: "nano-banana", lane: "media", date: "2025-08-26", brand: "gemini", name: "Nano Banana",
    what: { en: "Google released Gemini 2.5 Flash Image, nicknamed Nano Banana, for making and editing pictures.", zh: "Google 发布 Gemini 2.5 Flash Image，昵称 Nano Banana，用来生成和编辑图片。" },
    why: { en: "You could change one part of a photo in plain words and keep the same person or object.", zh: "用一句话就能修改照片的局部，同时让人物或物体保持不变。" },
    source: { label: "Google: Introducing Gemini 2.5 Flash Image", url: "https://developers.googleblog.com/en/introducing-gemini-2-5-flash-image/" },
  },
  {
    id: "agent-skills", lane: "harness", date: "2025-10-16", brand: "agent-skills", name: "Agent Skills",
    what: { en: "Anthropic introduced folders of instructions and scripts that Claude loads when a task needs them. They became an open standard in December.", zh: "Anthropic 推出 Skills：把说明和脚本放进文件夹，Claude 需要时才加载。同年 12 月成为开放标准。" },
    why: { en: "You could write down how a job is done once, and stop repeating it in every prompt.", zh: "工作方法只需编写一次，不必每次都在提示中重复。" },
    source: { label: "Anthropic: Introducing Agent Skills", url: "https://www.anthropic.com/news/skills" },
  },
  {
    id: "gemini-3", lane: "model", date: "2025-11-18", brand: "gemini", name: "Gemini 3",
    what: { en: "Google released Gemini 3 with stronger tool use, alongside its agentic coding platform Antigravity.", zh: "Google 发布 Gemini 3，工具使用能力更强，同时推出 agent 编程平台 Antigravity。" },
    why: { en: "You had another strong model for agent work, available in Google's tools and in other companies' editors.", zh: "让 agent 干活时，又多了一个强模型可选，Google 的工具和其他公司的编辑器都支持它。" },
    source: { label: "Google: A new era of intelligence with Gemini 3", url: "https://blog.google/products-and-platforms/products/gemini/gemini-3/" },
  },
  {
    id: "codex-app", lane: "harness", date: "2026-02-02", big: true, brand: "codex", name: "Codex app",
    what: { en: "OpenAI launched a desktop app for running several agents, each on its own copy of the code.", zh: "OpenAI 推出桌面应用，可以同时运行多个 agent，每个都在自己的一份代码副本上工作。" },
    why: { en: "The hard part moved toward dividing the work, following it and reviewing it.", zh: "工作的难点逐渐转向任务分配、进度跟进和结果审查。" },
    source: { label: "OpenAI: Introducing the Codex app", url: "https://openai.com/index/introducing-the-codex-app/" },
  },
  {
    id: "claude-agent-view", lane: "harness", date: "2026-05", brand: "claude-code", name: "Claude Code agent view",
    what: { en: "Claude Code previewed one screen listing every session: running, waiting for you, or done.", zh: "Claude Code 推出预览版总览界面，列出所有会话：运行中、等你处理、已完成。" },
    why: { en: "You could leave sessions in the background and step in only where you were needed.", zh: "会话在后台运行，人只需在必要时介入。" },
    source: { label: "Claude Code: What's new, week 20 of 2026", url: "https://code.claude.com/docs/en/whats-new/2026-w20" },
  },
  {
    id: "gemini-omni", lane: "media", date: "2026-05-19", brand: "gemini", name: "Gemini Omni",
    what: { en: "Google introduced a model that takes text, images, audio and video together and produces video.", zh: "Google 推出新模型，可以同时输入文字、图片、声音和视频，输出视频。" },
    why: { en: "You could edit a video by asking for one change after another.", zh: "可以通过对话逐步提出视频修改要求。" },
    source: { label: "Google: Introducing Gemini Omni", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni/" },
  },
  {
    id: "gpt-6-astra", lane: "model", date: "2026-09", brand: "openai", name: "GPT-6 Astra",
    what: { en: "OpenAI released GPT-6 Astra for coding and computer use. GPT-6.3 Astra followed in December.", zh: "OpenAI 发布 GPT-6 Astra，侧重编程和操作电脑。12 月又推出 GPT-6.3 Astra。" },
    why: { en: "In Codex it can ask you a question and carry on with the parts that do not depend on your answer.", zh: "在 Codex 里，它可以先向你提问，同时继续做不受答案影响的部分。" },
    source: { label: "OpenAI: GPT-6 Astra", url: "https://openai.com/index/gpt-6-astra/" },
  },
  {
    id: "chatgpt-images-2-5", lane: "media", date: "2026-09-08", brand: "openai", name: "ChatGPT Images 2.5",
    what: { en: "OpenAI updated its image model and added sketching and comments placed on the picture.", zh: "OpenAI 更新了图像模型，还支持画草图，以及直接在图上写批注。" },
    why: { en: "You could point at the part you wanted changed instead of explaining where it was.", zh: "可以直接标出需要修改的位置，不必再用文字说明。" },
    source: { label: "OpenAI: Introducing ChatGPT Images 2.5", url: "https://openai.com/index/introducing-chatgpt-images-2-5/" },
  },
  {
    id: "grok-build", lane: "harness", date: "2026-11-30", brand: "xai", name: "Cursor becomes Grok Build",
    what: { en: "After SpaceX bought Cursor in August, the app was renamed. Its agent window was rewritten and no longer runs on VS Code internals.", zh: "SpaceX 在 8 月收购 Cursor，随后应用改名。它的 agent 窗口重新写过，不再基于 VS Code 的内部代码。" },
    why: { en: "The familiar editor stayed, but the main window was now designed for managing many agents.", zh: "熟悉的编辑器还在，但主窗口已经改为管理大量 agent 而设计。" },
    source: { label: "TNW: SpaceX renames Cursor as Grok Build", url: "https://thenextweb.com/news/grok-build-cursor-rename-spacexsi-agents-window" },
  },
  {
    id: "claude-5-6", lane: "model", date: "2026-12-21", brand: "claude", name: "Claude Opus 5.6 and Sonnet 5.6",
    what: { en: "Anthropic released two models for coding, analysis and design, with Opus stronger at vision and spatial work.", zh: "Anthropic 发布两个面向编程、分析和设计的模型，其中 Opus 的视觉和空间理解更强。" },
    why: { en: "Anthropic says Opus does more to check its own work. You still decide whether the result is right.", zh: "Anthropic 称 Opus 会更多地检查自己的工作。结果对不对，仍然由你判断。" },
    source: { label: "Anthropic: Claude Opus 5.6 and Sonnet 5.6", url: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6" },
  },
];

/** Approximate bands for teaching. The older ways of working continue alongside the newer ones. */
export const eras: { id: string; from: string; to: string; title: Text; you: Text; ai: Text }[] = [
  {
    id: "complete-a-line", from: "2019-07", to: "2022-11",
    title: { en: "Complete a line", zh: "补全一行" },
    you: { en: "Write the code, and accept or ignore each suggestion.", zh: "自己编写代码，并决定是否接受每条建议。" },
    ai: { en: "Guesses what comes next at the cursor.", zh: "预测光标之后的内容。" },
  },
  {
    id: "ask-in-chat", from: "2022-11", to: "2024-08",
    title: { en: "Ask in chat", zh: "在聊天里问" },
    you: { en: "Copy code and errors into a chat, then carry the answer back and test it.", zh: "把代码和报错粘贴到聊天框，再把答案带回项目中测试。" },
    ai: { en: "Explains and drafts code, seeing mostly what you paste.", zh: "解释问题、起草代码，基本只能看到你粘贴的内容。" },
  },
  {
    id: "edit-in-the-editor", from: "2024-08", to: "2025-02",
    title: { en: "Edit across files", zh: "跨文件修改" },
    you: { en: "Describe a change in the editor and review the edits file by file.", zh: "在编辑器中说明修改要求，再逐个文件审查。" },
    ai: { en: "Finds related code and proposes edits in several files.", zh: "找到相关代码，对多个文件提出修改。" },
  },
  {
    id: "hand-over-a-task", from: "2025-02", to: "2026-02",
    title: { en: "Hand over a task", zh: "交出一件任务" },
    you: { en: "Set the goal and the limits, approve risky steps, and check the result.", zh: "设定目标和边界，批准有风险的步骤，最后检查结果。" },
    ai: { en: "Reads files, edits, runs tests and tries again until it is done or stuck.", zh: "读取文件、修改代码、运行测试并反复尝试，直到完成或无法继续。" },
  },
  {
    id: "run-several-agents", from: "2026-02", to: "2026-12",
    title: { en: "Run several agents", zh: "同时管理多个 agent" },
    you: { en: "Divide the work, answer questions, and decide what gets merged.", zh: "分配任务、回答问题，决定哪些改动可以合并。" },
    ai: { en: "Several agents work in parallel, each on its own copy, and report back.", zh: "多个 agent 并行工作，各自使用一份代码副本，完成后汇报结果。" },
  },
];
