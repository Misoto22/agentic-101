import type { Text } from "./types";

/** What a skill made, cut to its main sections: the same data that the page template of the plugin reads. */
type Mark = "good" | "bad" | "gone";
type By = "person" | "model" | "code" | "tool" | "data";
export type DemoShow = { chat?: { by: By; who?: Text; text: Text }[]; form?: { name: Text; value: Text; mark?: Mark }[]; list?: { text: Text; note?: Text; mark?: Mark }[]; table?: { head?: Text[]; rows: (Text | { text: Text; mark: Mark } | null)[][] }; bars?: { name: Text; value: number; shown: Text; mark?: Mark }[]; max?: number };
type Head = { title: Text; text?: Text };
export type DemoSection = Head & (
  | { type: "walk"; stops: { id: string; name: Text; by: By }[]; steps: { at: string; title: Text; text: Text; show: DemoShow }[] }
  | { type: "whatif"; normalName: Text; normal: DemoShow; normalText: Text; items: { name: Text; show: DemoShow; text: Text }[] }
  | { type: "quiz"; question: Text; options: { text: Text; why: Text }[]; answer: number });
export type Demo = { title: Text; lead: Text; sections: DemoSection[]; note: Text };

const w = (en: string, zh: string): Text => ({ en, zh });
const lin = w("Lin", "小林"), contract = w("Supplier contract.docx", "供应商合同.docx"), cloudGets = w("The cloud model receives", "云端模型收到");
/** From the scored test: the first of three answers about AnythingLLM, and the only one of them that came with a page. */
export const sentOut: Demo = {
  title: w("Your files stay on your own machine, but asking a question sends the text to the model’s company", "文件存在自己的机器上，提问时文字却会发给模型公司"),
  lead: w("Uploading gives the file to nobody. The text leaves when you press send while using a cloud model.", "上传这一步不会把文件交给别人。真正送出去的时刻，是你按下发送、而且用的是云端模型的时候。"),
  sections: [
    {
      type: "walk", title: w("Lin drops a supplier contract into the chat", "小林把一份供应商合同拖进聊天框"), text: w("Lin’s company installed this software itself and uses a cloud model from OpenAI.", "小林的公司自己装了这个软件，选的模型是云端的 OpenAI。"),
      stops: [{ id: "me", name: lin, by: "person" }, { id: "srv", name: w("Company machine", "公司的机器"), by: "code" }, { id: "disk", name: w("Local storage", "本机存储"), by: "data" }, { id: "ai", name: w("Cloud model", "云端模型"), by: "model" }],
      steps: [
        { at: "me", title: w("Lin drops the contract into the chat", "小林把合同拖进聊天框"), text: w("There is no question yet, and no AI is called.", "这时还没有提问，也没有调用 AI。"), show: { list: [{ text: contract }] } },
        { at: "srv", title: w("The machine takes out the text and deletes the copy it received", "机器抽出文字，删掉收到的原文件"), text: w("Fixed code does this. It deletes only its own copy. The contract on Lin’s computer is still there.", "这是固定程序做的。软件只删自己收到的那一份，小林电脑里的合同还在。"), show: { list: [{ text: w("The uploaded contract", "上传来的供应商合同"), note: w("deleted", "已删除"), mark: "gone" }, { text: w("All the text of the contract", "合同里的全部文字"), note: w("kept", "留下"), mark: "good" }] } },
        { at: "disk", title: w("The text is stored on the company’s machine", "文字存在公司的机器上"), text: w("Up to here, nothing has left the company.", "到这一步，合同内容没有离开公司。"), show: { form: [{ name: w("Stored on", "存放位置"), value: w("The machine that runs the software", "装软件的那台机器"), mark: "good" }, { name: w("Other companies that have it", "收到内容的外部公司"), value: w("None", "没有"), mark: "good" }] } },
        { at: "ai", title: w("Lin asks a question, and the whole contract is sent out", "小林一提问，整份合同发了出去"), text: w("Fixed code puts the full text next to the question and hands both to the cloud model. Nothing asks for confirmation.", "固定规则把合同全文和问题放在一起，交给云端模型。发送前不会弹窗确认。"), show: { chat: [{ by: "person", who: lin, text: w("How many days do we have to pay?", "付款期限是几天？") }, { by: "code", who: w("Added by the program", "程序自动附上"), text: w("[Full contract: prices, bank account, penalties …]", "【供应商合同全文：价格、账号、违约条款……】") }] } },
        { at: "me", title: w("The answer arrives, and the file label is gone", "答案回来，文件标签也不见了"), text: w("It looks as if the contract is done with. It is still attached to this conversation.", "看上去这份合同已经用完了，其实它还挂在这个对话里。"), show: { chat: [{ by: "model", who: w("AI", "AI"), text: w("The contract says 30 days after the invoice.", "合同约定收到发票后 30 天内付款。") }] } },
        { at: "ai", title: w("Lin asks about something else, and the contract is sent again", "问一件无关的事，合同又被发了一次"), text: w("Every question in the same conversation attaches it again.", "只要还在同一个对话里，每次提问都会重新附上它。"), show: { chat: [{ by: "person", who: lin, text: w("Write me a birthday wish.", "帮我写一句生日祝福") }], list: [{ text: w("The full contract", "供应商合同全文"), note: w("sent for the 2nd time", "第 2 次发出"), mark: "bad" }] } },
        { at: "me", title: w("After Lin clicks ×, later questions leave it out", "点 × 之后，后面的提问不再附上合同"), text: w("Point at the + next to the input box and click × in the list of attached files. What was sent already cannot be taken back.", "鼠标停在输入框旁的 + 上，在“附加文件”里点 ×。已经发出去的内容收不回来。"), show: { list: [{ text: contract, note: w("removed from the conversation", "已从对话移除"), mark: "gone" }] } },
      ],
    },
    {
      type: "whatif", title: w("Use it differently, and something else is sent", "换一种做法，发出去的东西就不同"), text: w("The same contract and the same question.", "还是同一份合同，同一个问题。"),
      normalName: w("In the chat, cloud model", "拖进聊天框 + 云端模型"), normal: { form: [{ name: cloudGets, value: w("The full contract, with every question", "合同全文，每次提问都发"), mark: "bad" }] }, normalText: w("What Lin did.", "小林原来的做法。"),
      items: [
        { name: w("A model on your own machine", "换成本机模型"), show: { form: [{ name: cloudGets, value: w("Nothing", "什么都没有"), mark: "good" }, { name: w("If the AI searches the web", "AI 若上网搜索"), value: w("The search words still go out", "搜索词仍会发出去"), mark: "bad" }] }, text: w("Questions and answers stay on your machine. Web search is on in a new installation and has to be switched off separately.", "问答留在自己的机器上。新装时联网搜索默认是开的，要另外关掉。") },
        { name: w("Saved in the workspace", "存进工作区"), show: { form: [{ name: w("Asking for a detail", "问一个细节"), value: w("Up to 4 passages per search by default", "默认每次检索最多取 4 段") }, { name: w("Asking for a summary", "让它总结这份合同"), value: w("Can send the full text", "可能发出全文"), mark: "bad" }] }, text: w("Less is sent as a rule, but not nothing. Colleagues who can open this workspace can ask about it too.", "发出去的通常变少，但不是零。能进这个工作区的同事也能问到它。") },
        { name: w("A new conversation", "换一个新对话"), show: { form: [{ name: cloudGets, value: w("Only the new question", "只有新问题，没有这份合同"), mark: "good" }] }, text: w("A file dropped into the chat belongs to that conversation only.", "拖进聊天框的文件只跟着原来那个对话走。") },
      ],
    },
    {
      type: "quiz", title: w("Test yourself", "考考你"), question: w("Lin has asked about the contract, and the file label is gone. In the same conversation Lin asks what to wear tomorrow. What does the cloud model receive?", "小林问完合同，输入框里的文件标签消失了。没换对话，又问“明天开会穿什么”。云端模型会收到什么？"),
      options: [
        { text: w("Only the new question", "只有这个新问题"), why: w("The label is gone because the input box was cleared. The file is still attached to the conversation.", "标签消失只是输入框清空了，文件还挂在这个对话里。") },
        { text: w("The new question and the full contract", "新问题，加上合同全文"), why: w("Every question reads the files of this conversation again and attaches them, whether they matter or not.", "每次提问都会重新读取这个对话里的文件并附上，跟问题是否相关没有关系。") },
        { text: w("The new question and the passages that fit best", "新问题，加上最相关的几段合同"), why: w("That is what happens to files saved in the workspace. A file in the chat is attached whole.", "按相关程度挑几段，是“存进工作区”的做法。拖进聊天框的文件是整份附上。") },
      ], answer: 1,
    },
  ],
  note: w("Lin, the contract and the conversation are made up. What happens to the file comes from the code of AnythingLLM (14df84a), which was read, not run.", "小林、合同和对话内容都是编的。处理过程来自 AnythingLLM 的代码（14df84a），没有实际运行这个软件。"),
};

