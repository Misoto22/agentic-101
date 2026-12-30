import type { LessonBody } from "../types";

export const howAModelWorks: LessonBody | null = {
  essence: {
    en: "A model reads text and predicts the next small piece, again and again, until the answer is complete.",
    zh: "模型读入文字，预测接下来的一小块，再预测下一块，直到写完整个回答。",
  },
  sections: [
    {
      id: "one-small-job",
      kind: "idea",
      title: { en: "One small job, repeated", zh: "一个小步骤，重复很多次" },
      blocks: [
        { type: "p", text: { en: "A shop uses a model to write to customers. It gives the model the start of a sentence: “Your order will arrive on”. The model works out which piece of text is likely to come next, adds it, and looks at the longer sentence again. A whole email is written this way.", zh: "一家网店用模型给顾客写消息。网店给它一句话的开头：“您的订单预计送达时间是”。模型算出后面最可能接什么，把它接上，再根据变长的句子继续计算。一整封邮件就是这样写成的。" } },
        {
          type: "terms",
          items: [
            { term: { en: "Token", zh: "Token" }, icon: "puzzle", text: { en: "The small piece a model reads and writes. It can be a word, part of a word, a character or a punctuation mark. Each model has its own way of cutting text.", zh: "模型读写的最小单位，可以是一个词、半个词、一个字或一个标点。不同模型的切分方式不同。" } },
            { term: { en: "Prediction", zh: "预测" }, icon: "chart", text: { en: "For each possible next token, the model gives a probability: how likely that token is to follow this text.", zh: "对每个可能的下一个 token，模型都给出一个概率，表示它接在这段文字后面的可能性有多大。" } },
            { term: { en: "Training", zh: "训练" }, icon: "graduate", text: { en: "The stage where the model adjusts billions of internal numbers by practising on a very large amount of text, and is then taught to be a helpful assistant. When you use it, those numbers no longer change.", zh: "模型先在海量文字上反复练习，调整内部数以十亿计的数字，再学习怎样成为有用的助手。到你使用它的时候，这些数字已经不再变化。" } },
          ],
        },
        { type: "p", text: { en: "Predicting the next token sounds simple, but doing it well takes a lot. To continue a bug report correctly, it helps to have learned how code behaves. That is where the useful abilities come from.", zh: "预测下一个 token 听起来简单，要做好却很难。想把一份 bug 报告正确地接着写下去，就需要了解代码是怎样运行的。模型的各种能力就是这样形成的。" } },
      ],
    },
    {
      id: "token-by-token",
      kind: "mechanism",
      title: { en: "How a sentence comes out", zh: "一句话是怎样生成的" },
      blocks: [
        {
          type: "scene",
          scene: {
            title: { en: "Writing one line to a customer", zh: "给顾客写一句话" },
            cols: 3,
            rows: 2,
            nodes: [
              { id: "text", label: { en: "Text so far", zh: "已有文字" }, icon: "text", tone: "data", col: 1, row: 1 },
              { id: "model", label: { en: "Model", zh: "模型" }, icon: "brain", tone: "model", col: 3, row: 1 },
              { id: "odds", label: { en: "Probabilities", zh: "概率表" }, icon: "chart", tone: "data", col: 3, row: 2 },
              { id: "pick", label: { en: "Pick one", zh: "选一个" }, icon: "target", tone: "neutral", col: 1, row: 2 },
            ],
            edges: [["text", "model"], ["model", "odds"], ["odds", "pick"], ["pick", "text"]],
            steps: [
              {
                title: { en: "Cut the text into tokens", zh: "把文字切成 token" },
                text: { en: "The model works with numbers, so each token is replaced by its number in a fixed list. The cut and the numbers here are made up for the example.", zh: "模型只处理数字，所以每个 token 会换成它在一张固定词表里的编号。这里的切法和编号是为举例编的。" },
                on: ["text", "model"],
                flow: [{ from: "text", to: "model", label: { en: "tokens", zh: "token" } }],
                card: { title: { en: "Text as tokens", zh: "切分结果" }, by: "data", table: { head: [{ en: "Token", zh: "Token" }, { en: "Its number", zh: "编号" }], rows: [{ cells: [{ en: "Your", zh: "您的" }, { en: "7927", zh: "8113" }] }, { cells: [{ en: "order", zh: "订单" }, { en: "2015", zh: "5520" }] }, { cells: [{ en: "will", zh: "预计" }, { en: "690", zh: "9034" }] }, { cells: [{ en: "arrive", zh: "送达" }, { en: "11180", zh: "7718" }] }, { cells: [{ en: "on", zh: "时间是" }, { en: "389", zh: "2450" }] }] } },
              },
              {
                title: { en: "Score what could come next", zh: "给每个候选打分" },
                text: { en: "The model returns a probability for every token in its list. Most are close to zero.", zh: "模型给词表里每个 token 都算出一个概率，绝大多数都接近零。" },
                on: ["model", "odds"],
                flow: [{ from: "model", to: "odds", label: { en: "scores", zh: "打分" } }],
                card: { title: { en: "Top candidates", zh: "排在前面的候选" }, by: "model", bars: [{ name: { en: "Friday", zh: "周五" }, value: 46, shown: { en: "46%", zh: "46%" } }, { name: { en: "Monday", zh: "周一" }, value: 21, shown: { en: "21%", zh: "21%" } }, { name: { en: "the", zh: "明天" }, value: 14, shown: { en: "14%", zh: "14%" } }, { name: { en: "Tuesday", zh: "周二" }, value: 9, shown: { en: "9%", zh: "9%" } }, { name: { en: "all others", zh: "其他全部" }, value: 10, shown: { en: "10%", zh: "10%" } }] },
              },
              { title: { en: "Pick one token", zh: "选出一个 token" }, text: { en: "One candidate is drawn. Likely ones win more often, and a less likely one can still win.", zh: "从候选里抽出一个。概率高的更常被抽中，概率低的偶尔也会被抽中。" }, on: ["odds", "pick"], flow: [{ from: "odds", to: "pick", label: { en: "draw", zh: "抽取" } }] },
              { title: { en: "Add it and start over", zh: "接到末尾，重新开始" }, text: { en: "The chosen token joins the text. The model reads the longer text and predicts again. What it has already written now shapes what it writes next.", zh: "选中的 token 接到文字末尾，模型读着更长的文字再预测一次。它已经写下的内容，会影响后面怎么写。" }, on: ["pick", "text"], flow: [{ from: "pick", to: "text", label: { en: "“Friday”", zh: "“周五”" } }] },
              { title: { en: "Stop", zh: "停下" }, text: { en: "One special token means “I am done”. When it is picked, or a length limit is reached, the answer ends.", zh: "有一个特殊的 token 表示“写完了”。抽到它，或者达到长度上限，回答就结束。" }, on: ["text"], card: { title: { en: "Finished text", zh: "写完的文字" }, by: "model", chat: [{ by: "model", text: { en: "Your order will arrive on Friday.", zh: "您的订单预计送达时间是周五。" } }] } },
            ],
          },
        },
        { type: "note", tone: "key", title: { en: "Look at step 2 again", zh: "回顾第 2 步" }, text: { en: "Nobody told the model when this order ships. “Friday” is only a likely word in a sentence like this. A plausible sentence and a true sentence can look exactly the same.", zh: "没有人告诉过模型这张订单什么时候送达。“周五”只是这类句子里常见的词。一句通顺的话和一句真实的话，看上去可能完全一样。" } },
      ],
    },
    {
      id: "try-temperature",
      kind: "example",
      title: { en: "Try it: the same start, different endings", zh: "动手尝试：同一个开头，不同的结尾" },
      blocks: [
        { type: "p", text: { en: "**Temperature** controls how the draw is made. Near 0, the top candidate almost always wins. Higher up, the chances even out and unusual tokens appear more often. Move it and watch the bars. The percentages are invented to show the effect.", zh: "**温度**（temperature）控制抽取的方式。接近 0 时，几乎总是选中概率最高的候选；调高之后，各候选的机会更平均，少见的 token 也更常出现。拖动滑块，观察柱形的变化。这里的百分比是为演示效果编的。" } },
        {
          type: "tokens",
          data: {
            prompts: [
              { text: { en: "Your order will arrive on", zh: "您的订单预计送达时间是" }, options: [{ token: { en: "Friday", zh: "周五" }, weight: 46 }, { token: { en: "Monday", zh: "周一" }, weight: 24 }, { token: { en: "the", zh: "明天" }, weight: 17 }, { token: { en: "Tuesday", zh: "周二" }, weight: 13 }] },
              { text: { en: "The capital of France is", zh: "法国的首都是" }, options: [{ token: { en: "Paris", zh: "巴黎" }, weight: 96 }, { token: { en: "a", zh: "一座" }, weight: 2 }, { token: { en: "located", zh: "位于" }, weight: 1 }, { token: { en: "Lyon", zh: "里昂" }, weight: 1 }] },
              { text: { en: "A good name for a coffee shop is", zh: "给咖啡店起个好名字，可以叫" }, options: [{ token: { en: "Daily", zh: "日常" }, weight: 30 }, { token: { en: "Morning", zh: "清晨" }, weight: 27 }, { token: { en: "Corner", zh: "街角" }, weight: 23 }, { token: { en: "Slow", zh: "慢慢" }, weight: 20 }] },
            ],
          },
        },
        { type: "p", text: { en: "Compare the second and third prompts. When one answer is far ahead, temperature changes little. When many answers are fine, it changes a lot.", zh: "比较第二句和第三句。有一个答案明显领先时，温度的影响很小；多个答案都合适时，影响就很大。" } },
        { type: "note", tone: "warn", title: { en: "You may not get this control", zh: "这个参数不一定可以调整" }, text: { en: "Some APIs let you set `temperature`. Recent Claude models, Opus 5.6 included, ask you to leave it out, and a request that sets it can return an error. You steer them with instructions. Even where temperature 0 is allowed, two identical requests can give different answers.", zh: "有些 API 可以设置 `temperature`。较新的 Claude 模型（包括 Opus 5.6）要求不要传这个参数，传了可能直接报错。要调整输出，就通过指令来说明。即使某个 API 允许设成 0，两次相同的请求也可能得到不同的回答。" } },
      ],
    },
    {
      id: "what-follows",
      kind: "practice",
      title: { en: "Three limits to design around", zh: "三个要提前考虑的限制" },
      blocks: [
        { type: "p", text: { en: "Each limit below follows from the mechanism you just saw. Better models soften some of them. Your program still has to handle all three.", zh: "下面三个限制都来自刚才的机制。更强的模型能减轻其中一些，但你的程序仍然要把三个都处理好。" } },
        {
          type: "table",
          head: [{ en: "Limit", zh: "限制" }, { en: "Why it happens", zh: "为什么会这样" }, { en: "What to do", zh: "应对方法" }],
          rows: [
            [{ en: "It keeps nothing between calls", zh: "两次调用之间，它不保留任何内容" }, { en: "Its internal numbers do not change while you use it. Each call starts from the text it is given. This is called **stateless**.", zh: "使用过程中，它内部的数字不会变，每次调用都从收到的文字重新开始。这叫**无状态**。" }, { en: "Give it the history each time. See [The context window](/learn/context-window).", zh: "每次都附上历史记录。见[上下文窗口](/learn/context-window)。" }],
            [{ en: "It can sound sure and be wrong", zh: "它可能说得很肯定，但内容是错的" }, { en: "It writes likely text, and a confident tone is likely too. This error is called a **hallucination**.", zh: "它写的是概率高的文字，而肯定的语气同样很常见。这种错误叫**幻觉**。" }, { en: "Give it the real data, allow “I don’t know”, and check facts that matter.", zh: "把真实数据给它，允许它说“不知道”，重要的事实另外核对。" }],
            [{ en: "It does not know recent events", zh: "它不知道最近发生的事" }, { en: "Its training text ends at some date, the **knowledge cutoff**. It never saw your private data either.", zh: "训练用的文字截止到某一天，这叫**知识截止日期**。你的私有数据它也从没见过。" }, { en: "Fetch the facts with [a tool](/learn/tool-calling) or [retrieval](/learn/rag).", zh: "用[工具](/learn/tool-calling)或[检索](/learn/rag)获取事实。" }],
          ],
        },
        { type: "p", text: { en: "Back to the shop. Here is the same question sent twice. The second version supplies the fact, so the likely answer is also the true one.", zh: "回到那家网店。同一个问题问两次，第二次把事实一起给了模型，这时最可能的回答也就是真实的回答。" } },
        {
          type: "code",
          lang: "json",
          title: { en: "Give the fact, then ask", zh: "先给事实，再提问" },
          code: '// 1. The model can only guess\n{ "role": "user", "content": "When will order 1042 arrive?" }\n\n// 2. The model can read the answer\n{ "role": "user", "content":\n  "Order 1042: shipped 3 March, carrier estimate 6 March.\\n\n   Answer only from this record. If it is not there, say so.\\n\n   When will order 1042 arrive?" }',
        },
      ],
    },
  ],
  tools: [
    { name: "Token counting API", brand: "claude", url: "https://platform.claude.com/docs/en/build-with-claude/token-counting", text: { en: "Tells you how many tokens a message has for a given Claude model, before you send it.", zh: "发送之前，先查一段消息在某个 Claude 模型里算多少 token。" } },
    { name: "Ollama", brand: "ollama", url: "https://ollama.com", text: { en: "Runs open-weight models on your own computer. Handy for changing the temperature and seeing the effect yourself.", zh: "在自己的电脑上运行开放权重模型，适合自己调整温度并观察效果。" } },
  ],
  quiz: [
    { q: { en: "A model states a delivery date in a confident tone. What does the tone tell you?", zh: "模型用很肯定的语气说出一个送达日期。这种语气说明什么？" }, options: [{ en: "It looked the order up", zh: "它查询过这张订单" }, { en: "The date is probably right", zh: "这个日期很可能是对的" }, { en: "Nothing about whether the date is true", zh: "不能说明日期是否真实" }], answer: 2, miss: { 0: { en: "Nothing here shows a lookup. The model can write this sentence without one.", zh: "这里没有任何查询记录。模型不查询，也能写出这句话。" }, 1: { en: "A sure tone and a correct fact are separate things. Invented dates can sound just as sure.", zh: "语气肯定和内容正确是两回事，编造的日期听起来也可以同样肯定。" } }, why: { en: "Tone is part of the predicted text. Only a real source, such as the order record, can show the date is true.", zh: "语气也是预测出来的文字。只有真实的来源，比如订单记录，才能证明日期是对的。" } },
    { q: { en: "Even at temperature 0, two identical requests can give different answers.", zh: "即使温度设为 0，两次相同的请求也可能得到不同的回答。" }, answer: true, why: { en: "A temperature near 0 makes the top candidate win almost every time, but identical answers are not guaranteed.", zh: "温度接近 0 时，几乎总是选中概率最高的候选，但并不保证每次的回答完全相同。" } },
    { q: { en: "You tell a model your name. In a new call you send only “What is my name?”. What happens?", zh: "你告诉模型你的名字，然后在一次新的调用里只发送“我叫什么？”。结果会怎样？" }, options: [{ en: "It cannot know, because the name is not in this call", zh: "它无法知道，因为这次调用里没有你的名字" }, { en: "It remembers, because it learned your name", zh: "它记得，因为它已经学到了你的名字" }, { en: "It remembers only if the temperature is 0", zh: "只有温度设为 0 时，它才记得" }], answer: 0, miss: { 1: { en: "The model does not learn from a call. Its weights stay the same.", zh: "模型不会从调用中学习，它的权重没有变化。" }, 2: { en: "Temperature changes how the next token is picked. It stores nothing.", zh: "温度只影响怎样抽取下一个 token，不会保存任何内容。" } }, why: { en: "Calls do not change the model, and each one starts from the text it is given. To make the name available, send the earlier messages again.", zh: "调用不会改变模型，每次调用都从收到的文字重新开始。要让它知道名字，就需要再次发送之前的消息。" } },
    { q: { en: "A shop's model invents delivery dates. Which changes help? Choose all that apply.", zh: "一家网店的模型会编造送达日期。哪些做法有助于解决这个问题？" }, options: [{ en: "Ask it to answer in a more confident tone", zh: "要求它用更肯定的语气回答" }, { en: "Put the order record in the request", zh: "把订单记录放进请求里" }, { en: "Allow it to say that it does not know", zh: "允许它回答“不知道”" }, { en: "Give it a tool that looks up orders", zh: "为它提供查询订单的工具" }], answer: [1, 2, 3], miss: { 0: { en: "The dates would still be invented, and harder to doubt.", zh: "日期仍然是编造的，只是更难让人起疑。" } }, why: { en: "The record and the tool supply the real date, and permission to say “I don’t know” removes the need to guess. A confident tone changes only how the answer sounds.", zh: "订单记录和工具能提供真实日期，允许回答“不知道”可以减少猜测。更肯定的语气只改变说法，不会让日期更准确。" } },
    { q: { en: "For which task does a higher temperature change the result most?", zh: "对于下面哪个任务，调高温度对结果的影响最大？" }, options: [{ en: "Naming the capital of France", zh: "说出法国的首都" }, { en: "Suggesting names for a shop", zh: "为一家店起名字" }, { en: "Copying an order number", zh: "照抄一个订单号" }], answer: 1, miss: { 0: { en: "One answer is far ahead of all others, so the pick hardly changes.", zh: "有一个答案遥遥领先，所以抽取的结果几乎不变。" }, 2: { en: "There is only one correct next digit each time, so other picks are very unlikely.", zh: "每一位都只有一个正确的数字，抽到其他数字的可能性很小。" } }, why: { en: "Many names are about equally good, so the draw matters. The other two have one answer far ahead.", zh: "合适的名字有很多，概率相近，所以抽取的结果影响很大。另外两个任务都有一个明显领先的答案。" } },
  ],
  sources: [
    { label: "Claude docs: Glossary (tokens, temperature, pretraining)", url: "https://platform.claude.com/docs/en/about-claude/glossary" },
    { label: "Claude docs: Reduce hallucinations", url: "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations" },
    { label: "Claude docs: Claude Opus 5.6 migration guide (sampling parameters)", url: "https://platform.claude.com/docs/en/models/opus-5-6/migration-guide" },
    { label: "Claude docs: Models overview (knowledge cutoffs)", url: "https://platform.claude.com/docs/en/models/overview" },
  ],
};
