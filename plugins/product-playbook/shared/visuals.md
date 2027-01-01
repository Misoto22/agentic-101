# Pictures, maps and models

Show more, write less. This page says what you can use and what usually goes wrong. It does not say what the product should look
like: that comes from its subject, its users and the brief, and two products made with these skills should not look related.

## What to reach for

Use as many of these as help, and combine them. A screen with none of them is probably a page of text.

| To show | Use |
|---|---|
| Actions, categories, states | Icons, one set ([motion.md](motion.md)) |
| Places | A real map that moves and zooms: MapKit, MapLibre, or a coast and roads drawn from open data |
| Amounts, change, time | A chart, scale, dial or timeline, drawn from real data |
| Mood, a scene, a character, many small items, the app icon | Image generation |
| An object to turn, open or see from all sides; a room; changing light | A 3D model: Blender for pictures, RealityKit or three.js when people move it |
| The real thing, when people must recognise or choose it | A licensed photograph with its credit |
| Weather, light, something alive | Code or a shader, then a 3D loop, then generated video |

Data, dates, prices, maps and interface icons are never generated pictures.

## Choosing a look

- **Any style is open:** photographic, flat, painted, 3D, typographic, nearly plain. Choose the one that suits this subject. Things
  people know from daily life (food, a room, clothes) often work best looking real; a story, a place or a feeling can be drawn.
- Try two or three clearly different directions on the main screen before choosing. Write the choice and its reason in one paragraph.
- **The picture can be the interface:** an open fridge whose food you tap, a clothes line, a case that fills. Better than a poster above a form.
- It belongs to this product: the real place, people, plants, objects and words. Swap test: with another name on it, would it still fit?
- The idea never hides what it explains: if a clock is being taught, its hands read as easily as on a plain one. Measure the contrast of
  words that sit on a picture, at phone width and in both modes, or give them a quiet area.
- One direction all the way through, icon to last page. A dark mode is designed, not dimmed.

## Pictures that do not look generated

What gives them away in any style: the same detail everywhere, glow and gloss without a reason, a perfect centred view where nothing
happens, twenty colours. So give each picture an idea (someone does something), one subject, calm areas, light from one side and
a small palette. Name the medium the way a photographer or illustrator would. Ask: would someone sign this?

- Make three different candidates of the main picture and pick one as the master. Make the others from it as the reference image.
- Keep one style text in `brand/art/prompts.json`; each prompt adds its subject. Things named in the style text turn up in every picture,
  so it says how, never what. Give each item its own true colours.
- Many small items: sheets of six on a plain ground, cut apart in code. All items get a picture, or none.
- Check facts at full size: anatomy, counts, season, how the thing works, no false text. A picture agrees with the words beside it.
- A drawing people compare with a real thing (a leaf, a bird, a part) has a photograph beside it.
- Redo a weak one twice at most, then change the idea. Keep prompt, model, source and date.

`shared/scripts/make_asset.py` uses whichever generator the user has ([product-setup](../skills/product-setup/SKILL.md)) and logs prompt, model and cost:

```bash
python3 <plugin>/shared/scripts/make_asset.py image "<style> <subject>" --ref brand/art/master.png --aspect 4:3 \
  --out brand/art/empty.png --log brand/art/provenance.json
```

A paid one runs only with `--max-usd`: `--dry-run` gives the price; ask once for the whole set. If a generator fails twice, use the
next one, a 3D render, public domain originals (museums, Biodiversity Heritage Library) or code.

## 3D

Blender runs from a script kept in the repository: `blender --background --python brand/art/<name>.py -- --out <dir>`.

- Light makes it: a large soft key, a weak fill, a rim, or a sky. Bevel edges, vary roughness, use real sizes and a 50 to 85 mm camera.
- One scene, many cameras: icon, header, store picture, single objects on transparency; day and night are two light setups.
- A render can also be the reference for image generation, which keeps the shapes and changes the finish.
- Live models: USDZ on Apple platforms, GLB on the web. Check size, memory and frame rate, and give a still for reduced motion.

## Look at it

1. Run it with real content. Take screenshots in light, dark, phone and desktop, and record the main journey.
2. Ask first: does a stranger see what this is and what to do? Is anything still said that could be shown? Would someone send it to a friend?
3. Write the five weakest things, worst first, fix them, and look again: two or three rounds.
4. For key screens, a fresh subagent (or you, from the brief alone) says what looks generic or unfinished. Report what is still weak.
