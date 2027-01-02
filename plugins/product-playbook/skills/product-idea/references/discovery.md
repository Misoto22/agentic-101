# Existing products, scope and brand direction

Work in this order: does it already exist, what exactly would we make, then what it is called and looks like. Make no
assets and write no product code yet.

## Does it already exist?

Do this before anything else, because the answer can end the project. An idea that a good product already covers is not
worth building.

1. **Search with the look-before-build skill**: by the job, not only by the user's words,
   and including what people do today without an app. If the country is not stated, assume one, say so, and ask: it
   changes the answer.
2. **Give a verdict:**

| Verdict | When | Do |
|---|---|---|
| Stop | People already use a live product that does the same main job, for the same people, in the same market | Recommend not building it. Name the product to use, or the open-source project to join |
| Narrow | Similar products exist, but reviews or your own look show a gap | Continue only with that gap written as the one thing we do better |
| Crowded, unproven | Many similar products, almost no users | The features are not the problem; reaching people or the need is. Continue only with a reason why that would differ for us, and test it first |
| Open | Nothing close was found | Continue, but list where you searched. No competitor can also mean no demand |

   A few features they lack is not a gap; a reason for people to switch is. Say "stop" plainly when it is the answer.
   One or two possible openings may follow, marked as guesses. The user may still go on, to learn, for their own use or
   because they disagree: record the reason and set the scope to it. When running step by step, after "stop" write no scope, name or plan until they
   answer.
3. **If we go on, learn from them:** the borrow and avoid lists for the best two or three, covering the first minute, the
   main flow, the words, the price and how they are found.

Keep it in `docs/alternatives.md`. Before a repository exists, use the folder the user is working in, or ask where the
project should live once they decide to go on. Design reads the borrow and avoid lists; growth reads how they are found.

## Scope

If the product stands on someone else's data, read its licence and terms first. The best source may forbid reuse, and that
changes the product. If the answer differs by region, show it by region or say on the first screen what it covers.

Start from the need the user confirmed ([autonomy.md](../../../shared/autonomy.md)), write it at the top of `docs/scope.md` in
their own words, and narrow it. Without it, mark the file "need not confirmed".

1. **Who.** Offer two or three specific people: "a landscape photographer deciding whether to drive out tonight" is
   useful, "photographers" is not. Is the user one of them?
2. **The moment.** When do they need it, where are they, what do they use now, and what is annoying about it?
3. **The main job,** in one sentence: "When ..., I want to ..., so that ...".
4. **Where.** The first country and language. They decide competitors, rules and stores.
5. **Why this one.** The one thing it does better than the alternatives found above, and why the user can build it: data, skill, access or taste.
6. **First version.** The smallest product that does the main job from start to finish.
7. **Not now.** At least three tempting things left out.
8. **Surfaces.** Where the moment happens decides web, app or service, and the first platform.
9. **Riskiest assumption.** What must be true, is least certain, and would sink the idea? The prototype tests it.
10. **Success and stop.** One sign that it works, and one that means stop. Free, paid or personal; expected running cost.

`docs/scope.md` is one page: those answers, with each unverified claim marked as a guess. Write it as a draft marked
"proposed", and remove the mark when the user agrees. Do not invent user research,
market sizes or quotes.

## Brand direction

1. **Character.** Three words it is, and one it is not.
2. **Name.** Offer the naming walkthrough as soon as the scope is agreed: candidates, same-name products, domains,
   trademarks, handles, then a recommendation ([naming.md](naming.md)).
3. **Directions.** Two or three that differ in idea, not only in colour. For each: the idea in a line, colour, type,
   icon idea, picture style, one sample headline, and one key screen or poster drawn in it.
4. **Voice.** How it speaks, with one real sentence it would say and one it would not.
5. **Fit.** Readable in both modes, in every locale's script, and at icon size.

Show directions as pictures side by side, not as descriptions. The user picks one, or names parts to combine. When running
through, you pick: draw the same key screen in each, and keep the one that could belong to no other product, is clearest at
icon size, and holds up in dark mode. If the brief already sets the style, draw one direction and vary the idea inside it.

**No style given.** Do not fall back to a neutral template. Take the look from the product's own moment: the place, light,
materials and objects around the person when they need it. Write that as one scene in a sentence, then check it against
the category's leading products: if theirs would fit it too, choose again. Record the
choice and the reasons in `docs/brand.md`. Production of the icon, tokens and assets belongs to the build
([brand.md](../../../shared/brand.md)).
