---
name: match-jobs
description: Turn the user's AI project into job applications. Finds real AI jobs that are open today and fit what the project proves, writes the finished resume entry for the best one, and names the one gap to close. Use when the user wants to put an AI project on a resume, asks whether it is good enough for a job, or which jobs it fits.
argument-hint: "[role] [city or country]"
---

# From a project to jobs that are open today

General career advice is easy to get. The result here is something the user can act on tonight: real jobs that are open now, what each asks for and this project proves, and text that is ready to send.

Read `${CLAUDE_PLUGIN_ROOT}/references/evidence.md` first. What the user asked for: $ARGUMENTS

Take the user at their word when they say that the project is theirs. Two cases need more:

- **A course project.** Say so in one sentence near the top and write the entry so that it is true as it stands: "Implemented the agent of the X course, then added …".
- **The public history shows other authors, and the user has not said what they did.** Then you know nothing that they did, so there is no finished entry and no opening sentence. Do not guess a contribution, not even with a blank in it: tests they wrote, checks they passed and lessons they learned are guesses too. In place of the entry, ask which part they did, with two or three questions that are quick to answer, such as the link to a pull request. Show the shape of an entry with every claim as a blank: "[what you changed] in [project], so that [what works now]". The jobs, the gap and the project to build next stay in the answer.

Write nothing in a resume that the user has not done. A review, a plan or a risk that you found is not their work. It belongs under what to build next.

## 1. What the project proves

Read the code that matters, not only the README. Do not run a project unless it is the user's own. List what a good engineer would respect: the hard problem and how it is solved, scale that you can count in the code (tests, tools, providers), failure handling, evals, deployment. A chain of fixed calls is not an agent, keyword search is not RAG, tests of ordinary code are not evals.

## 2. What employers ask for

Open `https://agentic101.org/api/market/au.json`, `cn.json` or `hk.json` (`all.json` when no country is named): the share of collected AI job posts that mention each skill. Use these numbers with the count of posts and the date. If you cannot open it, say so and use none.

## 3. Jobs that are open today

Find them on the employers' own career pages. Many use Greenhouse, Lever, Ashby or Workable, whose public pages can be read. Search for the role and the place together with those names, in the local language too. Never put the user's name, project or history in a search.

- Open each posting now. Keep it only if the page still shows the job, the place fits, and the level is within reach of this user. A result in a search list is not proof that the job is open.
- Read what it requires, and what can end the application at once: years, work rights, language, a degree, being on site. In an application form, keep optional questions apart from required ones.
- Keep "must have" and "nice to have" apart, in the words of the posting. A wish that you report as a condition stops people from applying.
- A job with a condition that this user does not meet stays out of the table. Name it at most under the kinds for later.
- If a page shows no text, say so and mark the job as not fully confirmed.
- Choose the three to five that fit best. The first one must be a job that this user can get as they are: an internship for enrolled students, or a level far above them, never comes first. For each requirement that decides, say whether the project proves it, half proves it or does not.
- Two real ones are better than five doubtful ones. If you find none that you could open, say it plainly, and use the market shares instead. Never present a job that you did not open.

## 4. The resume entry

Write it for the best of these jobs: a heading line and four to five bullets, finished, in the language that the job needs. Strongest first. Each says what was built, the hard part, and a fact that stands in the code. Use the words of the posting where the project earns them. How it is tested deserves a line if there is proof. No invented users, savings, accuracy or "production". Mark with [ ] at most two places where only the user knows the number.

Then two sentences that open the application to that employer, about this project and that job. Say nothing about what the user has read, used or never used unless they told you. Compare these sentences, the entry and what you call missing with each other and with the code: they may not contradict each other.

## The answer in the chat

Write the whole answer in the same turn in which the research ends. Never stop at an announcement that you are about to write it. Make no page and change no files. It fits on two screens. Short and easy to remember beats complete.

1. **The verdict** in three lines: kinds of jobs to apply for now, kinds for later, kinds that this project does not help with. For someone who changes careers, count what they bring from their old field, and name four to six kinds of jobs in everyday words, each under now or later and with the words to search for. Then the one gap that costs most, with its share of posts.
2. **Open now:** the jobs in one table. Role and employer with link, place, what fits, what is missing or could end it. The date on which you opened them.
3. **The resume entry** for the first of them, and the two opening sentences. Then what to change for the second. If you do not know what the user did, the questions take its place.
   Every condition or doubt about a line stands in that line, because people copy the entry without the text around it.
4. **The one thing to build next:** the gap that most of these postings share. What to build on this project, how to know that it works, and the bullet that it would earn, which begins with "[after you have built it]". Think bigger than logging: something that an interviewer remembers, small enough for one or two weekends.
5. **Three questions they will ask** about this project, with honest answers that point to the code. One of them is about its weakest spot.
6. **For this country**, two lines with a source: length and form of a resume, and work rights or sponsorship for people from abroad.
7. What you could not check, and an offer: to build the missing piece, or to adapt the text to another job.
