---
name: match-jobs
description: Compare the user's AI project with what current AI job posts ask for in Australia, mainland China and Hong Kong, show what it already proves and which one addition would help most, and write honest resume lines and interview practice. Use when the user wants to put an AI project on a resume, find a skill gap or choose what to build next for a job.
argument-hint: "[role] [country]"
---

# Match a project with the job market

Read `${CLAUDE_PLUGIN_ROOT}/references/page.md` and `${CLAUDE_PLUGIN_ROOT}/references/evidence.md` first. What the user asked for: $ARGUMENTS

## 1. Get today's demand

Open `https://agentic101.org/api/market/au.json`, `cn.json` or `hk.json` (`all.json` when no country is named). It holds the share of collected AI job posts that mention each skill. Use only these numbers, with the count of posts and the date. If you cannot open it, say so and leave the market section out.

## 2. Hold the project against it

For each of the ten skills that posts mention most, look for proof in the code:

- `true`: the product does it, and you opened the code
- `"part"`: a start, or only in tests or tools for development
- `false`: not found

Be strict. A chain of fixed calls is not an agent, keyword search is not RAG, and tests of ordinary code are not evals.

## 3. Choose one thing to build

The best first addition has high demand, is missing or half done, fits what the project is for, and can be finished in a weekend. Say what to build, the first three steps, and which sentence it would add to the resume. Name the next two in one line each, with how to close them.

## 4. Write the resume text

Four to six lines. Each says what was built, the hard part, and why it matters. Use the words of job posts where the project earns them. How the AI is tested deserves a line if there is any proof of it. Leave out users, savings, accuracy and "production" unless there is a source. The code shows that something exists, not who made it, so ask the user which parts are theirs and what they measured.

## The page

1. `market`: the ten skills in order of demand, with what the project proves. The note for a gap says what is missing, in a few words.
2. `cards`: the one thing to build, as three steps and the resume line it earns.
3. `paper`: the resume text, in the language that the job needs.
4. Two `quiz` sections: questions that an interviewer would ask about these lines. The wrong options are answers that sound good and would not survive a follow-up question.

## The answer in the chat

1. The verdict in two sentences: how close the project is to this kind of job, and the one thing that would change most, with the share of posts behind it.
2. If the public history shows another author, say it here, before the resume text: which lines the user may use, and how to describe a contribution or a fork truthfully.
3. The resume text in full, ready to copy, in the language that the job needs. Then what to leave out and why, in one line.
4. The gaps in order of demand, in one table: share of posts, what the project has, how to close it. Look also at where it runs in the cloud. Below it, the first gap with its steps and the resume line it earns.
5. Two questions that an interviewer will ask about these lines, each with the honest answer in two sentences.
6. What is usual for a resume in that country, such as length, spelling, and work rights or a visa. Look it up, and give the source.
7. The one or two facts from the user that would strengthen the text most.
