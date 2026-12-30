---
name: research-similar
description: Find mature projects similar to the one the user is starting or improving, check that they are mature with real numbers, see how each one handles the user's own case, and decide what to build first. Use when the user asks for similar projects, references, prior art or research before building or changing something.
argument-hint: "[idea, or part to improve]"
---

# Research similar projects

The result is a decision for the user's project, on a page that shows how mature projects handle the user's own case. A list of links is not enough.

Read `${CLAUDE_PLUGIN_ROOT}/references/page.md`, `${CLAUDE_PLUGIN_ROOT}/references/evidence.md` and `${CLAUDE_PLUGIN_ROOT}/references/course-map.md` first. What the user asked for: $ARGUMENTS

## 1. Fix the question

- **Existing project** (the current folder has one): read where it calls a model and how it handles the part in question.
- **New project:** you need what it does, for whom, and what it must not get wrong. If the user's words do not say, ask once, at most three questions. If they cannot reply, write down what you assume and go on.

Then choose two to four parts from the course map that this project must decide on, and write one question for each. For example: "When a saved fact changes, is the old one replaced, hidden or kept?" The same questions go to every project.

## 2. Search widely

Find 8 to 15 candidates before you judge any. Three good searches are enough:

- GitHub search, sorted by stars, with several wordings of what the project does. With the GitHub CLI: `gh search repos "<words>" --sort stars --limit 20 --json fullName,description,stargazersCount,pushedAt,isArchived`
- The web: comparisons, "alternatives to" pages, and lists that people maintain
- Projects that solve the same problem in a different product. A coding agent can be a good reference for the memory of a support agent.

Names that you remember are only search words. Put a project on the list after you have opened its page today.

Search with general words, such as "job search assistant with LLM scoring". Never put the user's project name, code, clients or unpublished plans in a search.

## 3. Check that they are mature

Get the numbers today, from the source. Never write a star count from memory. Check the four to six that fit best. If a command is refused or fails once, do not use that command again for any project, in no other form either. Open the project's page on GitHub, and if that does not show the number, write "not checked".

```bash
gh api repos/OWNER/REPO --jq '{full_name, stargazers_count, archived, fork, created_at, pushed_at, license: .license.spdx_id, default_branch}'
gh api repos/OWNER/REPO/releases --jq '.[:3][] | {tag_name, published_at}'
```

Without the GitHub CLI, open the same addresses under `https://api.github.com/`.

`pushed_at` moves when any branch changes, so count the commits themselves. Take only the recent history, without files, into a temporary folder. This is a few megabytes, and the counts are exact:

```bash
git clone --bare --filter=blob:none --shallow-since=DATE_90_DAYS_AGO https://github.com/OWNER/REPO TEMP/REPO-history
git -C TEMP/REPO-history shortlog -sn --no-merges --since=DATE_90_DAYS_AGO HEAD
```

Leave out the bots. A clone that fails with "error processing shallow info" usually means that there were none in that time. Do not count commits on a web page, because it shows only the first ones.

A project is **mature** when all of these hold:

1. **Noticed:** 1,000 stars or more. In a narrow field you may go lower. Then say so, and give the number you used.
2. **Alive:** not archived, not marked as deprecated or moved in its README, and people committed to it in the last 90 days.
3. **Not brand new:** the first commit or release is at least six months old.
4. **Tested:** you opened tests of its behaviour, and a CI file that runs them.
5. **Used:** at least one sign other than stars. For example: package downloads from the registry, dependent projects, issues from many different people that maintainers answer, or a named product built on it. A logo on its own website is a claim by the project, so call it that.

Stars show attention and can be bought. A high count with few issues, one contributor or no releases is a warning, so say it.

Sort the candidates:

- **Mature:** passes all five.
- **Partly:** has the stars and fails one other point. Name the point.
- **Not fully checked:** nothing failed, but you could not check a point. Name the point.
- **One idea only:** small or young, and one mechanism is worth reading. Say which one, and why no mature project shows it. At most two, never in the same list as the mature ones, and never a reason to call something common practice.
- **Left out:** the rest, with the reason in a few words.

A point that you did not check is not passed, and it is not failed either. If fewer than three are mature, report the ones there are. Say that the field has few mature projects, and do not fill the list.

## 4. Read the code

Read the two to four best fits. Prefer projects that differ in approach over three that work the same way.

Clone each into a new temporary folder with `git clone --depth 1`, outside the user's project. Do not install or run anything. Note the commit. For each question from step 1, find the code that answers it, follow the evidence rules, and cite `path:line`. A README says what the authors want; the code says what it does.

For a part you do not find, write "Not found" with the words you searched. A project that manages without a part is useful evidence too: look for the reason in its documents.

## 5. Decide

For each part, compare the situation, not the popularity: how many users, how long a session lasts, what a mistake costs, who runs it. A large project may have a part because of a scale that the user does not have.

Give one verdict per part:

- **Do it now:** something fails without it today, or in the first version. Name the failure.
- **Later, when:** name the event that would make it needed, such as "when a conversation no longer fits".
- **Not needed:** say why.

## The page

Before you write it, compare each number with its source again.

1. `whatif`: one concrete case from the user's idea, handled by each project, one click each. `normalName` is the first project. The reader sees that the same moment ends differently, such as an old address that is replaced in one and still found in another. This is the main section.
2. `projects`: the ones you read, then those you left out with the reason. In `why`, say in a few words what it is good for and one sign that it is alive.
3. `decide`: your verdict for each part, with the failure or the event behind it.
4. `walk`: the first version you suggest for the user's project, on the same case.

## The answer in the chat

A person should be able to start building from it.

1. Your recommendation in two sentences: build it, use an existing project, or join two, with which technology, and what not to add yet.
2. The projects in one table: what to take from each, what goes wrong there in the user's own case, stars, licence. Mature ones first. Below it, on a line of its own, the closest match to the whole idea if it is small, with its size, as something to read and not to depend on.
3. The first version: what it includes, what it leaves out, and the order of the work.
4. The data it stores, as a table structure with the fields, and what must never be stored there.
5. What happens from the first message to the last, in steps, with the safety rule that must be code and not a prompt.
6. Five or six cases to test it with, including the one from the page.
7. The one or two questions whose answer would change the plan, and what you could not check.

Then offer to build the first version.
