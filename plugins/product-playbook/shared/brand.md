# Brand production

The direction was chosen with **product-idea** and is in `docs/brand.md`. This is the build work.

Done when one source generates every asset and no surface has its own copy of a value.

## Tokens

- [ ] One token source (`brand/tokens.json`) with light and dark values for every colour.
- [ ] Roles, not colour names: canvas, surface, text, secondary text, line, accent, success, warning, danger.
- [ ] Type, spacing, radius and motion in the same file. Fonts licensed for web and app embedding.
- [ ] Generated outputs: CSS variables, Swift, Kotlin if there is an Android app. CI fails when they drift, and when
      a view uses a raw value instead of a token.
- [ ] Text contrast meets WCAG AA in both modes.

## Icon

- [ ] One master drawing in vector or layers, readable at 16 px and in one colour.
- [ ] iOS: an Icon Composer `.icon` file; check light, dark, clear and tinted.
- [ ] Android: adaptive foreground, background and monochrome layers.
- [ ] Web: `icon.svg`, `favicon.ico`, 180 px Apple touch icon, 192 and 512 px, and a maskable icon.
- [ ] Square avatar for social accounts and mail.

## Assets

- [ ] Wordmark, and mark plus wordmark, in light and dark.
- [ ] Share image, 1200 x 630, readable as a small thumbnail. Per-page images for pages people share.
- [ ] README hero in light and dark if the repository is public.
- [ ] Social headers, drawn when the account is opened.
- [ ] Store screenshots and Play feature graphic (apps).

## Voice

- [ ] Tagline, one-sentence description, 150-character bio and one-paragraph description, all agreeing.
- [ ] Each locale written for its readers rather than translated word for word.
- [ ] Record where every font, photo, dataset and logo comes from, with its licence.

How to make the icon master, illustrations, 3D and video: [visuals.md](visuals.md). Interface icons and movement:
[motion.md](motion.md).
