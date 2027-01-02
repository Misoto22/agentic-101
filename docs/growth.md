# Being found

Which phrases people search for, and the one page that answers each. Titles and descriptions live in
`src/content/search-titles.ts` and `src/content/search-summaries.ts`; change them there, and keep this table in step.

## How the phrases were chosen

- **Seen:** Google autocomplete on 2027-01-02, with the interface in English and in Simplified Chinese. Autocomplete shows
  that people type a phrase, not how often. No tool with search volumes was used, so the order is a judgement.
- **Results today:** a web search for the phrases marked with a star, on the same date. Results differ by place and reader.
- A phrase from a list in someone's head is a guess. Add one only with the place and date it was seen.

## English

| Phrase seen | Page | Chance |
|---|---|---|
| what is an ai agent harness *, agent harness meaning | `/learn/model-vs-harness` | Hard: Google Cloud, Salesforce and Thoughtworks answer it. Ours has moving pictures and no product to sell |
| agent harness examples | `/learn/anatomy-of-a-harness` | Fair |
| agent loop meaning, agent loop architecture | `/learn/agent-loop` | Fair |
| agent loop vs harness | `/learn/model-vs-harness` | Good: a narrow question that the course answers |
| what is mcp in ai, what is mcp server and how it works | `/learn/mcp` | Hard |
| ai agent memory types | `/learn/memory` | Fair |
| context window meaning, context window full chatgpt | `/learn/context-window` | Hard |
| context compaction techniques, context compaction claude | `/learn/forgetting` | Good |
| claude code how it works | `/learn/claude-code-dissected` | Hard: the official documentation comes first |
| ai agent evals meaning, ai agent eval metrics | `/learn/evals` | Fair |
| rag vs fine tuning when to use | `/interview/teach-it-our-products` | Hard |
| subagents vs skills, subagents claude code | `/learn/subagents` | Fair |
| build an ai agent from scratch in python | `/learn/build-your-own` | Hard |
| ai agent interview questions and answers * | `/interview` | Hard: long lists of 30 to 100 questions. Ours are cases with a strong and a weak answer |
| ai engineer skills required * (Australia) | `/insights/au` | Good: our own counts, which nobody else has |
| ai agent course free | `/learn` | Hard |

## Simplified Chinese

| Phrase seen | Page | Chance |
|---|---|---|
| agent harness 是什么 *, harness是什么 ai | `/learn/model-vs-harness` | Good: the results were English papers and a translated Google page |
| agent loop 循环, agent 死循环 | `/learn/agent-loop` | Good |
| mcp是什么, mcp是什么协议 | `/learn/mcp` | Hard |
| agent记忆机制, agent记忆系统 | `/learn/memory` | Fair |
| 上下文窗口是什么意思, 上下文窗口已达上限 | `/learn/context-window` | Fair |
| claude code 工作原理 * | `/learn/claude-code-dissected` | Hard: the official documentation and Runoob come first |
| agent评测怎么做 | `/learn/evals` | Good |
| 多agent编排, 多agent协作 | `/learn/subagents` | Fair |
| agent skills 是什么 | `/learn/skills` | Fair |
| 大模型工作原理 | `/learn/how-a-model-works` | Hard |
| ai agent 面试题 | `/interview` | Fair |
| ai agent 入门 教程 | `/learn` | Hard |

## Phrases without a page

- **what is an ai agent, what is an ai agent vs llm; ai agent 是什么:** the most basic question of all. Lessons touch on it, but
  none has it as its question. It would need a lesson of its own, or a place in `model-vs-harness`.
- **prompt injection examples:** only an interview question and a part of `/learn/permissions` answer it.

Do not add a second page for another wording of a question that already has one.

## Each month

1. Read queries and indexing in Google Search Console and Bing Webmaster Tools. Fix pages that are shown but not opened.
2. Ask three assistants the phrases with a good chance. Write down who is named and which page is cited.
3. Replace the judgements above with what the consoles show.

4. For a query where a page stands between place 4 and 20, look for lessons that already speak of that subject and do not link
   to the page. Add a link only where it helps the reader, in the words of the sentence.

## Record

**2027-01-03, Google Search Console, 28 to 31 December:** 32 impressions, 2 clicks, average place 42.8. First queries: model context
protocol, agent loop, agentic loop, anthropic harness, fine tuning for agentic ai, what is mcp in agentic ai. Pages shown most:
`/learn/anatomy-of-a-harness` (6), `/learn/agent-loop` (5), `/en` (5), `/learn/mcp` (4). Too little to change a page for. The
sitemap was read on 2 January with 165 pages. The indexing report ended on 28 December, before the launch, so it said nothing yet.
