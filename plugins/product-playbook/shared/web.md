# Web

## Stack

Default: Next.js, React, TypeScript, Tailwind and next-intl, deployed to Cloudflare Workers through OpenNext.

| Case | Use instead |
|---|---|
| A landing page of a few static pages | Plain HTML, or a Next.js static export, as Workers static assets |
| A design system or docs site in React | Next.js static export |
| A canvas, WebGL or WebAssembly experience | Vite, with crawlable pages prerendered at build time |
| Developer docs written in Markdown | MkDocs Material |
| Someone prefers Vercel, or the site already runs there | Next.js on Vercel, with DNS still in Cloudflare |

If the user's preferences name a design system, use it when the product has no look of its own.

## Pages

- [ ] Home: what it is, who it is for, a real picture of the product, one main action.
- [ ] The home page is designed, not assembled: a strong first screen with the product moving or in use, sections of
      different weight and layout that tell one story in order, real screens rather than icon grids, and a closing scene
      from the product's own world. Look at five of the best current sites first (**look-before-build**). A page of
      equal cards with a heading and two lines each is a draft.
- [ ] The navigation bar and footer get the same care as the first screen.
- [ ] Privacy and terms, naming the data the product really collects.
- [ ] Support, with a working address.
- [ ] About: who makes it and how to reach them; method and data sources too, if the product makes factual claims.
- [ ] 404 page that returns status 404.
- [ ] Apps: store badge once the listing is live. Before that, say it is coming, with no dead link.

## Build

- [ ] Main text is in the HTML without JavaScript.
- [ ] Locale routing with a stable URL per language.
- [ ] Movement between states and pages, and one icon set ([motion.md](motion.md)).
- [ ] Live data from others: cached at the edge within their rate limit, with its time shown, the last good value kept when
      the source fails, and a stated rule for when two sources disagree. Mark facts you could not open at the source.
- [ ] A page that depends on today's date is chosen at request time or rebuilt on a schedule, in the audience's time zone.
      Open every kind of page as if on four dates across the year, and read each heading and label as that day's visitor.
      Check it on the last and first day of a month, and that no cache or ETag keeps yesterday's page.
- [ ] Pictures chosen by theme or width: load each one, in dark mode too. No page scrolls sideways at 320 and 375 px: compare
      `document.documentElement.scrollWidth` with the window in a real browser.
- [ ] On Workers: no promise, stream or request object kept between requests; watch CPU time; visitors share the server's
      address, so an upstream limit counts all of them together.
- [ ] Light and dark; keyboard and screen reader; reduced motion; 375 px wide without sideways scrolling.
- [ ] Images sized and in a modern format; fonts self-hosted and subset.
- [ ] Security headers: CSP, HSTS, `nosniff`, referrer policy. Set `connect-src`: without it Lighthouse cannot read `robots.txt`.
- [ ] Forms have a rate limit and Turnstile.
- [ ] `workers_dev` off unless a smoke test uses it, so no second public copy of the site exists.
- [ ] Lighthouse in CI: accessibility at least 0.95; SEO and best practices at least 0.9; performance warns under 0.9.
