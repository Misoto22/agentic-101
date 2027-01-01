# Design and prototype

## Design

1. **Words first.** Name the main things and actions, and start `docs/glossary.md`.
2. **References.** Collect good interfaces to learn from (the interfaces part of **look-before-build**). Let the user react to them, or
   when running through, write what you take from each. A style in the brief decides the look; references then serve layout and flow.
3. **Flow.** The main job from first open to done, in as few steps as possible. Start from the borrow and avoid
   lists in `docs/alternatives.md`. Mark where it can fail.
4. **Form of the main content.** Map, timeline, pictures, scale or drawing, before any layout
   ([motion.md](../../../shared/motion.md)). Sketch the main screen in two forms and keep the one that answers fastest.
5. **Screen list.** Every screen with its one purpose. Cut any that do not serve the first version.
6. **Key screens.** Three to five, in the chosen direction, with real content and real lengths of text, never lorem
   ipsum. Include the first open and one bad day: empty, offline or refused permission. If
   the user asked for certain screens, draw those and list the others as not drawn.
7. **Tokens.** Move the values used into `brand/tokens.json` by role, motion included. From here on, screens use roles only.
8. **Platform.** Draw for the first platform's own conventions. Note what changes on the others; do not draw them yet.
9. **Check.** Largest text size, dark mode, longest locale, one hand or keyboard, contrast.

For a Service or Package, design the interface instead: write the five calls or commands a user makes most, with real
input and output, and judge how they read.

**Fewer words, more to see, and movement.** For each key screen write what is drawn instead of said, which icons it uses,
and how it changes to the next one ([motion.md](../../../shared/motion.md)). A clickable prototype has these movements.

**Artwork and review.** Plan the pictures with the screens, and look at it in rounds before showing anything
([visuals.md](../../../shared/visuals.md)).

**Gate:** the user can look at the key screens and say, unprompted, what the product does and what to tap first.

## Prototype

Build the least that answers the riskiest assumption from `docs/scope.md`.

| The risk is | Prototype |
|---|---|
| People will not understand or want it | Clickable screens |
| The data is missing, wrong or not allowed | A script on the real source, with its licence read |
| It is too slow, or the device cannot do it | A small native spike on a real device |
| The model or algorithm is not good enough | A small evaluation on real examples, with the bar set beforehand |
| It feels wrong in the hand | One real screen with real motion |

- Write the question and the passing result before building.
- Keep it in `prototype/` or on its own branch. It is evidence, not a foundation: production code starts clean, and only
  tokens, copy, test data and lessons carry over.
- Let the user use it. If others test it, they invite them.
- Record what was tried, what happened and what it changes.

**Gate:** go, change the scope, or stop. Stopping here is a good result. Say plainly when the evidence points that way.
