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
