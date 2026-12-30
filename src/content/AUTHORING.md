# Writing a lesson

Read `types.ts`, `course.ts` and the finished sample `lessons/model-vs-harness.ts` first. Match its depth, tone and structure.

- One file per lesson: `lessons/<slug>.ts`. Replace the `null` body. Keep the exported name. Touch no other file.
- Teach from the principle up. Say what the thing really is and which problem it solves before any product name. Products go in `tools` or in a section of kind `tools`.
- 4 to 5 sections, in this order: `idea` → `mechanism` → `example` → `practice` (→ `tools` only when a comparison is needed). Section ids are kebab-case and unique.
- Every lesson has at least one `scene` (4 to 7 steps, at least two with a `card` or a `panel` that shows what is being sent). Add a second scene or an interactive block (`sorter`, `tokens`, `context`, `parts`, `vectors`, `reread`, `trials`, `chart`) when it teaches better than words. Use code when the idea is code.
- Examples: start from a real case that a reader can picture (a customer, a trip, an order) and show it as a scene, a chart or a filled-in form. Prefer `card` (chat, form, table, bars, verdict) to `panel` (raw text) unless the exact format is the point. When code helps only those who want to run it, put it in a `fold` below the picture, together with the sentences that explain it.
- A `chart` compares sizes, scores or stretches of time, step by step, on one scale. Every bar shows its value in words. When the numbers are invented, say so in its `note`.
- Things in a `flow` travel one after another, in the order written. Add `together: true` for what happens at the same moment as the one before, and `bad: true` for an error or a refusal.
- Scene grid: `col` 1..cols (max 5), `row` 1..rows (max 3), no two nodes in one cell, at most 7 nodes. An edge must not pass through a third node. Every `flow` must run along a declared edge (either direction). Node labels: up to 14 letters in English, 6 characters in Chinese. Flow labels: up to 16 letters, or 7 characters.
- A `sorter` is shown as “Quick practice” (练一练): a check on the point just taught. The `quiz` at the end covers the whole lesson.
- The `lang` of a `code` block is shown to the reader, so it has to be true. Use `bash` for commands only, `console` for a terminal with output (put `$ ` before each command; the copy button copies only the commands), and `text` for what has no language: a prompt, a log, a folder tree. Start the title with the file name when the code is a file.
- `advanced: true` on a lesson (in `course.ts`) or on a section shows an “Advanced” (进阶) label. Use it for what a reader can skip the first time. Nothing without the label may depend on it.
- Tone means something: `model` = model, `harness` = harness parts, `tool` = outside world, `human` = people, `data` = stored text or data.
- Use one running example through the lesson. Prefer everyday ones (a customer order, a failing test, a trip booking).
- Text: short plain sentences for a beginner programmer. Define a term before using it. English and Simplified Chinese are both originals: write natural Chinese, not a translation, and check that every fact matches. No em dashes, no slogans, no "not X but Y" patterns, no hype. Inline `code`, **bold** and [links](https://...) work in text.
- The text of a `terms` item is also shown alone in the glossary and in hints. It must make sense without the lesson around it: no “the window itself”, no metaphor that only the lesson explains.
- Facts about products, limits and prices need a source you opened today. Prefer official Claude pages, linked in `sources` (2 to 4). Do not quote text; explain in your own words. Avoid numbers that go stale unless they are needed.
- Current Claude models: Fable 5.2, Opus 5.6, Sonnet 5.6, Haiku 5.5. Model ids: claude-opus-5-6, claude-sonnet-5-6, claude-haiku-5-5.
- `quiz`: 2 to 3 questions that test understanding, not memory. Vary the position of the right answer. Give each wrong option a line in `miss`: say why it does not hold, and do not name the right answer.
- `brand` must be an id in `src/data/icon-ids.json`. `icon` must be a key of `icons` in `src/components/icons.tsx`.
- Check with `pnpm exec tsc --noEmit` and fix errors in your own files only.
