# The answer and the page

A skill gives two things. The **answer in the chat** is complete by itself: a reader who never opens the page can act on it. The **page** does what text cannot: play one case step by step, change a condition and see the result, compare before and after. The design of the page is done. You write only its content.

## Make it

1. Create a folder `agentic-101-<topic>` in the folder where you were started. Copy `${CLAUDE_PLUGIN_ROOT}/page/index.html` into it without changing it. There is no need to read it. Only if copying is not allowed, read the file and write the same text.
2. Write `story.js` next to it: `window.STORY = { ... }`. Plain data, no code, no HTML.
3. Check it: every `at` names a stop, every `answer` is a valid position, quotes are closed. `node --check story.js` finds syntax errors if Node is installed.
4. Open it for the user (`open`, `xdg-open` or `start`). If you cannot, give the full path.

## Write it for someone who does not read code

- **One example, with a name.** Pick one person and one concrete thing they do, and use them in every section. "Lin moved from Perth to Sydney" teaches more than "a user updates a fact".
- **Say it the way you would say it aloud.** No file names, function names, line numbers or library names in titles and texts. Those go in `evidence`. A term that the reader needs is explained the first time.
- **A title says what happens**, not what the topic is. "The old address can still win" and not "Ranking".
- **Show, then tell.** Each step has a `show` with the real thing: the message, the form the AI fills in, the list before and after. Two sentences of text at most.
- **Lead with what surprises.** The page title is the one finding that the reader will repeat to a friend.
- Leave out what does not help the point. Three to five sections are enough.
- Values that you made up for the example are fine. Say so in `note`. Findings, stars, percentages and test results are never made up.

## Fields

```js
window.STORY = {
  lang: "en",                       // or "zh", the language of the user
  title: "...", lead: "...",        // the finding, then two short sentences
  source: { name: "owner/repo", url: "https://...", version: "commit" },
  sections: [ /* see below; each has type, title and an optional text */ ],
  evidence: [{ claim: "...", where: "path/file.py:12" }],   // folded away at the end
  note: "Names and scores in the example are made up."
}
```

`by` says who acts: `person`, `model` (the AI decides), `code` (a fixed rule), `tool` (something outside), `data` (something stored). Keep it true: it is how the reader learns where the AI is and where it is not.

A `show` has one or two of these. `mark` is `good`, `bad` or `gone` (crossed out), and may be left out. It tells what the moment means for the person, and the title of the step must agree with it: something that is let through although it is wrong is `bad`, and the title then says that it got through.

```js
{ chat: [{ by: "person", who: "Lin", text: "..." }],
  form: [{ name: "Refund", value: "$40", mark: "bad" }],
  list: [{ text: "Lives in Perth", note: "still found", mark: "bad" }],
  bars: [{ name: "Perth", value: 0.82, shown: "0.82", mark: "bad" }], max: 1 }   // max: the end of the scale
```

| `type` | For | Fields |
|---|---|---|
| `walk` | One case, step by step. The heart of most pages. | `stops: [{ id, name, icon, by }]` (4 to 6, `icon` is one emoji, `name` up to 6 Chinese characters or 12 letters), `steps: [{ at, title, text, show }]` (4 to 8, may return to a stop) |
| `cards` | Three to six things side by side | `items: [{ icon, by, title, text }]` |
| `whatif` | The same case under other conditions, one click each | `normalName`, `normal` (a `show`), `normalText`, `items: [{ name, show, text }]` (2 to 5) |
| `quiz` | One question that needs understanding | `question`, `options: [{ text, why }]` (2 to 4), `answer` (position from 0) |
| `runs` | Tests before and after a change | `before` and `after`: `{ name, results: [{ name, ok }] }`, the same cases in the same order |
| `projects` | Projects that you checked | `items: [{ name, url, stars, why }]`, or `out: "reason"` in place of `why` |
| `decide` | What to do | `now`, `later`, `no`: `[{ what, why }]` |
| `market` | What job posts ask for | `items: [{ name, percent, have, note }]`, `have` is `true`, `"part"` or `false` |
| `paper` | Text to copy | `heading`, `sub`, `lines` |

## Then answer in the chat

Write the answer that the user asked for, whole and ready to use. Text to copy, a table structure, steps or a list of gaps belong here in full, even if the page shows them too. Never send the reader to the page for something they need. Say each thing once: a long answer hides its best part.

- Begin with the finding in one or two sentences, told with the same example as the page.
- Cover what the user would ask next. Think of what someone in their place has to decide or do tomorrow.
- Plain words, short paragraphs, one table at most where things are compared. No file names or line numbers, except for files that you changed. They are on the page under the evidence.
- Then one line with the path of the page and what it lets them try.
- Last, what you did not check, in one or two sentences.
