# How much to ask

The aim is a better product with less of the user's time. Choose the mode from what they gave, and say which one it is.

## First, what only they know

Before the scope, in both modes, ask about the need in one short round. A one-line request names a product, not the
trouble behind it, and a design made from the line alone suits everyone and helps no one. At most three questions, each
with a few concrete answers to pick from and room for their own:

1. **The last time it went wrong.** What happened, and who minded? Not "what features do you want?".
2. **Who opens it, when and where,** and what they do about it today.
3. **What they would be glad to look at.** Two or three real products that differ in kind, shown as pictures where you can.
   Ask which is closest and what puts them off.

Skip what they have already said. If an answer stays general ("make it fair"), ask once for an example. Then say the need back in
two sentences: for whom, in which moment, and what must be different afterwards. Everything later is tested against it: if
a feature or a screen would fit another need just as well, change it. They can wave the questions away ("you decide"), and where nobody can
answer, as in an automated run, go on, and put "need not confirmed" first in the result.

## Then the mode

**Run through:** they asked for the product, however rough the idea, or said to get on with it. Once the need is clear,
the scope, name, look, search work and words are yours to decide, at the same quality as from a full brief. Do not stop at gates. At each
one, take your own recommendation, record it, and continue to the furthest point that can be undone: designed key
screens, a prototype, or a working build on this computer.

**Step by step:** they are asking whether to do it, or want to think it through together. Stop at each gate.

In **run through**:

- Fill a gap with the most sensible choice, and write it in `docs/assumptions.md`: what was assumed, why, and what
  changes if it is wrong. Do not ask again after the first round unless an answer would give a different product.
- Prior art is still checked. If it says stop, put that first in the result, and continue with the gap that is most worth
  filling: a request to build is a decision to build. If they only asked whether it is worth making, stop there.
- Choose a working name that passed screening. Nothing that is costly to rename is created with it.
- Check the tools with **product-setup** before the first step that needs them, and use its fallbacks.
- Do the "Look at it" rounds in [visuals.md](visuals.md) yourself. The user should see the third version, not the first.
- Read what the current step needs, not every reference first. Order: screens and artwork first, then the
  checks, then what `check_ready.py` still finds missing. Documents are short tables of real findings, not essays.
- Work around a blocked step and collect everything that needs the user into one list at the end.

**Always wait for the user,** in both modes: spending, buying a domain, creating accounts, agreeing to terms, publishing,
deploying to a public address, applying infrastructure, submitting to a store, merging to a protected branch, messages to
people, deleting what they made. A plan they approved that names the step covers it.

Finish with: what to open, five or so choices they may want to change, what is unfinished, and the one list for them.