const ms = w("Ms Lin", "林姐"), helper = w("Support", "客服"), where = w("Where will this parcel go?", "这次的包裹会寄到哪？"), city = w("City", "城市"), hz = w("Hangzhou", "杭州"), cd = w("Chengdu", "成都"), scent = w("Scent", "香味偏好"), none = w("Unscented", "无香"), ruleName = w("Fixed rules", "固定规则");
const ask = { by: "person" as const, who: ms, text: where }, says = (text: Text) => ({ by: "model" as const, who: helper, text });
/** From a practice question, not from the scored ones. */
export const customerMemory: Demo = {
  title: w("Written down does not mean used", "记下来了，不等于用得上"),
  lead: w("Ms Lin, a regular customer, moved from Hangzhou to Chengdu. A month later she asks where her parcel will go. Three mature projects all have a “memory”, with different results.", "老顾客林姐从杭州搬到了成都，一个月后来问：包裹寄到哪？三个成熟项目都有“记忆”，结果却不一样。"),
  sections: [
    {
      type: "whatif", title: w("The same customer, remembered in another way", "同一位林姐，换一种记法会怎样"), text: w("Start with the simplest way, then open the three projects.", "先看最简单的做法，再逐个点开三个项目。"),
      normalName: w("Only add", "只往后加"), normal: { list: [{ text: w("Ms Lin lives in Hangzhou", "林姐住杭州"), note: w("noted in March", "三月记下"), mark: "bad" }, { text: w("Ms Lin lives in Chengdu", "林姐住成都"), note: w("noted in September", "九月记下"), mark: "good" }], chat: [ask, says(w("Your address on file is in Hangzhou.", "您登记的地址是杭州。"))] }, normalText: w("Both notes are there, and neither is marked as out of date. The AI may answer correctly, or use the old one.", "新旧两条都在，没有哪条被标成作废。AI 可能答对，也可能拿旧的回答。"),
      items: [
        { name: w("Chatwoot", "Chatwoot"), show: { list: [{ text: w("Note: lives in Hangzhou", "备注：住杭州"), note: w("still there", "还在"), mark: "bad" }, { text: w("Note: moved to Chengdu", "备注：已搬到成都"), note: w("added", "新加的一条"), mark: "good" }], chat: [ask, says(w("What is your delivery address?", "请问您的收货地址是？"))] }, text: w("After a conversation the AI writes the main points as notes. The AI that answers customers does not get them by default. Only staff and their assistant see them.", "对话结束后，AI 把要点写成备注。可是回答顾客的那个 AI 默认拿不到备注，只有员工和员工的助手看得到。") },
        { name: w("LibreChat", "LibreChat"), show: { form: [{ name: w("Old address", "旧地址"), value: hz, mark: "gone" }, { name: w("Address", "地址"), value: cd, mark: "good" }], chat: [ask, says(w("To Chengdu, is that right?", "寄到成都，对吗？"))] }, text: w("One field for each fact. The new value replaces the old, and every conversation gets the whole table. The AI has to pick the same field, and by default it only saves when the customer says “please remember”.", "每件事一个格子，新内容盖掉旧内容，每次对话都带上整张表。前提是 AI 写进同一个格子，而且默认要顾客开口说“请记住”才会记。") },
        { name: w("Mem0, free version", "Mem0 免费版"), show: { list: [{ text: w("User lives in Hangzhou", "用户住在杭州"), note: w("can still be found", "仍会被搜到"), mark: "bad" }, { text: w("User moved to Chengdu", "用户搬到了成都"), note: w("can be found too", "也会被搜到"), mark: "good" }] }, text: w("It saves facts by itself and searches them when needed. It only adds, so the AI may get both and has to judge by the date. Retiring old facts by itself is part of the paid version.", "自动记下事实，要用时再搜。它只加不改，两条都可能交给 AI，由 AI 自己看日期判断。自动让旧事实退场的功能只在付费版里。") },
      ],
    },
    {
      type: "walk", title: w("The advice: one small card per customer", "建议的做法：一人一张小卡片"), text: w("Ms Lin moves again, step by step.", "还是林姐搬家，一步一步看。"),
      stops: [{ id: "lin", name: ms, by: "person" }, { id: "ai", name: w("Support AI", "客服 AI"), by: "model" }, { id: "rule", name: ruleName, by: "code" }, { id: "card", name: w("Customer card", "顾客卡片"), by: "data" }],
      steps: [
        { at: "lin", title: w("Ms Lin mentions her move", "林姐顺口提到搬家"), text: w("She does not say “please remember”. Real customers rarely do.", "她没有说“请记住”。真实的顾客很少会这么说。"), show: { chat: [{ by: "person", who: ms, text: w("I live in Chengdu now. Unscented again, please.", "我搬到成都了，以后还是要无香的。") }] } },
        { at: "ai", title: w("The AI fills in a form and writes no essay", "AI 只填表，不写作文"), text: w("It picks from a few fixed fields and adds her own words.", "它从固定的几个格子里挑，并附上林姐的原话。"), show: { form: [{ name: city, value: cd }, { name: scent, value: none }, { name: w("Because", "依据"), value: w("“I live in Chengdu now”", "“我搬到成都了”") }] } },
        { at: "rule", title: w("Rules check the field and the person", "规则检查格子和身份"), text: w("A field that is not on the list is refused. Without proof that it is Ms Lin, nothing is saved.", "表里没有的格子不收。没确认是林姐本人，也不存。"), show: { list: [{ text: w("The field is on the list", "格子在名单里"), mark: "good" }, { text: w("Signed in as Ms Lin", "已登录，是本人"), mark: "good" }] } },
        { at: "card", title: w("The new city replaces the old one", "新城市盖掉旧城市"), text: w("The card holds one answer that is true now. The old value goes to a record of changes, which the AI does not see.", "卡片上只留一个现在的答案。旧值进修改记录，不给 AI 看。"), show: { form: [{ name: w("Old city", "旧城市"), value: hz, mark: "gone" }, { name: city, value: cd, mark: "good" }, { name: scent, value: none, mark: "good" }] } },
        { at: "ai", title: w("A month later, the AI sees the whole card first", "一个月后，AI 先看到整张卡片"), text: w("The card is small, so it goes at the start of the conversation. Nothing has to be searched.", "卡片很小，直接放在对话开头，不需要搜索。"), show: { chat: [ask] } },
        { at: "lin", title: w("It checks the order, then asks Ms Lin", "先查订单，再请林姐确认"), text: w("The order decides where the parcel goes. The card only shows that something does not match.", "包裹的地址以订单为准。卡片只用来发现不一致，并提醒她。"), show: { chat: [says(w("This order still has your address in Hangzhou. You told us you moved to Chengdu. Shall I change it?", "这单填的是杭州的旧地址。您说过已搬到成都，要改吗？"))] } },
      ],
    },
  ],
  note: w("Ms Lin, the conversations and the card are made up, and the conversations only show what could happen. How the projects work comes from their code on 30 December 2026, which was read, not run: Chatwoot 510ad01, LibreChat 1587bdc, Mem0 01e7109.", "林姐、对话和卡片内容是编的，对话只示意可能的结果。项目的做法来自 2026 年 12 月 30 日读到的代码，没有实际运行：Chatwoot 510ad01，LibreChat 1587bdc，Mem0 01e7109。"),
};

