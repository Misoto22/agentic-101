import type { LessonBody } from "../types";

export const cloudAndLocal: LessonBody | null = {
  essence: {
    en: "Use a strong cloud model for hard work, and a local model for simple frequent jobs or text that must stay with you.",
    zh: "复杂的工作交给能力强的云端模型；简单而频繁的任务，或者不能外传的内容，可以交给本地模型。",
  },
  sections: [
    {
      id: "where-it-runs",
      kind: "idea",
      title: { en: "Same question, two places to run it", zh: "同一个问题，可以在两个地方运行" },
      blocks: [
        { type: "p", text: { en: "You run an online shoe shop. A customer writes: “My parcel is late, my phone number is...” You want an AI to tag the message. Should that text leave your computer? The answer depends on where the model runs.", zh: "你开了一家网上鞋店。客户留言：“我的快递迟到了，我的电话是……”你想让 AI 给留言打个标签。这段文字会不会离开你的电脑，取决于模型在哪里运行。" } },
        {
          type: "terms",
          items: [
            { term: { en: "Cloud model", zh: "云端模型" }, icon: "cloud", text: { en: "It runs on a provider's computers. You send text to its API, an address that programs can call, and get text back. Claude works this way.", zh: "运行在服务商的机器上。你把文字发到它的 API（供程序调用的地址），再收到返回的文字。Claude 就是这样用的。" } },
            { term: { en: "Local model", zh: "本地模型" }, icon: "desktop", text: { en: "You download the model and run it on hardware you control: a laptop, or a server in your office.", zh: "把模型下载下来，在自己掌控的机器上运行，可以是笔记本，也可以是公司里的服务器。" } },
            { term: { en: "Weights", zh: "权重" }, icon: "sliders", text: { en: "The numbers a model learned in training. The model file is mostly these numbers.", zh: "模型在训练中学到的大量数字，它们构成了模型文件的主要内容。" } },
            { term: { en: "Open-weight model", zh: "开放权重模型" }, icon: "package", text: { en: "The maker lets you download the weights. Read the licence, because some limit commercial use.", zh: "开发方允许你下载权重。使用前要看许可证，有些对商业使用有限制。" } },
            { term: { en: "Closed model", zh: "闭源模型" }, icon: "lock", text: { en: "The weights are not published. You can only use it through a service.", zh: "权重不公开，只能通过服务来使用。" } },
          ],
        },
        { type: "p", text: { en: "Open and local are two different things. An open-weight model can also run in a provider's data centre. To run a model locally, though, you need its weights.", zh: "“开放”和“本地”是两个不同的概念。开放权重模型也可以在服务商的机房里运行，但要在本地运行，就必须先获得权重。" } },
        { type: "p", text: { en: "Today the strongest models are closed cloud models. In late December 2026, the top ten on the Artificial Analysis leaderboard were all closed. Long agent tasks have many steps, and one early mistake can spoil the rest, so developers usually start them on a strong cloud model.", zh: "目前最强的模型都是闭源的云端模型。2026 年 12 月下旬，Artificial Analysis 排行榜的前十名全部闭源。Agent 的长任务步骤很多，前面错一步，后面的工作可能全部作废，所以开发这类任务时，通常先用能力强的云端模型。" } },
      ],
    },
    {
      id: "what-limits-local",
      kind: "mechanism",
      title: { en: "Will it fit on your computer?", zh: "你的电脑装得下吗？" },
      blocks: [
        { type: "p", text: { en: "Model names often include a size. “31B” means 31 billion weights. To run well, they should all fit in fast memory: the memory of your graphics card, or the shared memory of a Mac.", zh: "模型名字里常带着大小。“31B”就是 310 亿个权重。要运行流畅，这些数字最好全部装进高速内存，也就是显卡的显存，或者 Mac 的统一内存。" } },
        { type: "p", text: { en: "**Quantisation** stores each weight with fewer bits. It is like rounding 3.14159 to 3.1. The file shrinks, and answers may get a little worse.", zh: "**量化**就是用更少的位数来存每个权重，好比把 3.14159 记成 3.1。文件变小了，回答质量可能会下降一些。" } },
        {
          type: "chart",
          data: {
            title: { en: "Does a 31B model fit?", zh: "31B 模型装得下吗？" },
            rows: [{ label: { en: "16 bits per weight", zh: "每个权重 16 位" }, tone: "data" }, { label: { en: "4 bits per weight", zh: "每个权重 4 位" }, tone: "data" }, { label: { en: "4 bits, plus other parts", zh: "4 位，加上其他部分" }, tone: "data" }],
            steps: [
              { title: { en: "Full size", zh: "完整大小" }, text: { en: "Each weight takes 16 bits, or 2 bytes. 31 billion of them fill 62 GB.", zh: "每个权重占 16 位，也就是 2 个字节，310 亿个就要 62 GB。" }, axis: { en: "Memory, in GB", zh: "内存，GB" }, max: 68, bars: [{ to: 62, shown: { en: "62 GB", zh: "62 GB" } }, null, null] },
              { title: { en: "Fewer bits", zh: "减少位数" }, text: { en: "With 4 bits per weight, the same model needs a quarter of that: 15.5 GB.", zh: "每个权重只用 4 位，同一个模型只需要四分之一：15.5 GB。" }, axis: { en: "Memory, in GB", zh: "内存，GB" }, max: 68, bars: [{ to: 62, shown: { en: "62 GB", zh: "62 GB" } }, { to: 15.5, shown: { en: "15.5 GB", zh: "15.5 GB" }, mark: "good" }, null] },
              { title: { en: "A computer with 16 GB", zh: "16 GB 内存的电脑" }, text: { en: "The weights alone seem to fit, but a running model needs about 17.5 GB, and the conversation comes on top.", zh: "光看权重似乎装得下，但运行时约需 17.5 GB，对话内容还要另占内存。" }, axis: { en: "Memory, in GB", zh: "内存，GB" }, max: 68, bars: [{ to: 62, shown: { en: "62 GB", zh: "62 GB" }, mark: "bad" }, { to: 15.5, shown: { en: "15.5 GB", zh: "15.5 GB" } }, { to: 17.5, shown: { en: "17.5 GB", zh: "17.5 GB" }, mark: "bad" }], limit: { at: 16, label: { en: "16 GB", zh: "16 GB" } } },
              { title: { en: "A computer with 32 GB", zh: "32 GB 内存的电脑" }, text: { en: "Now there is room for the model and for a conversation.", zh: "这样模型和对话内容都有空间了。" }, axis: { en: "Memory, in GB", zh: "内存，GB" }, max: 68, bars: [{ to: 62, shown: { en: "62 GB", zh: "62 GB" }, mark: "bad" }, { to: 15.5, shown: { en: "15.5 GB", zh: "15.5 GB" } }, { to: 17.5, shown: { en: "17.5 GB", zh: "17.5 GB" }, mark: "good" }], limit: { at: 32, label: { en: "32 GB", zh: "32 GB" } } },
            ],
          },
        },
        { type: "p", text: { en: "Real use needs more. Google's guide for Gemma 4 31B says about 17.5 GB at 4 bits, because it adds 20% for other parts. The conversation needs memory too, and a longer one needs more. A computer with 16 GB is too small for this model. One with 32 GB is a realistic start.", zh: "实际占用会更多。Google 给 Gemma 4 31B 的 4 位估算约为 17.5 GB，因为另外加了 20% 给其他部分。对话内容也要占内存，对话越长占得越多。所以 16 GB 内存的电脑无法运行它，32 GB 才比较现实。" } },
        {
          type: "table",
          head: [{ en: "Limit", zh: "限制" }, { en: "What you notice", zh: "你会看到什么" }, { en: "What helps", zh: "怎么缓解" }],
          rows: [
            [{ en: "Memory", zh: "内存" }, { en: "The model does not load, or part of it runs on the slow processor", zh: "模型加载不了，或者有一部分落到较慢的 CPU 上" }, { en: "A smaller model or fewer bits", zh: "换小一点的模型，或用更低的位数" }],
            [{ en: "Speed", zh: "速度" }, { en: "Words appear slowly, since the weights must be read again for every new piece of text", zh: "文字输出很慢，因为每写出一小段文字，都要重新读一遍权重" }, { en: "Faster memory, or a “mixture of experts” model, which uses only some of its weights each time", zh: "用更快的内存，或选“混合专家”模型，它每次只用到一部分权重" }],
            [{ en: "Context", zh: "上下文" }, { en: "The start of a long task no longer fits, so the model cannot see it", zh: "任务较长时，开头的内容放不下，模型就看不到了" }, { en: "Raise the context setting, if memory allows", zh: "内存够的话，把上下文长度调大" }],
          ],
        },
        { type: "note", tone: "warn", title: { en: "Look at the file size, not only the name", zh: "除了名字，还要看文件大小" }, text: { en: "Qwen4-35B-A3B sounds like a 17.5 GB model at 4 bits. Its Ollama download is 37 GB, partly because it carries about 20 billion extra parameters outside the “35B”.", zh: "按名字算，Qwen4-35B-A3B 的 4 位版本应该是 17.5 GB，但在 Ollama 上要下载 37 GB。原因之一是，它还有约 200 亿个参数没有算进“35B”里。" } },
      ],
    },
    {
      id: "a-router",
      kind: "mechanism",
      title: { en: "Use both, with a router", zh: "用分派程序配合使用两种模型" },
      blocks: [
        { type: "p", text: { en: "You do not have to pick one. A **router** is a small piece of code in the harness that chooses a model for each request. Watch three messages arrive at the shoe shop.", zh: "两种模型可以同时使用。**路由（router）**是 harness 里的一小段代码，负责为每个请求选择模型，下面称为“分派程序”。以鞋店收到的三条留言为例。" } },
        {
          type: "scene",
          scene: {
            title: { en: "Three messages, two models", zh: "三条留言，两个模型" },
            cols: 3,
            rows: 3,
            nodes: [
              { id: "inbox", label: { en: "Inbox", zh: "收件箱" }, icon: "message", tone: "data", col: 1, row: 2 },
              { id: "router", label: { en: "Router", zh: "分派程序" }, icon: "branch", tone: "harness", col: 2, row: 2 },
              { id: "local", label: { en: "Local model", zh: "本地模型" }, icon: "desktop", tone: "model", col: 3, row: 1 },
              { id: "cloud", label: { en: "Cloud model", zh: "云端模型" }, icon: "cloud", tone: "model", col: 3, row: 3 },
              { id: "person", label: { en: "Staff", zh: "客服人员" }, icon: "user", tone: "human", col: 1, row: 3 },
            ],
            edges: [["inbox", "router"], ["router", "local"], ["router", "cloud"], ["router", "person"]],
            steps: [
              {
                title: { en: "A simple message", zh: "一条简单留言" },
                text: { en: "The job is to choose one tag. The router reads its rules first.", zh: "任务只是选一个标签。分派程序先对照自己的规则。" },
                on: ["inbox", "router"],
                flow: [{ from: "inbox", to: "router", label: { en: "message 1", zh: "留言一" } }],
                card: { title: { en: "Message 1", zh: "留言一" }, by: "harness", chat: [{ by: "human", text: { en: "Do these run small?", zh: "这款鞋偏小吗？" } }], rows: [{ name: { en: "Job", zh: "任务" }, value: { en: "add a tag", zh: "打标签" } }, { name: { en: "Private data?", zh: "含隐私？" }, value: { en: "no", zh: "无" } }, { name: { en: "Goes to", zh: "去向" }, value: { en: "local: simple and frequent", zh: "本地：简单、高频" }, mark: "good" }] },
              },
              { title: { en: "The local model tags it", zh: "本地模型打标签" }, text: { en: "It returns one word. There are many such messages, and a small model is enough.", zh: "它只返回一个词。这样的留言很多，小模型就够用。" }, on: ["router", "local"], flow: [{ from: "router", to: "local", label: { en: "message 1", zh: "留言一" } }, { from: "local", to: "router", label: { en: "“size”", zh: "“尺码”" } }] },
              {
                title: { en: "A private message", zh: "一条含隐私的留言" },
                text: { en: "This one contains a phone number. The rule for private text comes before every other rule.", zh: "这条里有电话号码。隐私规则排在所有规则的最前面。" },
                on: ["inbox", "router", "local"],
                flow: [{ from: "inbox", to: "router", label: { en: "message 2", zh: "留言二" } }, { from: "router", to: "local", label: { en: "message 2", zh: "留言二" } }],
                card: { title: { en: "Message 2", zh: "留言二" }, by: "harness", chat: [{ by: "human", text: { en: "Call me on [number], my parcel is late", zh: "快递迟到了，请打 [号码] 找我" } }], rows: [{ name: { en: "Job", zh: "任务" }, value: { en: "summarise", zh: "写摘要" } }, { name: { en: "Private data?", zh: "含隐私？" }, value: { en: "yes", zh: "有" }, mark: "bad" }, { name: { en: "Goes to", zh: "去向" }, value: { en: "local: must not leave", zh: "本地：不能外传" }, mark: "good" }] },
              },
              {
                title: { en: "A hard job", zh: "一项复杂的工作" },
                text: { en: "Find why the shop's stock count is wrong, across many files. No customer data is needed, so it goes to the cloud.", zh: "库存数字有误，需要查阅很多文件才能找到原因。这项工作用不到客户资料，于是交给云端。" },
                on: ["router", "cloud"],
                flow: [{ from: "router", to: "cloud", label: { en: "task 3", zh: "任务三" } }],
                card: { title: { en: "Job 3", zh: "任务三" }, by: "harness", rows: [{ name: { en: "Job", zh: "任务" }, value: { en: "find a stock error", zh: "排查库存错误" } }, { name: { en: "Needs", zh: "需要" }, value: { en: "many steps, many files", zh: "很多步骤、很多文件" } }, { name: { en: "Private data?", zh: "含隐私？" }, value: { en: "no", zh: "无" } }, { name: { en: "Goes to", zh: "去向" }, value: { en: "cloud: hard", zh: "云端：难" }, mark: "good" }] },
              },
              { title: { en: "When nobody is sure", zh: "无法确定的时候" }, text: { en: "The local model gives a tag that is not on the list. If the text is private, the router asks a person. It does not quietly send it to the cloud.", zh: "如果本地模型给出了清单以外的标签，而内容又涉及隐私，分派程序会转给人处理，不会悄悄发到云端。" }, on: ["local", "router", "person"], flow: [{ from: "local", to: "router", label: { en: "unknown tag", zh: "未知标签" } }, { from: "router", to: "person", label: { en: "please check", zh: "请人确认" } }] },
            ],
          },
        },
        { type: "p", text: { en: "The router must run on your side. If you ask a cloud model whether a text is private, the text has already left. Routing can also save money: in the RouteLLM study, sending easier questions to a weaker model more than halved the cost in some tests, without lowering quality.", zh: "分派程序必须运行在你自己的环境里。如果先去问云端模型“这段话有没有隐私”，内容就已经发出去了。分派还能节省费用：在 RouteLLM 这项研究里，把较容易的问题交给较弱的模型，部分测试中的费用降了一半以上，质量没有下降。" } },
      ],
    },
    {
      id: "try-it",
      kind: "example",
      title: { en: "Sort the jobs, then read the code", zh: "先给任务分类，再看代码" },
      blocks: [
        {
          type: "sorter",
          data: {
            prompt: { en: "Where would you try each job first? The reason appears after you choose.", zh: "下面每项任务，你会先用本地模型还是云端模型来试？选择后会显示原因。" },
            bins: [
              { id: "local", label: { en: "Local", zh: "本地" }, tone: "data" },
              { id: "cloud", label: { en: "Cloud", zh: "云端" }, tone: "model" },
              { id: "either", label: { en: "Either, test both", zh: "均可，测后再定" }, tone: "neutral" },
            ],
            items: [
              { label: { en: "Tag thousands of support messages a day", zh: "每天给几千条客服留言打标签" }, bin: "local", icon: "flag", why: { en: "A short answer from a fixed list, repeated all day. A small model can often do it.", zh: "从固定清单里选一个短答案，整天重复。小模型往往就能做好。" } },
              { label: { en: "Fix a bug that touches twelve files", zh: "修复一个涉及十二个文件的 bug" }, bin: "cloud", icon: "code", why: { en: "Many linked decisions. Start with the strongest model you can use.", zh: "一连串互相影响的判断，先用你能用到的最强模型。" } },
              { label: { en: "Pull dates from medical letters that may not leave the hospital", zh: "从不得带出医院的病历信中提取日期" }, bin: "local", icon: "lock", why: { en: "The rule about the data decides before quality or price does.", zh: "数据不能外传，这一条先于质量和价格。" } },
              { label: { en: "Search notes on a ship with no internet", zh: "在没有网络的船上查笔记" }, bin: "local", icon: "compass", why: { en: "A cloud API needs a connection. A downloaded model does not.", zh: "云端 API 要联网，下载好的模型不用。" } },
              { label: { en: "Research a topic, compare sources and write a report", zh: "查资料、比对来源、写一份报告" }, bin: "cloud", icon: "search", why: { en: "A long task with judgement at each step.", zh: "任务长，每一步都要判断。" } },
              { label: { en: "Suggest the next few words while you type", zh: "打字时提示后面几个词" }, bin: "local", icon: "text", why: { en: "Very frequent and very short. No trip over the network is needed.", zh: "非常频繁，每次又很短，还省去了网络往返。" } },
              { label: { en: "Write short descriptions for 20 public products", zh: "给 20 件公开商品写简短介绍" }, bin: "either", icon: "file", why: { en: "Not private, not frequent, not very hard. Try both on a few and compare.", zh: "不涉及隐私，数量不多，也不太难。两种各写几条，比较后再决定。" } },
            ],
          },
        },
        { type: "p", text: { en: "[Ollama](https://ollama.com) is a program that downloads and runs models. It offers the same request format as OpenAI's API, so many existing libraries can talk to it. First run `ollama pull gemma4:12b`, a download of about 8 GB.", zh: "[Ollama](https://ollama.com) 是一个下载并运行模型的程序。它支持 OpenAI API 的请求格式，所以很多现成的库都能直接连接它。先运行 `ollama pull gemma4:12b`，大约要下载 8 GB。" } },
        { type: "fold", title: { en: "The code: router.py", zh: "代码：router.py" }, blocks: [
          {
            type: "code",
            lang: "python",
            title: { en: "router.py", zh: "router.py" },
            code: 'import re\n\nfrom anthropic import Anthropic\nfrom openai import OpenAI\n\n# Same machine. Ollama ignores the key, but the library needs one.\nlocal = OpenAI(base_url="http://localhost:11434/v1/", api_key="ollama")\ncloud = Anthropic()  # Reads ANTHROPIC_API_KEY.\n\nHARD_JOBS = {"debug", "plan", "research"}\nPRIVATE = re.compile(r"[\\w.+-]+@[\\w-]+\\.\\w+|\\+?\\d[\\d -]{6,}\\d")  # email, phone\n\ndef choose(job, text):\n    if PRIVATE.search(text):\n        return "local"  # This rule always comes first.\n    return "cloud" if job in HARD_JOBS else "local"\n\ndef ask_local(prompt):\n    reply = local.chat.completions.create(\n        model="gemma4:12b",\n        messages=[{"role": "user", "content": prompt}],\n    )\n    return reply.choices[0].message.content\n\ndef ask_cloud(prompt):\n    reply = cloud.messages.create(\n        model="claude-opus-5-6",\n        max_tokens=4096,\n        messages=[{"role": "user", "content": prompt}],\n    )\n    return "".join(b.text for b in reply.content if b.type == "text")\n\ndef run(job, text):\n    ask = ask_local if choose(job, text) == "local" else ask_cloud\n    return ask(f"Job: {job}\\n\\n{text}")\n\nprint(run("tag as size, delivery or refund", "Do these run small?"))',
          },
          { type: "p", text: { en: "The two calls look almost the same. Only the address, the model name and the shape of the reply differ. The pattern catches emails and phone numbers, but not names or street addresses. For real private data, make “local” the default and list what may leave.", zh: "两种调用几乎一样，差别只在地址、模型名和返回结果的结构。这里的正则能找出邮箱和电话，却认不出姓名和住址。处理真正的隐私数据时，应该默认走本地，再列出哪些内容允许外发。" } },
        ] },
      ],
    },
    {
      id: "choose",
      kind: "practice",
      title: { en: "How to decide", zh: "如何选择" },
      blocks: [
        {
          type: "table",
          head: [{ en: "Ask yourself", zh: "先问自己" }, { en: "Points to local", zh: "偏向本地" }, { en: "Points to cloud", zh: "偏向云端" }],
          rows: [
            [{ en: "May the text leave?", zh: "内容能外传吗？" }, { en: "No, by law or contract", zh: "法律或合同不允许" }, { en: "Yes, and the provider's terms suit you", zh: "可以，服务商的条款也合适" }],
            [{ en: "How hard is the job?", zh: "任务有多难？" }, { en: "One step with a short answer", zh: "一步完成，答案很短" }, { en: "Many steps, tools and judgement", zh: "步骤多，要用工具，还要判断" }],
            [{ en: "How often does it run?", zh: "多久运行一次？" }, { en: "All day, so the machine stays busy", zh: "全天运行，机器不会闲置" }, { en: "Now and then, or in sudden peaks", zh: "偶尔使用，或用量突然增加" }],
            [{ en: "Is there a connection?", zh: "有网络吗？" }, { en: "None, or a poor one", zh: "没有，或者很差" }, { en: "Reliable", zh: "稳定" }],
            [{ en: "Who looks after it?", zh: "谁来维护？" }, { en: "Someone can update and secure the machine", zh: "有人负责更新机器、保证安全" }, { en: "Nobody has time for that", zh: "没有人有时间维护" }],
          ],
        },
        { type: "p", text: { en: "Several families can run locally. Qwen from Alibaba is a popular first choice, and there are good alternatives. Sizes below are Ollama downloads seen in December 2026. Leave spare memory on top.", zh: "多家公司的模型可以在本地运行。阿里巴巴的 Qwen（千问）是很多人的第一选择，其他几家也值得一试。下面是 2026 年 12 月在 Ollama 上看到的下载大小，实际运行还要多留一些内存。" } },
        {
          type: "table",
          head: [{ en: "Model", zh: "模型" }, { en: "Download", zh: "下载大小" }, { en: "Think of it as", zh: "大致定位" }],
          rows: [
            [{ en: "Gemma 4 12B (Google)", zh: "Gemma 4 12B（Google）" }, { en: "about 8 GB", zh: "约 8 GB" }, { en: "A first try on a 16 GB computer", zh: "16 GB 内存的电脑可以先试它" }],
            [{ en: "gpt-oss 20B (OpenAI)", zh: "gpt-oss 20B（OpenAI）" }, { en: "14 GB", zh: "14 GB" }, { en: "Made to run within 16 GB, with little room to spare", zh: "按 16 GB 内存设计，但余量很小" }],
            [{ en: "Qwen 3.8 27B (Alibaba)", zh: "Qwen 3.8 27B（阿里巴巴）" }, { en: "about 19 GB", zh: "约 19 GB" }, { en: "For a 32 GB computer", zh: "适合 32 GB 内存的电脑" }],
            [{ en: "Muse Glimmer 1.5 30B (Meta)", zh: "Muse Glimmer 1.5 30B（Meta）" }, { en: "19 GB", zh: "19 GB" }, { en: "For a 32 GB computer", zh: "适合 32 GB 内存的电脑" }],
            [{ en: "Mistral 5 Nano 95B (Mistral)", zh: "Mistral 5 Nano 95B（Mistral）" }, { en: "about 53 GB", zh: "约 53 GB" }, { en: "For a large workstation. Very large companies need a separate licence", zh: "需要大内存工作站，超大型公司要另谈许可" }],
            [{ en: "DeepSeek V4.1 Flash", zh: "DeepSeek V4.1 Flash" }, { en: "511 GB", zh: "511 GB" }, { en: "Open weights, but server hardware", zh: "权重开放，但要服务器级硬件" }],
          ],
        },
        { type: "p", text: { en: "This list will age quickly. Keep 50 real examples of your own job, run each candidate on them, and pick the smallest one that passes.", zh: "这张表很快会过时。更可靠的办法是保留 50 个自己业务中的真实例子，用它们测试每个候选模型，再从通过的模型中选择最小的一个。" } },
      ],
    },
    {
      id: "honest-limits",
      kind: "practice",
      title: { en: "Local is not automatically private or cheap", zh: "本地不等于一定私密，也不等于一定便宜" },
      blocks: [
        {
          type: "list",
          items: [
            { en: "**Something may still leave.** Ollama also offers cloud models through the same local program. A model name ending in `cloud` runs on its servers. Set `OLLAMA_NO_CLOUD=1` to turn this off.", zh: "**内容仍可能传出去。** Ollama 这个本地程序也能调用云端模型，名字以 `cloud` 结尾的就运行在它的服务器上。设置 `OLLAMA_NO_CLOUD=1` 可以关掉。" },
            { en: "**Tools can leak too.** If a local agent searches the web or saves logs to an online service, text goes out that way. Check the whole path.", zh: "**工具也会泄露。** 本地 agent 如果上网搜索，或把日志存到在线服务，内容同样会传出去。要检查整条路径。" },
            { en: "**Your machine needs protection.** Ollama listens only to your own computer by default. If you open it to the network, others may reach it.", zh: "**自己的机器也要防护。** Ollama 默认只接受本机访问。一旦开放到网络，别人就可能连上来。" },
            { en: "**Cloud does not mean your text trains the model.** Anthropic's commercial terms say it may not train on customer content. Terms and storage times differ, so read them for each provider and plan.", zh: "**用云端，不等于内容会被拿去训练。** Anthropic 的商业条款写明，不得用客户内容训练模型。各家的条款和保存时间不同，要按服务商和套餐逐一确认。" },
            { en: "**Free to download, not free to run.** You pay for hardware, power and somebody's time.", zh: "**下载免费，运行不免费。** 硬件、电费和维护时间都是成本。" },
          ],
        },
        { type: "note", tone: "example", title: { en: "Check the price first (example volume)", zh: "先计算费用（用量为举例）" }, text: { en: "Say you tag 10,000 messages a day, 300 tokens each. That is 3 million input tokens. In December 2026, Claude Haiku 5.5, a small cloud model, cost $0.10 per million for short prompts. The input would cost about $0.30 a day, with output extra. Buying a machine only to save that makes little sense. Doing it for privacy may.", zh: "假设每天给 1 万条留言打标签，每条 300 个 token，输入一共 300 万 token。2026 年 12 月，小型云端模型 Claude Haiku 5.5 处理短提示的价格是每百万输入 token 0.10 美元，输入部分每天约 0.30 美元，输出另算。只为节省这笔费用而购买机器并不经济，为了隐私则可能值得。" } },
        { type: "note", tone: "key", title: { en: "Remember", zh: "记住" }, text: { en: "Check the rules for your data first, then the difficulty, then the cost. For most agent projects, build with a strong cloud model, then move simple steps to a smaller one when tests show it is good enough.", zh: "先看数据规定，再看难度，最后算成本。多数 agent 项目可以先用能力强的云端模型开发，等测试证明小模型也能胜任，再把简单的步骤换过去。" } },
      ],
    },
  ],
  tools: [
    { name: "Ollama", brand: "ollama", url: "https://docs.ollama.com", text: { en: "Download and run a model with one command. An easy first step on your own computer.", zh: "一条命令就能下载并运行模型，适合在自己电脑上入门。" } },
    { name: "LM Studio", brand: "lmstudio", url: "https://lmstudio.ai/docs/developer/openai-compat", text: { en: "A desktop app for local models, with a local server for your code.", zh: "带界面的本地模型应用，也能开一个本地服务供代码调用。" } },
    { name: "vLLM", brand: "vllm", url: "https://docs.vllm.ai/en/latest/", text: { en: "Serves an open-weight model to many users from your own server.", zh: "在自己的服务器上运行开放权重模型，供很多人同时使用。" } },
    { name: "Claude API", brand: "claude", url: "https://platform.claude.com/docs/en/models/overview", text: { en: "Cloud models from small and cheap to very strong, through one API.", zh: "通过同一个 API 使用云端模型，从便宜的小模型到很强的大模型都有。" } },
  ],
  quiz: [
    { q: { en: "A model has 20 billion weights, stored at 4 bits each. About how much memory do the weights alone need?", zh: "一个模型有 200 亿个权重，每个用 4 位存储。仅权重大约需要多少内存？" }, options: [{ en: "5 GB", zh: "5 GB" }, { en: "10 GB", zh: "10 GB" }, { en: "80 GB", zh: "80 GB" }], answer: 1, miss: { 0: { en: "That would be 2 bits per weight. At 4 bits, two weights fit in one byte.", zh: "5 GB 相当于每个权重只占 2 位。用 4 位存储时，两个权重占 1 个字节。" }, 2: { en: "80 is the number of gigabits. Divide by 8 to get gigabytes.", zh: "80 是以 Gb（位）计算的结果，还要除以 8 才能换算成 GB（字节）。" } }, why: { en: "20 billion x 4 / 8 = 10 billion bytes, or 10 GB. The conversation and the program need more on top.", zh: "200 亿 × 4 ÷ 8 = 100 亿字节，也就是 10 GB。对话内容和程序本身还要另外占用。" } },
    { q: { en: "If an agent uses a local model, all of its text stays on your computer.", zh: "只要 agent 使用本地模型，所有内容就都会留在你的电脑上。" }, answer: false, why: { en: "Its tools can still send text out, for example through a web search or an online log service. Check the whole path.", zh: "它的工具仍可能把内容传出去，例如上网搜索，或把日志存到在线服务。要检查整条路径。" } },
    { q: { en: "Your router asks a cloud model whether each message is private, then picks a model. What is wrong?", zh: "你的分派程序先问云端模型“这条留言有没有隐私”，再决定用哪个模型。问题在哪里？" }, options: [{ en: "The private text has already been sent out", zh: "隐私内容在检查时已经发出去了" }, { en: "Cloud models cannot recognise private text", zh: "云端模型无法识别留言中的隐私" }, { en: "A router may only use one model", zh: "分派程序只能固定使用一个模型" }], answer: 0, miss: { 1: { en: "They can often recognise it. The trouble is what they receive in order to do so.", zh: "它们通常能识别。问题在于，为了识别，它们先收到了什么。" }, 2: { en: "A router exists to choose between models. Look at what the first step sends.", zh: "分派程序的作用就是在多个模型之间选择。请留意第一步发送了什么。" } }, why: { en: "The check itself sends the text. Do it with a rule or a model on your own machine.", zh: "检查这一步本身就把内容传出去了。应该在自己的机器上，用规则或本地模型来判断。" } },
    { q: { en: "Which of these jobs would you try on a local model first? Select all that apply.", zh: "下面哪些任务适合先用本地模型尝试？" }, options: [{ en: "Mark 5,000 short reviews a day as good or bad", zh: "每天把 5000 条短评标为好评或差评" }, { en: "Plan and make a large change to a public code project", zh: "为一个公开的代码项目规划并完成大范围修改" }, { en: "Summarise contracts that may not leave the company", zh: "为不得传出公司的合同写摘要" }, { en: "Sort notes on a train with no internet", zh: "在没有网络的火车上整理笔记" }], answer: [0, 2, 3], miss: { 1: { en: "The code is public, so privacy is no reason to stay local, and the many linked decisions need a strong model.", zh: "代码本来就是公开的，不需要为了保密留在本地，而且大量相互影响的判断需要能力强的模型。" } }, why: { en: "Simple frequent work, text that must stay with you and a missing connection all point to local. The code project is public, but it needs many linked decisions, so a strong cloud model is the better start.", zh: "简单而频繁的工作、不能外传的内容、没有网络的环境，都偏向本地。代码项目虽然公开，却需要很多互相影响的判断，更适合先用能力强的云端模型。" } },
    { q: { en: "You are building an agent that fixes bugs in a public project, a few times a week. What is a sensible start?", zh: "你要开发一个 agent，每周为一个公开项目修复几次 bug。怎样开始比较合理？" }, options: [{ en: "Buy a server for a local model, because downloads are free", zh: "购买服务器运行本地模型，因为下载免费" }, { en: "Use the smallest local model for every step", zh: "每一步都使用最小的本地模型" }, { en: "Use a strong cloud model, and test smaller ones later", zh: "先用能力强的云端模型，以后再测试小模型" }], answer: 2, miss: { 0: { en: "The download is free, but the server is not, and it would stand idle most of the week.", zh: "下载免费，但服务器要花钱，而且一周里大部分时间都闲着。" }, 1: { en: "Fixing bugs is hard work for a small model. Find out what works first, then try to save.", zh: "修复 bug 对小模型来说很难。应先确认什么方案可行，再考虑节省。" } }, why: { en: "The work is hard, rare and not private. All three point to the cloud.", zh: "任务难、次数少、内容又公开，三点都偏向云端。" } },
  ],
  sources: [
    { label: "Artificial Analysis: LLM leaderboard", url: "https://artificialanalysis.ai/leaderboards/models" },
    { label: "Google: Gemma 4 sizes and memory", url: "https://gemma.ai/models/gemma-4/" },
    { label: "Hugging Face: Quantization concepts", url: "https://huggingface.co/docs/transformers/main/en/quantization/concept_guide" },
    { label: "Qwen4-35B-A3B model card", url: "https://huggingface.co/Qwen/Qwen4-35B-A3B" },
    { label: "Ollama: Qwen4 downloads", url: "https://ollama.com/library/qwen4/tags" },
    { label: "Ollama: Qwen 3.8", url: "https://ollama.com/library/qwen3.8" },
    { label: "Ollama: Gemma 4", url: "https://ollama.com/library/gemma4" },
    { label: "Ollama: gpt-oss", url: "https://ollama.com/library/gpt-oss" },
    { label: "Ollama: Muse Glimmer 1.5", url: "https://ollama.com/library/muse-glimmer-1.5" },
    { label: "Ollama: Mistral 5 Nano", url: "https://ollama.com/library/mistral-5-nano" },
    { label: "Ollama: DeepSeek V4.1 Flash", url: "https://ollama.com/library/deepseek-v4.1-flash" },
    { label: "Ollama: OpenAI compatibility", url: "https://docs.ollama.com/api/openai-compatibility" },
    { label: "Ollama: FAQ (privacy, network, cloud switch)", url: "https://docs.ollama.com/faq" },
    { label: "RouteLLM: Learning to route between models", url: "https://arxiv.org/abs/2406.18665" },
    { label: "Claude Docs: Python SDK", url: "https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/python" },
    { label: "Claude Docs: Claude Haiku 5.5", url: "https://platform.claude.com/docs/en/models/haiku-5-5/overview" },
    { label: "Anthropic: Commercial Terms of Service", url: "https://www.anthropic.com/legal/commercial-terms" },
  ],
};
