import type { LessonBody } from "../types";

export const rag: LessonBody | null = {
  essence: {
    en: "Find the few passages that matter, put them in front of the model, and ask it to answer from them.",
    zh: "先找出最相关的几段文字，放到模型面前，再让它依据这些文字回答。",
  },
  sections: [
    {
      id: "open-book",
      kind: "idea",
      title: { en: "An open-book exam", zh: "一场开卷考试" },
      blocks: [
        { type: "p", text: { en: "A customer asks your shop: “Can I send shoes back after 20 days?” The model has never read your return policy. If it answers from what it learned in training, it may give a polite, confident and wrong answer.", zh: "客户问你的网店：“鞋子买了 20 天还能退吗？”模型从没读过你的退货规则。如果只凭训练时学到的内容回答，它可能给出一个礼貌、自信但错误的答案。" } },
        { type: "p", text: { en: "The fix is to let it look things up. First search your documents, then add the best passages to the message, then ask for an answer based on them. This is **retrieval-augmented generation**, or RAG. Retrieval means finding. Generation means writing.", zh: "解决办法是让它先查资料：在你的文档里搜索，把最合适的几段加进消息，再要求它依据这些内容回答。这就是**检索增强生成**，简称 RAG。检索是查找，生成是写作。" } },
        { type: "p", text: { en: "Nothing inside the model changes. It only receives better text. That is why you can correct a document today and get the new answer as soon as the search index is updated.", zh: "模型本身没有任何改变，只是收到了更合适的文字。所以今天改了文档，搜索索引一更新，就能得到新的答案。" } },
      ],
    },
    {
      id: "from-files-to-answer",
      kind: "mechanism",
      title: { en: "Split, embed, store, search, answer", zh: "切分、向量化、存储、搜索、回答" },
      blocks: [
        {
          type: "terms",
          items: [
            { term: { en: "Chunk", zh: "文本块（chunk）" }, icon: "scissors", text: { en: "A passage cut from a document, often one or a few paragraphs.", zh: "从文档里切出来的一段文字，通常是一段或几段。" } },
            { term: { en: "Embedding", zh: "向量（embedding）" }, icon: "ruler", text: { en: "A list of numbers that stands for the meaning of a text. Texts with similar meaning get numbers that lie close together.", zh: "代表一段文字含义的一串数字。意思相近的文字，数字也相近。" } },
            { term: { en: "Index", zh: "索引（index）" }, icon: "database", text: { en: "A store that finds the nearest embeddings quickly. A vector database is one kind.", zh: "能快速找出最近向量的存储，向量数据库就是其中一种。" } },
          ],
        },
        { type: "p", text: { en: "The work happens in two parts. The first three steps prepare the documents, before anyone asks. The rest runs for each question.", zh: "整个过程分两部分：前三步在有人提问之前完成，用来准备文档；后面的步骤每次提问都会执行。" } },
        {
          type: "scene",
          scene: {
            title: { en: "“Can I send shoes back after 20 days?”", zh: "“鞋子买了 20 天还能退吗？”" },
            cols: 5,
            rows: 2,
            nodes: [
              { id: "docs", label: { en: "Documents", zh: "文档" }, icon: "books", tone: "data", col: 1, row: 1 },
              { id: "chunks", label: { en: "Chunks", zh: "文本块" }, icon: "scissors", tone: "data", col: 2, row: 1 },
              { id: "embed", label: { en: "Embed model", zh: "向量模型" }, icon: "ruler", tone: "model", col: 3, row: 1 },
              { id: "index", label: { en: "Index", zh: "索引" }, icon: "database", tone: "data", col: 4, row: 1 },
              { id: "you", label: { en: "Customer", zh: "客户" }, icon: "user", tone: "human", col: 1, row: 2 },
              { id: "harness", label: { en: "Harness", zh: "Harness" }, icon: "harness", tone: "harness", col: 3, row: 2 },
              { id: "model", label: { en: "Model", zh: "模型" }, icon: "brain", tone: "model", col: 5, row: 2 },
            ],
            edges: [["docs", "chunks"], ["chunks", "embed"], ["embed", "index"], ["you", "harness"], ["harness", "embed"], ["harness", "index"], ["harness", "model"]],
            steps: [
              {
                title: { en: "Split", zh: "切分" },
                text: { en: "Long files are cut into passages. Each one keeps a note of where it came from.", zh: "把长文件切分成段落，每段都标明出处。" },
                on: ["docs", "chunks"],
                flow: [{ from: "docs", to: "chunks", label: { en: "passages", zh: "段落" } }],
                card: { title: { en: "One chunk", zh: "一个文本块" }, by: "data", rows: [{ name: { en: "File", zh: "文件" }, value: { en: "returns.md", zh: "returns.md" } }, { name: { en: "Title", zh: "标题" }, value: { en: "Return period", zh: "退货期限" } }, { name: { en: "Text", zh: "正文" }, value: { en: "Shoes and clothing can be returned within 30 days of delivery.", zh: "鞋类和服装可在送达后 30 天内退货。" } }] },
              },
              {
                title: { en: "Embed", zh: "向量化" },
                text: { en: "A special model turns each passage into numbers. It does not write any text.", zh: "一种专门的模型把每段文字变成数字，它不负责写文字。" },
                on: ["chunks", "embed"],
                flow: [{ from: "chunks", to: "embed", label: { en: "text", zh: "文字" } }],
                panel: { title: { en: "The same chunk as numbers (shortened)", zh: "同一段文字变成数字（有省略）" }, code: "returns-2 → [0.12, -0.48, 0.33, 0.07, ...]" },
              },
              { title: { en: "Store", zh: "存储" }, text: { en: "The numbers and the original text go into the index together.", zh: "数字和原文一起存进索引。" }, on: ["embed", "index"], flow: [{ from: "embed", to: "index", label: { en: "numbers", zh: "数字" } }] },
              { title: { en: "Embed the question", zh: "把问题也向量化" }, text: { en: "The question goes through the same embedding model, so it can be compared with the passages.", zh: "问题也要经过同一个向量模型，这样才能和各段文字比较。" }, on: ["you", "harness", "embed"], flow: [{ from: "you", to: "harness", label: { en: "question", zh: "问题" } }, { from: "harness", to: "embed", label: { en: "question", zh: "问题" } }] },
              {
                title: { en: "Search", zh: "搜索" },
                text: { en: "The index returns the passages whose numbers are closest to the question.", zh: "索引返回数字上离问题最近的几段文字。" },
                on: ["harness", "index"],
                flow: [{ from: "index", to: "harness", label: { en: "best passages", zh: "最近的段落" } }],
                card: { title: { en: "Closest passages (example scores)", zh: "最接近的段落（示例分数）" }, by: "data", bars: [{ name: { en: "Return period", zh: "退货期限" }, value: 86, shown: { en: "0.86", zh: "0.86" } }, { name: { en: "How to send it back", zh: "怎样寄回" }, value: 71, shown: { en: "0.71", zh: "0.71" } }, { name: { en: "Delivery times", zh: "配送时间" }, value: 44, shown: { en: "0.44", zh: "0.44" } }] },
              },
              {
                title: { en: "Build the message", zh: "组装消息" },
                text: { en: "The harness puts the passages, their sources and the question into one message.", zh: "harness 把这几段文字、出处和问题放进同一条消息。" },
                on: ["harness", "model"],
                flow: [{ from: "harness", to: "model", label: { en: "text + question", zh: "资料和问题" } }],
                card: { title: { en: "What the model receives", zh: "模型收到的内容" }, by: "harness", rows: [{ name: { en: "Instruction", zh: "说明" }, value: { en: "Answer from these passages and name the source. If the answer is not there, say so.", zh: "依据这些资料回答并注明出处。资料里没有答案，就直接说明。" } }, { name: { en: "[1] returns.md", zh: "[1] returns.md" }, value: { en: "Return within 30 days of delivery.", zh: "送达后 30 天内可退货。" } }, { name: { en: "[2] returns.md", zh: "[2] returns.md" }, value: { en: "Use the label in the box.", zh: "请使用盒内的退货标签。" } }, { name: { en: "Question", zh: "问题" }, value: { en: "Can I send shoes back after 20 days?", zh: "鞋子买了 20 天还能退吗？" } }] },
              },
              { title: { en: "Answer with a source", zh: "带出处回答" }, text: { en: "The reader can open `returns.md` and check the claim.", zh: "读者可以打开 `returns.md`，自己核对。" }, on: ["model", "harness", "you"], flow: [{ from: "model", to: "harness", label: { en: "answer + source", zh: "答案和出处" } }, { from: "harness", to: "you", label: { en: "“Yes” [1]", zh: "“可以”[1]" } }] },
            ],
          },
        },
        { type: "p", text: { en: "Real embeddings have hundreds or thousands of numbers. The space below has only three, with positions chosen by hand. Pick a question and see which passages lie nearest.", zh: "真实的向量有几百到几千个数字。下面这个空间只有三个，位置是手工摆放的。选择一个问题，观察哪些段落离它最近。" } },
        {
          type: "vectors",
          data: {
            docs: [
              { label: { en: "Return period: 30 days", zh: "退货期限：30 天" }, x: 22, y: 26 },
              { label: { en: "How to send an item back", zh: "怎样寄回商品" }, x: 32, y: 36 },
              { label: { en: "When refunds are paid", zh: "退款何时到账" }, x: 16, y: 42 },
              { label: { en: "Delivery times", zh: "配送时间" }, x: 72, y: 24 },
              { label: { en: "Track a parcel", zh: "查询包裹" }, x: 82, y: 36 },
              { label: { en: "Shoe size chart", zh: "鞋码对照表" }, x: 38, y: 78 },
              { label: { en: "Caring for leather", zh: "皮革保养" }, x: 56, y: 84 },
            ],
            queries: [
              { label: { en: "Can I send shoes back after 20 days?", zh: "鞋子买了 20 天还能退吗？" }, x: 26, y: 31 },
              { label: { en: "Where is my package?", zh: "我的快递到哪了？" }, x: 78, y: 31 },
              { label: { en: "Do these run small?", zh: "这款鞋偏小吗？" }, x: 42, y: 73 },
            ],
          },
        },
        { type: "note", tone: "key", title: { en: "Meaning and exact words", zh: "含义与原词" }, text: { en: "Embeddings can match “package” with “parcel”. They can miss an exact code such as `ERR-4031`. Keyword search is good at that. Many systems run both and merge the results.", zh: "向量能把“快递”和“包裹”对应起来，却可能漏掉 `ERR-4031` 这样的精确编号。关键词搜索擅长这类匹配。很多系统同时使用两种搜索，再合并结果。" } },
      ],
    },
    {
      id: "smallest-version",
      kind: "example",
      title: { en: "The smallest version that runs", zh: "能运行的最小版本" },
      blocks: [
        { type: "p", text: { en: "A very small search keeps the same shape: passages, a score, the best matches. This one gives a point for every word that the question and a passage share. A real system might compare embeddings here.", zh: "一个很小的搜索也有同样的结构：文本块、打分、选出最匹配的几段。这里的打分办法是，问题和段落每有一个相同的词，就得一分。真实系统可以在这里换成向量比较。" } },
        {
          type: "chart",
          data: {
            title: { en: "Search by counting shared words", zh: "用相同的词来搜索" },
            rows: [{ label: { en: "Shoes can be returned within 30 days.", zh: "鞋类 30 天内可以退货。" }, sub: { en: "returns.md", zh: "returns.md" }, tone: "data" }, { label: { en: "To send an item back, use the label.", zh: "寄回商品时，请使用随附的标签。" }, sub: { en: "returns.md", zh: "returns.md" }, tone: "data" }, { label: { en: "Delivery takes 2 to 4 working days.", zh: "配送需要 2 到 4 天。" }, sub: { en: "shipping.md", zh: "shipping.md" }, tone: "data" }, { label: { en: "Running shoes are small. Go one size up.", zh: "鞋类普遍偏小，建议选大一码。" }, sub: { en: "sizes.md", zh: "sizes.md" }, tone: "data" }],
            steps: [
              { title: { en: "A question about returns", zh: "一个关于退货的问题" }, text: { en: "“Can shoes be returned within 20 days?” Four words also stand in the first passage: shoes, returned, within and days. It wins.", zh: "“鞋类 20 天内能退货吗？”第一段里也有“鞋类”“天”“内”“退货”四个词，得分最高。" }, axis: { en: "Words shared with the question", zh: "与问题相同的词数" }, max: 4, bars: [{ to: 4, shown: { en: "4", zh: "4" }, mark: "good" }, { to: 0, shown: { en: "0", zh: "0" } }, { to: 1, shown: { en: "1", zh: "1" } }, { to: 1, shown: { en: "1", zh: "1" } }] },
              { title: { en: "The best two go to the model", zh: "得分最高的两段交给模型" }, text: { en: "The program sends the passages with the highest scores, their file names and the question.", zh: "程序把得分最高的段落、文件名和问题一起发给模型。" }, axis: { en: "Words shared with the question", zh: "与问题相同的词数" }, max: 4, bars: [{ to: 4, shown: { en: "sent", zh: "发送" }, mark: "good" }, null, { to: 1, shown: { en: "sent", zh: "发送" } }, null] },
              { title: { en: "A question that finds nothing", zh: "一个搜不到结果的问题" }, text: { en: "“Where is my parcel?” The third passage is about exactly this, but it never says “parcel”. Every score is 0, so the program answers “I could not find this”.", zh: "“我的包裹在哪儿？”第三段讲的正是这件事，却没有出现“包裹”这个词。所有得分都是 0，程序只能回答“没有找到”。" }, axis: { en: "Words shared with the question", zh: "与问题相同的词数" }, max: 4, bars: [{ to: 0, shown: { en: "0", zh: "0" } }, { to: 0, shown: { en: "0", zh: "0" } }, { to: 0, shown: { en: "0", zh: "0" }, mark: "bad" }, { to: 0, shown: { en: "0", zh: "0" } }] },
            ],
          },
        },
        { type: "fold", title: { en: "Run it yourself: mini_rag.py", zh: "自己运行：mini_rag.py" }, blocks: [
          { type: "code", lang: "python", title: { en: "mini_rag.py", zh: "mini_rag.py" }, code: 'import re\n\nCHUNKS = [\n    ("returns.md", "Shoes and clothing can be returned within 30 days of delivery."),\n    ("returns.md", "To send an item back, use the label in the box."),\n    ("shipping.md", "Delivery takes 2 to 4 working days."),\n    ("sizes.md", "Our running shoes are small. Choose one size up."),\n]\n\nSTOP = {"a", "an", "the", "i", "to", "of", "in", "is", "are", "can", "and", "be", "my"}\n\ndef words(text):\n    return set(re.findall(r"[a-z0-9]+", text.lower())) - STOP\n\ndef search(question, k=2):\n    q = words(question)\n    scored = [(len(q & words(text)), source, text) for source, text in CHUNKS]\n    scored.sort(key=lambda row: row[0], reverse=True)\n    return [row for row in scored[:k] if row[0] > 0]\n\ndef build_message(question):\n    found = search(question)\n    if not found:\n        return None  # Say "I could not find this" and skip the guess.\n    passages = "\\n".join(f"[{i}] {s}: {t}" for i, (_, s, t) in enumerate(found, 1))\n    return f"Answer from these passages. Name the source.\\n{passages}\\n\\nQuestion: {question}"\n\nprint(build_message("Can shoes be returned after 20 days?"))\nprint(build_message("Where is my parcel?"))' },
        ] },
        { type: "p", text: { en: "The second question fails only because the words differ. Embeddings help with exactly this gap: they compare meaning.", zh: "第二个问题搜不到，只是因为用词不同。向量比较的是含义，正好可以弥补这个不足。" } },
      ],
    },
    {
      id: "choose-and-repair",
      kind: "practice",
      title: { en: "Start simple, then repair the search", zh: "从简单方案开始，再改进搜索" },
      blocks: [
        {
          type: "table",
          head: [{ en: "Your situation", zh: "你的情况" }, { en: "Start with", zh: "先用" }],
          rows: [
            [{ en: "All documents fit comfortably in the context window", zh: "所有文档都能轻松放进上下文窗口" }, { en: "Put them all in the message, and use prompt caching to lower the cost", zh: "全部放进消息，用提示缓存降低费用" }],
            [{ en: "People search for names, codes or exact terms", zh: "用户搜索的是名称、编号或固定说法" }, { en: "Plain keyword search", zh: "普通的关键词搜索" }],
            [{ en: "Code or a folder of text files that changes often", zh: "代码，或经常变动的文本文件夹" }, { en: "Give the agent file search (`grep`) and let it look, read and look again", zh: "给 agent 文件搜索工具（`grep`），让它查找、阅读，再继续查找" }],
            [{ en: "Many documents, and people use other words than the authors", zh: "文档很多，提问者的用词又和作者不同" }, { en: "Embeddings together with keyword search", zh: "向量搜索加关键词搜索" }],
          ],
        },
        { type: "p", text: { en: "File search has a clear advantage: there is no index that can go out of date. Its price is time, because the agent needs several steps to explore.", zh: "文件搜索有一个明显的好处：没有会过期的索引。代价是时间，因为 agent 需要多个步骤来查找。" } },
        {
          type: "table",
          head: [{ en: "What you see", zh: "你看到的现象" }, { en: "Likely cause", zh: "可能的原因" }, { en: "What to try", zh: "可以怎么做" }],
          rows: [
            [{ en: "The right passage exists but is not found", zh: "有正确的段落，但没有找到" }, { en: "Different words, or an exact code", zh: "用词不同，或者是精确编号" }, { en: "Combine both kinds of search", zh: "两种搜索一起用" }],
            [{ en: "A passage says “this limit” and nobody knows which", zh: "段落里写着“该期限”，却不知道指什么" }, { en: "Splitting removed the surrounding text", zh: "切分时丢掉了前后文" }, { en: "Add the title and a line of context to each chunk", zh: "给每个文本块加上标题和一句背景说明" }],
            [{ en: "The answer uses an old rule", zh: "答案用的是旧规则" }, { en: "The index is out of date", zh: "索引没有更新" }, { en: "Update it when files change, and delete old versions", zh: "文件修改后更新索引，并删除旧版本" }],
            [{ en: "The right passage is found, the answer is still wrong", zh: "段落正确，答案仍然错误" }, { en: "Too many passages, or unclear instructions", zh: "段落太多，或指令不清楚" }, { en: "Send fewer and better passages, sorted by a reranker", zh: "用重排模型（reranker）排序，只保留少量最相关的段落" }],
            [{ en: "A customer sees internal notes", zh: "客户看到了内部资料" }, { en: "Search ignores access rights", zh: "搜索没有考虑访问权限" }, { en: "Filter by the reader's rights before the search returns", zh: "在返回结果之前，按读者的权限过滤" }],
          ],
        },
        { type: "note", tone: "key", title: { en: "Check the search first", zh: "先检查搜索" }, text: { en: "When an answer is wrong, look at the passages that were found. If the right one is missing, a stronger model cannot repair it. Measure the search and the answer separately.", zh: "答案出错时，先检查找到了哪些段落。如果缺少正确的那段，换成更强的模型也无法解决。搜索和回答要分开衡量。" } },
      ],
    },
  ],
  tools: [
    { name: "Search results and citations", brand: "claude", url: "https://platform.claude.com/docs/en/build-with-claude/search-results", text: { en: "Pass your passages to Claude in a set format, and get citations that point back to each source.", zh: "用固定格式把段落交给 Claude，回答会带上指向每个出处的引用。" } },
    { name: "PostgreSQL + pgvector", brand: "postgres", url: "https://github.com/pgvector/pgvector", text: { en: "Keep embeddings beside your normal data. A sensible start if you already use PostgreSQL.", zh: "把向量和普通数据放在一起。如果已经在用 PostgreSQL，从这里开始很合适。" } },
    { name: "Elasticsearch", brand: "elasticsearch", url: "https://www.elastic.co/elasticsearch", text: { en: "Keyword search and vector search in one system.", zh: "一个系统同时支持关键词搜索和向量搜索。" } },
  ],
  quiz: [
    { q: { en: "You have twelve short help pages that fit easily in one message. What is a sensible first version?", zh: "你只有十二篇很短的帮助文档，一条消息就能轻松放下。第一版怎样做比较合理？" }, options: [{ en: "Build a vector database with a reranker", zh: "搭建向量数据库，再加重排模型" }, { en: "Train a model on the twelve pages", zh: "用这十二篇文档训练一个模型" }, { en: "Send all twelve pages with the question", zh: "把十二篇文档和问题一起发送" }], answer: 2, miss: { 0: { en: "It would work, but it adds parts that can fail, for text that already fits.", zh: "这样也能用，但这些内容本来就放得下，多加部件只会增加出错的可能。" }, 1: { en: "Training is slow, does not store facts reliably, and has to be repeated after each change.", zh: "训练耗时，也不能可靠地记住事实，而且文档每次改动都要重做。" } }, why: { en: "With nothing to search, the search cannot fail. Add retrieval when the documents outgrow the message.", zh: "不需要搜索，也就不会搜错。等文档多到放不下，再加入检索。" } },
    { q: { en: "When a document changes, the model must be trained again before RAG can give the new answer.", zh: "文档修改之后，必须重新训练模型，RAG 才能给出新的答案。" }, answer: false, why: { en: "RAG changes only the text the model receives. Updating the search index is enough.", zh: "RAG 改变的只是模型收到的文字，更新搜索索引就够了。" } },
    { q: { en: "The agent quotes last year's return rule. The file was corrected yesterday. Where do you look first?", zh: "Agent 引用了去年的退货规则，而文件昨天已经改过。应该先检查哪里？" }, options: [{ en: "What the model learned in training", zh: "模型在训练中学到的内容" }, { en: "Whether the index was updated", zh: "索引是否已经更新" }, { en: "How the customer worded the question", zh: "客户提问时的措辞" }], answer: 1, miss: { 0: { en: "The agent quoted a document, so the text came from the search.", zh: "agent 引用的是文档，说明这段文字来自搜索。" }, 2: { en: "The right rule was wanted and an old one was found. The wording is not the cause.", zh: "搜索找到了对应的规则，只是版本旧了，所以问题不在措辞。" } }, why: { en: "The search reads the index. If the index still holds the old passage, the model receives the old rule.", zh: "搜索读取的是索引。如果索引里仍是旧段落，模型收到的就是旧规则。" } },
    { q: { en: "Answers are wrong because the right passage exists but is never found. Which changes can help?", zh: "正确的段落明明存在，却总是找不到，因此答案出错。哪些改动可能有帮助？" }, options: [{ en: "Switch to a stronger model for the answer", zh: "换用更强的模型来回答" }, { en: "Use keyword search and embeddings together", zh: "同时使用关键词搜索和向量搜索" }, { en: "Ask the model to name its sources", zh: "要求模型注明出处" }, { en: "Add a title and a line of context to each chunk", zh: "给每个文本块加上标题和一句背景说明" }], answer: [1, 3], miss: { 0: { en: "The model never receives the right passage, so it cannot use it.", zh: "正确的段落没有送到模型那里，再强的模型也用不上。" }, 2: { en: "It will name the wrong passages it was given. The search stays the same.", zh: "它只会注明那些错误段落的出处，搜索结果并没有改变。" } }, why: { en: "Both make the passage easier to find. A stronger model cannot repair the answer when the passage never reaches it.", zh: "这两种做法都能让段落更容易被找到。如果段落没有送到模型那里，再强的模型也无法弥补。" } },
    { q: { en: "Users type part numbers such as `KX-2207`, and embedding search often returns the wrong part. What helps most?", zh: "用户输入 `KX-2207` 这样的零件号，向量搜索经常返回错误的零件。哪种做法最有效？" }, options: [{ en: "Add keyword search for exact matches", zh: "加入关键词搜索，做精确匹配" }, { en: "Cut the documents into larger chunks", zh: "把文档切成更大的文本块" }, { en: "Ask the model to be more careful", zh: "提醒模型回答时更加仔细" }], answer: 0, miss: { 1: { en: "A larger chunk makes one part number even harder to pick out.", zh: "文本块越大，其中的一个零件号就越难被找出来。" }, 2: { en: "The error happens in the search, before the model reads anything.", zh: "错误发生在搜索这一步，模型还没有读到任何内容。" } }, why: { en: "A part number has almost no meaning to compare. It has to match letter by letter.", zh: "零件号几乎没有可供比较的含义，需要逐字匹配。" } },
  ],
  sources: [
    { label: "Anthropic: Introducing Contextual Retrieval", url: "https://www.anthropic.com/engineering/contextual-retrieval" },
    { label: "Anthropic: Effective context engineering for AI agents", url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents" },
    { label: "Claude Docs: Search results", url: "https://platform.claude.com/docs/en/build-with-claude/search-results" },
    { label: "Claude Docs: Embeddings", url: "https://platform.claude.com/docs/en/build-with-claude/embeddings" },
  ],
};
