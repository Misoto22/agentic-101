import type { LessonBody } from "../types";

export const fineTuning: LessonBody | null = {
  essence: {
    en: "Try better instructions, then better information, then tools. Train the model only when a repeated habit is still wrong.",
    zh: "先改进指令，再补充资料，再添加工具。如果某个反复出现的习惯仍然不对，才考虑训练模型。",
  },
  sections: [
    {
      id: "a-new-colleague",
      kind: "idea",
      title: { en: "A new colleague keeps getting it wrong", zh: "新同事总是出错" },
      blocks: [
        { type: "p", text: { en: "A new colleague joins your shoe shop and writes poor support tickets. You would not send them back to school on day one. You would explain the task, show the return rules, and give them access to the order system. If the habit stays wrong, you would practise with many examples.", zh: "鞋店来了一位新同事，工单总是写不好。你不会第一天就送他回学校。你会先把要求讲清楚，给他看退货规则，再为他开通订单系统。如果习惯仍然没有改正，才会用很多例子让他反复练习。" } },
        { type: "p", text: { en: "Work with a model in the same order. Each step costs more effort than the one before, and it is harder to undo.", zh: "对待模型也按这个顺序来。步骤越靠后，投入越大，也越难撤回。" } },
        {
          type: "list",
          ordered: true,
          items: [
            { en: "**Instructions.** Say exactly what you want and show two or three good examples.", zh: "**指令。** 把要求说清楚，再给两三个好例子。" },
            { en: "**Context.** Give the model the facts it lacks. Finding them automatically in your documents is called retrieval.", zh: "**上下文。** 把模型不知道的事实告诉它。自动从你的文档里找出这些内容，叫作检索。" },
            { en: "**Tools.** Let it look up live data or do exact work, such as adding numbers.", zh: "**工具。** 让它能查实时数据，或完成金额计算这类要求精确的工作。" },
            { en: "**Fine-tuning.** Change the model itself.", zh: "**微调。** 改变模型本身。" },
          ],
        },
        { type: "p", text: { en: "**Fine-tuning** means training an existing model a bit further on your own examples. The model's weights, the numbers it learned earlier, are adjusted so that it answers more like your examples. In the first three steps, those numbers stay the same.", zh: "**微调（fine-tuning）**就是用你自己的例子，对一个现成的模型再做少量训练。它会调整模型的权重，也就是模型以前学到的那些数字，让回答更接近你的例子。前面三步都不会动这些数字。" } },
      ],
    },
    {
      id: "good-and-bad",
      kind: "mechanism",
      title: { en: "It teaches habits better than facts", zh: "它擅长教习惯，不擅长教事实" },
      blocks: [
        {
          type: "table",
          head: [{ en: "You want", zh: "你想要" }, { en: "Does fine-tuning fit?", zh: "适合微调吗？" }, { en: "Why", zh: "原因" }],
          rows: [
            [{ en: "The same style every time", zh: "每次都是同样的文风" }, { en: "Yes", zh: "适合" }, { en: "Style is hard to describe and easy to show", zh: "文风很难描述，却很容易示范" }],
            [{ en: "A fixed output format", zh: "固定的输出格式" }, { en: "Yes, if instructions are not enough", zh: "指令不够用时适合" }, { en: "Every example repeats the same shape", zh: "每个例子都在重复同一种结构" }],
            [{ en: "One narrow choice, such as ten tags", zh: "一个很窄的选择，比如十种标签" }, { en: "Yes", zh: "适合" }, { en: "Examples show where the borders between tags are", zh: "例子能说明标签之间的界线" }],
            [{ en: "A small cheap model that does one job like a big one", zh: "让便宜的小模型在某件事上接近大模型" }, { en: "Yes", zh: "适合" }, { en: "This is distillation, explained below", zh: "这叫蒸馏，下面会讲" }],
            [{ en: "Today's prices or a new policy", zh: "今天的价格，或新的规定" }, { en: "No", zh: "不适合" }, { en: "Facts change, and training is slow to correct", zh: "事实会变，重新训练太慢" }],
          ],
        },
        { type: "p", text: { en: "Research supports the last row. One study found that looking facts up beat training them in, for both known and new facts. Another found that a model learns new facts slowly this way. Once it has learned them, it also makes things up more often.", zh: "最后一行有研究支持。一项研究发现，无论是已有的还是全新的知识，检索的效果都好于把它训练进去。另一项发现，模型用这种方式学新事实很慢，学会之后还更容易编造内容。" } },
        {
          type: "terms",
          items: [
            { term: { en: "Distillation", zh: "蒸馏（distillation）" }, icon: "flask", text: { en: "A big model, the teacher, answers many questions. A small model, the student, trains on those answers. The student can become good at that one job, not at everything.", zh: "让大模型当老师，回答大量问题，再用这些答案训练小模型。小模型能学会这一件事，其他方面不会因此变得全能。" } },
            { term: { en: "LoRA", zh: "LoRA" }, icon: "puzzle", text: { en: "A cheaper way to fine-tune. The original weights stay frozen. You train a small set of extra numbers, called an adapter, that corrects the model's behaviour.", zh: "一种成本更低的微调方法。原来的权重全部冻结，只训练一小组额外的数字，叫作适配器（adapter），由它来修正模型的表现。" } },
            { term: { en: "QLoRA", zh: "QLoRA" }, icon: "package", text: { en: "LoRA with the frozen part stored in fewer bits, so it needs less memory.", zh: "在 LoRA 的基础上，把冻结的部分用更少的位数存放，更省内存。" } },
          ],
        },
        { type: "note", tone: "example", title: { en: "How small is an adapter?", zh: "适配器有多小？" }, text: { en: "Take one table of weights with 4,096 rows and 4,096 columns. That is about 16.8 million numbers. LoRA replaces the change to it with two thin tables: 4,096 x 8 and 8 x 4,096. Together they hold 65,536 numbers, about 0.4%. The width of 8 is a setting you choose.", zh: "以一张 4096 行、4096 列的权重表为例，里面约有 1680 万个数字。LoRA 用两张很窄的表来表示要做的改动：4096 × 8 和 8 × 4096，加起来 65,536 个数字，约为原来的 0.4%。其中的 8 是可以自己设定的。" } },
      ],
    },
    {
      id: "one-training-run",
      kind: "mechanism",
      title: { en: "Follow one training run", zh: "一次训练的完整过程" },
      blocks: [
        { type: "p", text: { en: "The shop wants every message turned into the same short ticket. A small model knows the topic but keeps changing the format. Notice that some examples are put aside before training starts.", zh: "鞋店想把每条留言都变成同一种简短工单。小模型看得懂留言，但格式总是不一致。请留意，训练开始之前，有一部分例子被单独留出。" } },
        {
          type: "scene",
          scene: {
            title: { en: "From old messages to a tested model", zh: "从旧留言到一个测试过的模型" },
            cols: 5,
            rows: 2,
            nodes: [
              { id: "logs", label: { en: "Old messages", zh: "旧留言" }, icon: "message", tone: "data", col: 1, row: 1 },
              { id: "person", label: { en: "Reviewer", zh: "审核人" }, icon: "user", tone: "human", col: 2, row: 1 },
              { id: "train", label: { en: "Training set", zh: "训练集" }, icon: "books", tone: "data", col: 3, row: 1 },
              { id: "trainer", label: { en: "Trainer", zh: "训练程序" }, icon: "sliders", tone: "harness", col: 4, row: 1 },
              { id: "tuned", label: { en: "Tuned model", zh: "微调模型" }, icon: "brain", tone: "model", col: 5, row: 1 },
              { id: "test", label: { en: "Test set", zh: "测试集" }, icon: "lock", tone: "data", col: 3, row: 2 },
              { id: "score", label: { en: "Scorer", zh: "评分程序" }, icon: "checklist", tone: "harness", col: 5, row: 2 },
            ],
            edges: [["logs", "person"], ["person", "train"], ["person", "test"], ["train", "trainer"], ["trainer", "tuned"], ["test", "score"], ["tuned", "score"]],
            steps: [
              { title: { en: "Collect real messages", zh: "收集真实留言" }, text: { en: "Use messages like the ones the model will see later. Remove names, numbers and addresses first.", zh: "选择与将来实际遇到的情况相近的留言，并先删除姓名、电话和地址。" }, on: ["logs", "person"], flow: [{ from: "logs", to: "person", label: { en: "messages", zh: "留言" } }] },
              {
                title: { en: "Write the ideal answers", zh: "写好标准答案" },
                text: { en: "A person writes or corrects each answer. The model will copy mistakes as faithfully as good work.", zh: "每个答案都由人撰写或修改。答案里如果有错，模型也会同样学会。" },
                on: ["person", "train"],
                flow: [{ from: "person", to: "train", label: { en: "most examples", zh: "大部分例子" } }],
                card: { title: { en: "One example", zh: "一个例子" }, by: "human", chat: [{ by: "human", text: { en: "The box came but one shoe is missing.", zh: "盒子到了，可是少了一只鞋。" } }], rows: [{ name: { en: "Topic", zh: "主题" }, value: { en: "delivery", zh: "delivery" } }, { name: { en: "Urgent", zh: "紧急" }, value: { en: "yes", zh: "yes" } }, { name: { en: "Need", zh: "需要" }, value: { en: "send missing shoe", zh: "补寄缺少的鞋" } }] },
              },
              { title: { en: "Lock some away", zh: "留出一部分" }, text: { en: "These examples never enter training. They are the exam, so the model must not see them early.", zh: "这些例子绝不参与训练。它们是考题，不能让模型提前看到。" }, on: ["person", "test"], flow: [{ from: "person", to: "test", label: { en: "the rest", zh: "剩下的" } }] },
              { title: { en: "Train", zh: "训练" }, text: { en: "The program shows an example, measures how far the model's answer is from yours, and adjusts the adapter a little. It repeats this many times.", zh: "程序给出一个例子，计算模型的回答和标准答案相差多少，再对适配器稍作调整，如此反复很多次。" }, on: ["train", "trainer", "tuned"], flow: [{ from: "train", to: "trainer", label: { en: "examples", zh: "例子" } }, { from: "trainer", to: "tuned", label: { en: "new adapter", zh: "新适配器" } }] },
              {
                title: { en: "Compare on the test set", zh: "用测试集比较" },
                text: { en: "Run the old and the new model on the same locked messages.", zh: "让新旧两个模型处理同一批留出来的留言。" },
                on: ["test", "tuned", "score"],
                flow: [{ from: "test", to: "score", label: { en: "right answers", zh: "标准答案" } }, { from: "tuned", to: "score", label: { en: "its answers", zh: "模型的回答" }, together: true }],
                card: { title: { en: "Out of 100 test messages (invented numbers)", zh: "100 条测试留言中的成绩（虚构示例）" }, by: "data", table: { head: [{ en: "Model", zh: "模型" }, { en: "Right format", zh: "格式正确" }, { en: "Right topic", zh: "主题正确" }], rows: [{ cells: [{ en: "Small, prompt only", zh: "小模型，只写指令" }, { en: "71", zh: "71" }, { en: "88", zh: "88" }] }, { cells: [{ en: "Small, tuned", zh: "小模型，微调后" }, { en: "98", zh: "98" }, { en: "90", zh: "90" }], mark: "good" }, { cells: [{ en: "Big, prompt only", zh: "大模型，只写指令" }, { en: "99", zh: "99" }, { en: "96", zh: "96" }] }] } },
              },
            ],
          },
        },
        { type: "p", text: { en: "In this example, training fixed the format and barely changed the topic score. That is a useful result: you know which problem is solved and which one remains.", zh: "在这个例子里，训练解决了格式问题，主题判断却几乎没有提高。这样的结果很有用：你能知道哪个问题已经解决，哪个仍然存在。" } },
      ],
    },
    {
      id: "data-and-result",
      kind: "example",
      title: { en: "The data, and what changes", zh: "训练数据和微调前后的变化" },
      blocks: [
        { type: "p", text: { en: "Training data is often a **JSONL** file: one complete JSON object on each line. Each line here is a short conversation that ends with the answer you want. All messages are invented.", zh: "训练数据常用 **JSONL** 文件，每一行都是一个完整的 JSON 对象。下面每行是一段简短对话，最后是你想要的回答。留言均为虚构。" } },
        { type: "code", lang: "json", title: { en: "train.jsonl", zh: "train.jsonl" }, code: '{"messages": [{"role": "system", "content": "Write a ticket."}, {"role": "user", "content": "The box came but one shoe is missing."}, {"role": "assistant", "content": "topic=delivery | urgent=yes | need=send missing shoe"}]}\n{"messages": [{"role": "system", "content": "Write a ticket."}, {"role": "user", "content": "Do the blue ones run small?"}, {"role": "assistant", "content": "topic=size | urgent=no | need=sizing advice"}]}\n{"messages": [{"role": "system", "content": "Write a ticket."}, {"role": "user", "content": "hi"}, {"role": "assistant", "content": "topic=other | urgent=no | need=ask what they need"}]}' },
        { type: "p", text: { en: "The third line matters. Include odd and empty messages, or the model will not know what to do with them.", zh: "第三行很重要。不寻常的、没有内容的留言也要包含在内，否则模型遇到时不知道如何处理。" } },
        {
          type: "table",
          head: [{ en: "New message: “Ordered a week ago, still nothing!”", zh: "新留言：“一周前下的单，还没收到！”" }, { en: "Answer (illustration)", zh: "回答（示意）" }],
          rows: [
            [{ en: "Before", zh: "微调前" }, { en: "Sure! Here is the ticket. **Topic:** Late order. The customer seems upset...", zh: "好的！工单如下。**主题：**订单延迟。客户似乎很不满……" }],
            [{ en: "After", zh: "微调后" }, { en: "`topic=delivery | urgent=yes | need=find parcel`", zh: "`topic=delivery | urgent=yes | need=查找包裹`" }],
          ],
        },
        { type: "p", text: { en: "The training code can be short. This version uses two Hugging Face libraries, TRL and PEFT, with a very small Qwen model.", zh: "训练代码可以很短。这里用了 Hugging Face 的两个库 TRL 和 PEFT，以及一个很小的 Qwen 模型。" } },
        { type: "code", lang: "python", title: { en: "train.py", zh: "train.py" }, code: 'from datasets import load_dataset\nfrom peft import LoraConfig\nfrom trl import SFTConfig, SFTTrainer\n\ndata = load_dataset("json", data_files="train.jsonl", split="train")\n\ntrainer = SFTTrainer(\n    model="Qwen/Qwen3-0.6B",\n    args=SFTConfig(output_dir="ticket-adapter"),\n    train_dataset=data,\n    peft_config=LoraConfig(r=8),  # Train a small adapter only.\n)\ntrainer.train()\ntrainer.save_model()' },
        { type: "note", tone: "key", title: { en: "Before you train, try the plain fix", zh: "训练之前，先试简单的办法" }, text: { en: "Put those three lines into the instructions as examples. Or use structured output, a setting that forces the reply to follow a given format. If that solves it, you are done in ten minutes.", zh: "先把这三行当作例子写进指令，或者使用结构化输出，这是一种强制回答符合指定格式的设置。如果这样就能解决，十分钟即可完成。" } },
      ],
    },
    {
      id: "which-fix",
      kind: "practice",
      title: { en: "Match the symptom to the fix", zh: "根据问题选择办法" },
      blocks: [
        {
          type: "sorter",
          data: {
            prompt: { en: "What would you try first for each problem? The reason appears after you choose.", zh: "遇到这些问题，你会先尝试哪种办法？选择后会显示原因。" },
            bins: [
              { id: "instructions", label: { en: "Instructions", zh: "改指令" }, tone: "human" },
              { id: "context", label: { en: "Context", zh: "补资料" }, tone: "data" },
              { id: "tools", label: { en: "Tools", zh: "加工具" }, tone: "tool" },
              { id: "tune", label: { en: "Fine-tuning", zh: "微调" }, tone: "model" },
            ],
            items: [
              { label: { en: "Replies are too long, and you never asked for short ones", zh: "回答太长，而你从没说过要简短" }, bin: "instructions", icon: "message", why: { en: "The model cannot follow a wish you did not write down.", zh: "模型无法遵守你没有写出来的要求。" } },
              { label: { en: "It does not know the return rule you changed yesterday", zh: "它不知道你昨天刚改的退货规则" }, bin: "context", icon: "books", why: { en: "This is a fresh fact. Put the current rule in front of the model.", zh: "这是新事实，把当前的规则提供给模型即可。" } },
              { label: { en: "It guesses where a parcel is", zh: "它凭猜测回答包裹的位置" }, bin: "tools", icon: "tool", why: { en: "The answer changes every hour. Let it call the delivery system.", zh: "答案每小时都在变，应该让它查询物流系统。" } },
              { label: { en: "With clear rules and examples, a small model still breaks your house style in one reply out of five", zh: "规则和例子都很清楚，小模型仍有五分之一的回答不合你的文风" }, bin: "tune", icon: "sliders", why: { en: "The simpler fixes were tried, and the problem is a repeated habit.", zh: "简单的办法都试过了，剩下的是反复出现的习惯问题。" } },
              { label: { en: "It adds up long invoices wrongly", zh: "长账单的总额总是算错" }, bin: "tools", icon: "ruler", why: { en: "Let ordinary code do the sum. It gives the same correct result every time.", zh: "交给普通代码计算，每次都能得到同样正确的结果。" } },
              { label: { en: "A big model does one narrow job well, but a million calls a day cost too much", zh: "大模型能做好一项范围很窄的任务，但每天一百万次调用费用太高" }, bin: "tune", icon: "money", why: { en: "First test a smaller model as it is. If it falls short, distil the job into it.", zh: "先直接测试更小的模型，如果效果不够好，再用蒸馏把这项任务教给它。" } },
              { label: { en: "It cannot say which document an answer came from", zh: "它说不出答案出自哪份文档" }, bin: "context", icon: "file", why: { en: "Retrieval keeps the source beside the text. Trained-in knowledge has no page to point to.", zh: "检索会把出处和文字一起保留。训练进模型的知识没有出处可查。" } },
            ],
          },
        },
      ],
    },
    {
      id: "before-you-train",
      kind: "practice",
      title: { en: "What you need before you start", zh: "训练之前需要准备什么" },
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            { en: "**An eval.** This is a repeatable test with a clear pass mark. Without it, you cannot tell if training helped. See [Evals](/learn/evals).", zh: "**一套评测。** 也就是可以重复运行、有明确及格线的测试。没有它，就无法判断训练是否有效。参见[评测](/learn/evals)。" },
            { en: "**A baseline.** Write down the score of your best instructions with the untrained model.", zh: "**一个基准分。** 先记下未训练的模型配上最好的指令能得多少分。" },
            { en: "**Good examples.** OpenAI's guide suggested starting with about 50 careful ones. If they change nothing, look at the task again before you collect more.", zh: "**好的例子。** OpenAI 的指南建议从大约 50 个精心写好的例子开始。如果毫无变化，先回头检查任务本身，再考虑加数据。" },
            { en: "**A separate test set.** Keep it out of training, or the score will look better than it is.", zh: "**单独的测试集。** 不能混进训练数据，否则分数会虚高。" },
            { en: "**The right to use the data.** Check customer consent. If you train on another model's answers, read that provider's terms, because some uses are forbidden.", zh: "**使用数据的权利。** 确认客户是否同意。如果要拿别的模型的回答来训练，先查看服务商的条款，有些用途是禁止的。" },
          ],
        },
        { type: "p", text: { en: "Check that you can train the model at all. The choice of hosted services changes. OpenAI closed its self-serve fine-tuning on 15 December 2026. Amazon Bedrock still offers it for a fixed list of models. With open-weight models, whose files you can download, you can train on your own hardware or rent it.", zh: "还要确认这个模型能否微调。托管服务一直在变：OpenAI 已在 2026 年 12 月 15 日关闭自助微调，Amazon Bedrock 仍支持清单上的一些模型。开放权重模型的文件可以下载，所以能用自己的机器训练，也可以租机器。" } },
        { type: "note", tone: "warn", title: { en: "The work continues after training", zh: "训练之后仍需维护" }, text: { en: "You now own a model version. When the task changes, you need new examples. When a better base model appears, you must train and test again. Improved instructions often move to a new model with small edits.", zh: "从此你要自己维护一个模型版本。任务变了，要补新例子；有了更好的基础模型，要重新训练和测试。相比之下，写好的指令换到新模型上，往往稍作修改就能用。" } },
        { type: "note", tone: "key", title: { en: "Remember", zh: "记住" }, text: { en: "Facts belong in the context. Live data and exact work belong in tools. Fine-tuning is for a stable habit that you can show in examples and measure in a test.", zh: "事实放进上下文，实时数据和精确计算交给工具。微调适合那些稳定不变、能用例子示范、也能用测试衡量的习惯。" } },
      ],
    },
  ],
  tools: [
    { name: "TRL", brand: "huggingface", url: "https://huggingface.co/docs/trl/main/en/sft_trainer", text: { en: "A Python library for training language models on your examples.", zh: "用自己的例子训练语言模型的 Python 库。" } },
    { name: "PEFT", brand: "huggingface", url: "https://huggingface.co/docs/peft/main/en/conceptual_guides/lora", text: { en: "Adds LoRA and similar low-cost methods. It works together with TRL.", zh: "提供 LoRA 等省资源的方法，可以和 TRL 一起用。" } },
    { name: "Unsloth", brand: "unsloth", url: "https://unsloth.ai/docs/get-started/fine-tuning-llms-guide", text: { en: "A beginner guide and tools for LoRA training with less memory. It can export a model for Ollama.", zh: "有适合新手的教程，也有省内存的 LoRA 训练工具，结果可以导出给 Ollama 使用。" } },
    { name: "Tinker", brand: "thinking-machines", url: "https://thinkingmachines.ai/tinker/", text: { en: "Trains open-weight models with LoRA through an API, so you do not manage the machines.", zh: "通过 API 用 LoRA 训练开放权重模型，不用自己管理机器。" } },
    { name: "Amazon Bedrock", brand: "bedrock", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html", text: { en: "Hosted fine-tuning and distillation for a fixed list of models.", zh: "对清单内的模型提供托管的微调和蒸馏。" } },
  ],
  quiz: [
    { q: { en: "Your prices change every Monday, and the assistant quotes old ones. What should you do?", zh: "你的价格每周一更新，助手却总是报出旧价格。应该怎么办？" }, options: [{ en: "Fine-tune the model every Monday", zh: "每周一微调一次模型" }, { en: "Switch to LoRA, because it is cheaper", zh: "改用成本更低的 LoRA" }, { en: "Let it look up the current price list", zh: "让它查询最新的价目表" }], answer: 2, miss: { 0: { en: "Training teaches habits well and facts poorly. It would also be out of date by the next change.", zh: "训练适合教习惯，不适合记事实。价格下次一变，又会过时。" }, 1: { en: "LoRA makes training cheaper, but this is a problem that training does not solve.", zh: "LoRA 能降低训练成本，但这个问题本来就不该靠训练解决。" } }, why: { en: "A price is a fact that changes. Looking it up is correct at once, and you can check the source.", zh: "价格是会变的事实。直接查询能立即得到正确的结果，还能核对出处。" } },
    { q: { en: "After distillation, the small model is as good as its teacher at every task.", zh: "经过蒸馏，小模型在所有任务上都能达到老师模型的水平。" }, answer: false, why: { en: "The student trains on answers for one job and can become good at that job. Its other abilities do not grow to match.", zh: "小模型用某一项任务的答案训练，能学会的也是这一项，其他方面不会因此变得全能。" } },
    { q: { en: "What does LoRA train?", zh: "LoRA 训练的是什么？" }, options: [{ en: "A small set of extra numbers beside the frozen weights", zh: "冻结的权重之外，一小组额外的数字" }, { en: "Every weight in the model, but only once", zh: "模型的全部权重，但只训练一遍" }, { en: "A database of documents that the model can search", zh: "一个可供模型搜索的文档数据库" }], answer: 0, miss: { 1: { en: "That describes full fine-tuning, which needs far more memory.", zh: "改动全部权重的是全量微调，需要的内存多得多。" }, 2: { en: "A searchable store belongs to retrieval. LoRA changes how the model behaves.", zh: "可搜索的文档库属于检索，LoRA 改变的是模型的行为。" } }, why: { en: "The small adapter corrects the frozen model. That is why it needs far less memory to train.", zh: "小小的适配器负责修正冻结的模型，所以训练时需要的内存少得多。" } },
    { q: { en: "Clear instructions and good examples have already been tried. Which remaining problems suit fine-tuning?", zh: "清楚的指令和好的例子都已经试过。剩下的问题中，哪些适合微调？" }, options: [{ en: "It does not know this week's opening hours", zh: "它不知道本周的营业时间" }, { en: "It guesses how many shoes are in stock", zh: "它凭猜测回答鞋子的库存" }, { en: "It still changes the ticket format now and then", zh: "它仍会不时改变工单的格式" }, { en: "It still mixes up two of your ten message tags", zh: "它仍会混淆十种留言标签中的两种" }], answer: [2, 3], miss: { 0: { en: "Opening hours change. Put them into the request instead.", zh: "营业时间会变，应该直接放进请求里。" }, 1: { en: "Stock changes by the minute, so the model needs a tool to look it up.", zh: "库存随时在变，模型需要用工具去查询。" } }, why: { en: "Format and narrow choices are stable habits that examples can show. Opening hours are facts that change, so they belong in the context.", zh: "格式和范围很窄的选择都是稳定的习惯，可以用例子示范。营业时间是会变的事实，应该放进上下文。" } },
    { q: { en: "After training, the model scores 99% on the examples it was trained on. What do you know?", zh: "训练后，模型在训练用过的例子上得了 99 分（满分 100）。这说明什么？" }, options: [{ en: "It is ready to answer real customers", zh: "它可以开始回答真实的客户了" }, { en: "Little, until you test it on examples it has not seen", zh: "说明不了多少，还要用它没见过的例子测试" }, { en: "It needs more training to reach a full score", zh: "它还需要继续训练，直到满分" }], answer: 1, miss: { 0: { en: "It has only been tested on questions whose answers it has already seen.", zh: "目前只用它见过答案的题目测试过。" }, 2: { en: "One more point on the same examples would say nothing about new messages.", zh: "在同样的例子上再多得一分，也不能说明它能处理新留言。" } }, why: { en: "It may have memorised the answers. Only new messages show whether it learned the job.", zh: "它可能只是记住了答案。只有换成没见过的留言，才能判断它是否学会了这项任务。" } },
  ],
  sources: [
    { label: "OpenAI: Supervised fine-tuning (data and test advice)", url: "https://developers.openai.com/api/docs/guides/supervised-fine-tuning" },
    { label: "OpenAI: Deprecations (fine-tuning shutdown)", url: "https://developers.openai.com/api/docs/deprecations" },
    { label: "Claude Docs: Prompt engineering overview", url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview" },
    { label: "Hugging Face PEFT: LoRA", url: "https://huggingface.co/docs/peft/main/en/conceptual_guides/lora" },
    { label: "Hugging Face TRL: SFT Trainer", url: "https://huggingface.co/docs/trl/main/en/sft_trainer" },
    { label: "Unsloth: Fine-tuning guide", url: "https://unsloth.ai/docs/get-started/fine-tuning-llms-guide" },
    { label: "Ovadia et al.: Fine-tuning or retrieval?", url: "https://arxiv.org/abs/2312.05934" },
    { label: "Gekhman et al.: Fine-tuning on new knowledge and hallucination", url: "https://arxiv.org/abs/2405.05904" },
    { label: "Amazon Bedrock: Fine-tuning (supported models)", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/custom-model-fine-tuning.html" },
    { label: "Amazon Bedrock: Model distillation", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/model-distillation.html" },
    { label: "Anthropic: Commercial Terms of Service", url: "https://www.anthropic.com/legal/commercial-terms" },
  ],
};
