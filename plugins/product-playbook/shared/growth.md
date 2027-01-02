# Growth: search, AI answers, stores, social

Four names for being found: **SEO** is search engines, **GEO** and **AEO** are answers written by AI, **ASO** is search
inside the app stores. They share one source: `brand/copy/<locale>.json` holds the name, the one-sentence description, the
claims and the questions people ask. Site, stores, `llms.txt` and profiles are generated from it or checked against it.

## First: what people search for

- [ ] Write ten to twenty phrases, in each language, that someone with the problem would type or ask. Sources: reviews of
      similar products (from `docs/alternatives.md`), autocomplete, forum titles. Without a tool that has search volumes, say so and rank by judgement; never invent a number.
      Beside each phrase write where it was seen (a suggestion, a forum title, a review) and the date: a list from memory is a guess, not research.
- [ ] Look at what each phrase returns now, and choose the few this product can honestly win.
- [ ] Give each chosen phrase one page or one store field, in `docs/growth.md`. A phrase with no page is a page to write.
- [ ] Then choose pages by kind of product, only where there is something real to say: features, pricing, use cases, a fair
      comparison that names where others are better, documentation, changelog, customer stories with permission. A free
      tool or a course may need few of them.

## On the site (SEO)

- [ ] Unique title and description per page; one canonical URL per page.
- [ ] `robots.txt` naming the sitemap; `sitemap.xml` listing only canonical pages that may be indexed.
- [ ] `hreflang` for every locale plus `x-default`, on every localized page.
- [ ] Open Graph and Twitter card tags, with a share image that loads.
- [ ] JSON-LD that matches visible content: `Organization` and `WebSite` on the home page, then what fits
      (`MobileApplication`, `BreadcrumbList`, `Dataset`, `Article`). List public profiles in `sameAs`. Google stopped
      showing FAQ results in May 2026, so `FAQPage` earns nothing there.
      Test the markup on a page of each type with Google's [Rich Results Test](https://search.google.com/test/rich-results)
      or the [schema.org validator](https://validator.schema.org/): valid JSON can still be wrong markup.
- [ ] One H1 per page that says what the page is about, then H2 and H3 in order, without skipping a level.
- [ ] Alt text on every picture that says what it shows; empty (`alt=""`) when it is only decoration.
- [ ] Every page is linked from another page, in words that say where the link goes, not "click here". Related pages link to each
      other, and deep pages show their breadcrumbs.
- [ ] A page that moves answers 301 or 308 to its closest new address, in one step. Links on the site and the sitemap then use the
      new address. Without a real replacement it answers 404 or 410, not the home page.
- [ ] Manifest, theme colours and icons.
- [ ] Previews, search results and thin generated pages kept out of the index.

## For AI answers (GEO, AEO)

An answer engine quotes a page it can fetch, understand and trust.

- [ ] Each page answers one real question in its first two sentences, in words that make sense when quoted alone. Then
      figures, dates, method and sources. A page of questions and answers is worth having for readers.
- [ ] A recommendation carries its risk where it is made: closures, bad weather, sold-out dates, allergens. If the risk is likely in
      the chosen month or place, do not rank it first. Test the top pick for every main choice, one by one.
- [ ] Keep the exceptions when shortening a fact ("on the right after the first bridge", not "on the right"). Check the ten most
      visible claims against the owner's own page or a second source.
- [ ] State how accurate the figures are and what they were compared with, on the page that shows them. Give the exact numbers
      by place or date that a reader would otherwise look up elsewhere.
- [ ] Facts only this product has: its data, a measurement, a comparison, how something is calculated.
- [ ] The same name and one-sentence description on the site, stores, GitHub and profiles.
- [ ] Decide the crawler policy with the user, and state it in `robots.txt`: open to everything (a portfolio), or search
      and assistant bots allowed and training bots refused (a data product). `OAI-SearchBot` decides whether ChatGPT search
      can show the site; `GPTBot` is training only. `Google-Extended` does not affect Google Search.
- [ ] A crawler reads only the group that names it, so repeat the shared rules in each named group.
- [ ] Check that the host's bot settings do not contradict `robots.txt`; a managed AI block can refuse real search bots.
- [ ] Google asks for nothing special for its AI answers: the page must be indexed and allowed a snippet
      ([guide](https://developers.google.com/search/docs/appearance/ai-features)). `nosnippet` keeps text out of them.
      Look for a forgotten `nosnippet`, `max-snippet` or `noindex`, in the page and in the `X-Robots-Tag` header.
      In Search Console, check in Settings that the site is included in Search generative AI features: without it, no page is shown there.
- [ ] No separate page for each wording of one question. Google counts pages made mainly to steer its rankings or AI answers as
      spam, and matches by meaning ([guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)).
- [ ] Articles and factual pages name who wrote or checked them, with a line on why they know and a link to their profile.
      Never invent an author or a credential.
- [ ] They show when they were published and last changed, the same as `datePublished` and `dateModified`. The date moves only when
      the content does.
- [ ] `/llms.txt`: what the product is, its main pages and facts. Cheap and useful to agents; Google says it changes
      nothing in Search. Do not promise more.
- [ ] After launch, ask three assistants the chosen phrases once a month. Record who is named and which page is cited.
      For Google, read the generative AI report in Search Console, if the property has one yet, instead of guessing.

## On other sites

Search and answer engines also weigh what others say. This takes months, and nothing here guarantees a ranking.

- [ ] List the few places where the audience already looks: directories of the field, communities, newsletters, partners. Offer
      each something useful, such as the data or a guide. The user approves and sends it.
- [ ] Ask real users for honest reviews. Never buy links or reviews, trade them, or reward a good one.
- [ ] Every few months, look in Search Console for links from other sites that reach a 404 here. Redirect the old
      address, or ask the site to correct it.

## In the stores (ASO)

Text is matched; downloads, ratings and reviews also count
([Apple](https://developer.apple.com/app-store/search/), [Google](https://support.google.com/googleplay/android-developer/answer/4448378)).

- [ ] **Apple text:** name 30, subtitle 30, keywords 100 characters. The strongest phrase goes in the name or subtitle.
      Keywords: commas with no spaces, no word already in the name, subtitle or category, no plurals, no "app", no rival's
      name. Promotional text (170) does not affect ranking.
- [ ] **Google text:** title 30, short description 80, full description 4,000 characters. There is no keyword field: the
      description is read, so use the phrases in normal sentences, without repeating them.
- [ ] **Primary category** chosen on purpose: Apple matches on it.
- [ ] **First three screenshots** show the main job without scrolling, each with one short line. They can appear in the
      search results. Up to 10 on Apple, 2 to 8 on a phone on Google. Real screens, in each language.
- [ ] **Preview video** only if movement explains the product better than a still: up to 30 seconds on Apple.
- [ ] **Every locale** written for that market, not translated word by word: people search for different words.
- [ ] Run `python3 <plugin>/shared/scripts/check_listing.py --apple <dir> --google <dir>`.
- [ ] Ask for a rating after a success, with the system prompt, never at first launch. Answer reviews.
- [ ] After launch: Apple's product page optimization tests up to three versions of icon and screenshots; custom product
      pages can be tied to keywords. Change one thing at a time, and only with enough visitors to tell.

## Featured by Apple

Apple's editors choose what the App Store features, and any developer can nominate an app, free, in App Store Connect under
Featuring > Nominations ([how](https://developer.apple.com/help/app-store-connect/manage-featuring-nominations/nominate-your-app-for-featuring/),
[what they look for](https://developer.apple.com/app-store/getting-featured/)). A nomination is a request: most of the work is an
app worth showing, and nothing here promises a place or downloads.

- [ ] Plan it with the release date, not after it. Apple asks for at least three weeks, and suggests up to three months for
      wider consideration. If launch is closer than that, do not delay it: nominate the next real update.
- [ ] Choose the type that is true: a launch or pre-order, new content, or an enhancement. An app that is already out needs real
      news. Type and app cannot be changed after submitting.
- [ ] Draft it in `docs/growth.md`, from the facts in `brand/copy/`: a name (60 characters), a description (1,000) that says what is new,
      for whom and why now, and what makes the app or its team different (500). Concrete facts, no slogans, and only
      what the submitted build does.
- [ ] Platforms, countries and languages match what really ships. Attach the In-App Event if there is one.
- [ ] Up to five links: a short video, real screenshots, a public TestFlight link. Open each one signed out.
- [ ] Before it goes in, the listing and the first minute of the app are ready for an editor: screenshots, accessibility, every
      language, no crash.
- [ ] The user reads and submits it. A CSV import is submitted at once, without a draft, so create a single one by hand.
- [ ] Watch the mail of everyone with the Admin, App Manager or Marketing role: Apple may ask for artwork there.
- [ ] Nominate again for each significant update. Note the date, and compare App Store Browse with Search in App Analytics
      before crediting a rise to featuring.

## Consoles

- [ ] Both consoles belong to the account the user reads every day. Ask which one; a site under a second account is forgotten.
- [ ] Google Search Console: a Domain property, verified by a DNS TXT record kept in OpenTofu.
- [ ] Submit the sitemap there, and inspect the home page.
- [ ] Bing Webmaster Tools: its index also serves other assistants. Its import does not read a Google Domain
      property, so add the site by hand. Verify it with DNS, or with `BingSiteAuth.xml` at the root when the home page redirects or DNS is
      out of reach; the file has to stay. Submit the sitemap.
- [ ] IndexNow: Cloudflare Crawler Hints, or a script after deploy. Choose one.
- [ ] Core Web Vitals from real visitors are good, not only in Lighthouse ([observability.md](observability.md)).
- [ ] Analytics without cookies (such as Umami or Cloudflare Web Analytics), named in the privacy policy.
- [ ] If Chinese search matters, look up the current Baidu requirements first.
- [ ] Server or CDN logs show that the crawlers you allow arrive and get 200 (on Cloudflare: AI Crawl Control). Count by status code and path: probes for secret files are in there too. Anyone can use a crawler's name: confirm it
      by the address ranges or reverse DNS its owner publishes. A request you send with that name does not prove access.

### Read the consoles

For an audit, and every month after launch. Only look. Use a Search Console server when the session has one (product-setup connects
it); otherwise, and for Bing, the browser where the user is signed in.

1. Open `https://search.google.com/search-console/sitemaps?resource_id=sc-domain:<domain>`. "You don't have access" is about one
   account: try the others (`/u/1/`, `/u/2/` after the host), and a property by address (`https://<domain>/`), before you say it is not there.
2. Note when the sitemap was last read and with how many pages, and who owns the property (Settings, Users and permissions).
3. Pages: indexed and not indexed, with the reasons. Look at the date of the report: it runs days behind, and a new site shows nothing yet.
   Before you report pages as not indexed, inspect two or three of them with URL inspection, which is newer. Do not request indexing.
4. Performance: clicks, impressions, place, the top queries and pages. Put them in `docs/growth.md` with the date, and replace guesses there.
5. In Bing, look at the list of sites first (`https://www.bing.com/webmasters/home`), then open
   `https://www.bing.com/webmasters/sitemaps?siteUrl=https://<domain>/`. Note the same facts.
6. Not there, or there but not verified, is a finding: **Missing**, with the next step. No signed-in browser: ask the user to sign in, once, and go on
   with the rest meanwhile.

Adding a site, an owner or a sitemap changes the account. Do it when the user asked for it, and check it afterwards.

### Links chosen from real queries

Once there are some weeks of data. A handful of impressions proves nothing: wait.

1. Take the queries where a page stands between place 4 and 20 and is already shown. Those are close enough to gain.
2. Search the other pages for sentences that speak of that subject and do not link to it.
3. Link from words already in the sentence, where a reader would want to go on. Three to five new links on a page is plenty; most need
   none. Never add a sentence only to hold a link.
4. Show the user the list (page, sentence, target, query) before changing anything, and make it one commit, so it can be undone.
5. Write down the place and clicks of each query, and compare after four weeks. Other things change too, so call it a sign, not proof.

The idea comes from practitioners who describe their own sites ([one account](https://x.com/sven_ai/status/2139186644691599468)); no controlled
test is behind the numbers.

## Social and launch

- [ ] Reserve the handles; sign up with the product's `social@` address; use an authenticator app, not SMS.
- [ ] Same avatar, name, bio and link everywhere. Add each profile to `product.json`.
- [ ] Launch post: one line on what it does, a short video or picture, the link.
- [ ] Choose channels by audience: X, Xiaohongshu, Reddit, Hacker News, Product Hunt. Follow each one's rules.
- [ ] The user approves each post before it goes out.
- [ ] After two weeks: read queries, indexing and store search terms; fix the pages with views and no clicks.