const role = w("Role", "岗位"), place = w("Place", "地点"), end = w("What could end it", "可能直接被拒的原因"), fits = w("What fits", "已经符合");
/** The answer came as text in the chat. This is the same content, shortened, in the form of our pages. */
export const jobsToday: Demo = {
  title: w("One of these three jobs is worth applying for today", "三个在招岗位里，今天值得先投的是这一个"),
  lead: w("It opened the career pages on that day, compared each job with the code, and wrote the resume entry for the best one.", "它当天打开招聘页面，把每个岗位和代码逐项对照，再为最合适的那个写好简历条目。"),
  sections: [
    {
      type: "whatif", title: w("Three jobs that were open on 30 December 2026", "2026 年 12 月 30 日仍在招的三个岗位"), text: w("The best fit first. Open the others to see why they come later.", "先看最合适的，再点开另外两个，看它们为什么排在后面。"),
      normalName: w("Graduate role", "应届岗位"), normal: { form: [{ name: role, value: w("Graduate data scientist, builds agents", "应届数据科学家，实际工作是做 agent") }, { name: place, value: w("Sydney, 3 days in the office", "悉尼，每周到岗 3 天") }, { name: fits, value: w("Python, and building with an AI model", "Python，用 AI 模型做过东西"), mark: "good" }, { name: end, value: w("Needs a recent technical degree", "要求近期的技术类学位"), mark: "bad" }] }, normalText: w("Apply here first. The title hides it, but the work is building agents. The page says nothing about work rights, so ask.", "先投这个。光看职位名看不出来，工作内容其实是做 agent。页面没写工作权利的要求，投之前要问。"),
      items: [
        { name: w("AI engineer", "AI 工程师"), show: { form: [{ name: place, value: w("Newcastle or Sydney", "纽卡斯尔或悉尼") }, { name: fits, value: w("An agent built from scratch", "从零写过 agent"), mark: "good" }, { name: w("Not shown", "还证明不了"), value: w("Deep Python expertise, evals", "精通 Python、评测"), mark: "bad" }] }, text: w("No number of years is given, but it is a stretch. The form asks about the right to work in Australia.", "没写年限，但有些勉强。申请表会问是否有澳洲工作权利。") },
        { name: w("Senior AI engineer", "高级 AI 工程师"), show: { form: [{ name: place, value: w("Sydney, partly from home", "悉尼，可部分在家办公") }, { name: fits, value: w("Half: agent design, Python", "一半：agent 设计、Python") }, { name: end, value: w("Real AI products in use", "要求做过真正上线的 AI 产品"), mark: "bad" }] }, text: w("Only worth it if your work experience covers this. The project alone does not.", "除非工作经历能补上这一点，否则不值得投。光靠这个项目不够。") },
      ],
    },
    {
      type: "walk", title: w("From the project to a resume entry", "从项目到简历条目"), text: w("What it found, and what you may write today.", "它发现了什么，今天能写什么。"),
      stops: [{ id: "code", name: w("Your project", "你的项目"), by: "data" }, { id: "market", name: w("Job posts", "招聘信息"), by: "data" }, { id: "resume", name: w("Resume", "简历"), by: "model" }, { id: "next", name: w("Next project", "接下来做"), by: "person" }],
      steps: [
        { at: "code", title: w("It reads what the code proves", "先看代码能证明什么"), text: w("It read the code, not only the description.", "它读的是代码，不只是项目介绍。"), show: { list: [{ text: w("An agent that works in rounds, without a framework", "不靠框架、能一圈圈干活的 agent"), mark: "good" }, { text: w("Asks a person before it changes something", "改动之前先问人"), mark: "good" }, { text: w("A measured success rate", "测出来的成功率"), note: w("missing", "还没有"), mark: "bad" }] } },
        { at: "code", title: w("It warns: this is the code of a course", "它提醒：这是课程的代码"), text: w("An employer who opens the project will see that. The resume has to say it too.", "招聘方打开项目就会看到，所以简历上也要写明。"), show: { form: [{ name: w("Do not write", "不要写"), value: w("Built a coding agent", "Built a coding agent"), mark: "gone" }, { name: w("Write", "这样写"), value: w("Implemented a 100-line coding agent from the Agentic 101 course", "Implemented a 100-line coding agent from the Agentic 101 course"), mark: "good" }] } },
        { at: "market", title: w("It finds the gap that costs most", "找出最吃亏的差距"), text: w("Share of 579 AI job posts in Australia, collected up to 29 December 2026. This project shows neither yet.", "579 个澳洲 AI 岗位中提到的比例，收集到 2026 年 12 月 29 日。这两项它都还没有。"), show: { bars: [{ name: w("A record of what the AI did", "记录 AI 做了什么"), value: 51, shown: w("51%", "51%") }, { name: w("Tests of how well the AI does", "评测 AI 做得好不好"), value: 29, shown: w("29%", "29%") }], max: 100 } },
        { at: "resume", title: w("It writes lines that the code can back up", "写出代码能证明的几行"), text: w("Two of the five lines. They are in English because the job is.", "五行里的两行。岗位用英文，所以简历也用英文。"), show: { list: [{ text: w("Put access control in code rather than in the prompt: three of its four tools need human approval on every call.", "Put access control in code rather than in the prompt: three of its four tools need human approval on every call.") }, { text: w("Tested the approval gate with scripted model replies, confirming that a refused write never reaches the disk.", "Tested the approval gate with scripted model replies, confirming that a refused write never reaches the disk.") }] } },
        { at: "next", title: w("It names one thing to build: does your agent cheat?", "只建议做一件事：你的 agent 会作弊吗？"), text: w("A coding agent can pass a test by changing the test. Measure how often yours does that, and you have something to talk about.", "写代码的 agent 可以靠改测试来“通过”测试。量一量它多久这样做一次，面试时就有东西可讲。"), show: { list: [{ text: w("20 small broken projects, each with a hidden test", "20 个有错的小项目，各藏一个测试") }, { text: w("Run each five times, away from your files", "每个跑五次，和你的文件隔开") }, { text: w("Count real fixes and changed tests", "统计真正修好的和改了测试的") }] } },
      ],
    },
    {
      type: "quiz", title: w("A question they will ask", "面试官会问的一题"), question: w("“Your agent runs commands on a computer. Is that safe?”", "“你的 agent 会在电脑上执行命令，这样安全吗？”"),
      options: [
        { text: w("Yes. It cannot leave the project folder.", "安全，它出不了项目文件夹。"), why: w("That limit covers only reading and writing files. A command can reach anything your account can.", "这个限制只管读写文件。执行命令时，你的账号能碰到的，它都能碰到。") },
        { text: w("A person approves each command, and that is the only barrier. Next I would run it in a separate container.", "每条命令都要人同意，这也是唯一的一道关。下一步我会让它在隔离的环境里运行。"), why: w("It names the weak spot, and what you would do about it.", "说清了弱点，也说清了打算怎么改。") },
        { text: w("Yes. The AI is told to be careful.", "安全，已经告诉 AI 要小心。"), why: w("An instruction is not a barrier. The AI may not follow it.", "指令拦不住动作，AI 不一定照做。") },
      ], answer: 1,
    },
  ],
  note: w("The project is the finished code of our own lesson. The answer came as text in the chat, and we shortened it and laid it out. It comes from practice, not from the scored questions. We left out the names of the employers, because the jobs will close.", "这个项目是本站课程的成品代码。这个例子来自练习，不在正式计分的题里。原回答是聊天里的文字，这里有删节，并重新排了版。岗位会关闭，所以没有写公司名。"),
};
