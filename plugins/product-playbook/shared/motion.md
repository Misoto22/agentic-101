# Form, icons and motion

Interfaces made by AI tend to be still and full of text. These are starting points, not a layout: leave one out when the product
is better without it.

## The content's own form

Ask what the content is by nature, and try that form before a list or cards.

| The content is | Try |
|---|---|
| Places | A map, open on the first screen |
| A day, a year, a process | A timeline, dial, calendar or steps |
| Things known by sight | Large pictures, or one scene that holds them |
| Amounts | Position, length or size on one scale |
| A body, room, machine or object | A drawing or 3D model with parts to touch |

## What people need from it

- The first screen says what this is and starts the main job, also on a phone: one or two things to do, the rest on good defaults.
- That screen shows the finished result, not an empty start: the packed case, the filled page. The strongest picture and what it
  answers to are visible together on a phone. Extra options wait until they are needed, and no half of a desktop page stays empty.
- A choice and its result are seen together. Check at 1440 x 900 and 375 x 667.
- Search takes the words people have: the name on the packet, two facts at once, a spelling mistake.
- The result says why, and helps them choose. Say honestly what is not known.
- Hard limits (allergy, diet, budget, mobility, age) sit next to the main control, and every result respects them.
- A button does what it says at once. Unchosen things look ready, not disabled. Marks in a picture carry their names.
- Few words: remove a text, or draw it, or give it an icon and a short label, or keep one short sentence, in that order.

## Icons

- Use them freely for actions, categories and states, with a short label unless everyone knows the sign.
- One set per product. The user's own choice wins; otherwise SF Symbols on Apple platforms, Material Symbols on Android, and Remix Icon,
  Phosphor or Lucide on the web. Check the licence of the version used.
- Draw a missing one on the same grid. No emoji and no generated pictures as interface icons. Company marks come from the company.
- One map from meaning to icon (`brand/icons/`), and a name for screen readers on an icon that stands alone.

## Use what the platform gives

- **iOS, iPadOS, macOS: Liquid Glass first** (iOS 26 and later). Build with the system's own bars, tabs, sheets, menus and search, which
  have it already. For your own floating controls use `glassEffect`, `GlassEffectContainer` for several together, `glassEffectID` to let
  them join and part, and `.buttonStyle(.glass)`. Glass is for the controls above the content: let pictures, maps and colour
  run to the edges beneath it, never put glass on glass, and do not paint your own bar behind it. Give older systems a plain
  material, and check Reduce Transparency, Increase Contrast and text over a bright picture. The icon is layered, made in Icon Composer.
- **Android:** Material 3 Expressive, its shapes, colour from the wallpaper and motion.
- **Web:** View Transitions, CSS and Motion. Do not copy Apple's glass onto a website as decoration.

## Motion

Things move from their old state to the new one: a detail grows from what was tapped, items travel to their places, numbers roll, sheets
and maps follow the finger. Page changes too (`@view-transition { navigation: auto; }` on the web).

- If something in the subject moves by itself (petals, steam, tide, a needle), let it move, made from the product's own artwork and in its
  own way. Keep it off text and controls, stopped off screen. Leave it out of work tools and grave subjects.
- One set of durations and springs in `brand/tokens.json`. Start: 120 to 200 ms for small changes, 250 to 400 ms for things that travel.
- The platform first: SwiftUI springs, `matchedGeometryEffect`, zoom transitions, `contentTransition`, symbol effects, haptics; Compose shared
  elements. A shader, Rive or Lottie only for what these cannot draw.

- [ ] Smooth on a real device in a release build. No device: say it was not measured. Animate transform and opacity.
- [ ] It can be interrupted: tap twice, reverse halfway, press Next five times fast; words and picture stay in step.
- [ ] Reduced motion gets a short fade, also for movement started by code (`scrollIntoView`, canvas, WebGL).
- [ ] You watched a recording of the main journey, frame by frame where it looked wrong.
