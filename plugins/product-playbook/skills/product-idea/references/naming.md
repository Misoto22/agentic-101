# Naming

Start this once the scope is agreed, without waiting to be asked. It ends with one name, its domain, and the user's yes.

## Walk through it

1. **Brief.** Read back in two lines who it is for and what it should feel like. Ask only what is missing: languages it
   must work in, words to avoid, and whether the domain must be a certain ending.
2. **Candidates.** Eight to twelve across different kinds: a real word, a changed word, a compound, a word from
   Chinese, Japanese or another language, an invented one. Give each a one-line reason. Drop weak ones yourself.
3. **First screen.** Run the script on all of them and show a short table, best first:

   ```bash
   python3 scripts/check_name.py <name> <name> ... --tld com,app,io --country au,us,cn
   ```

   It asks the domain registries (RDAP), the App Store, GitHub, npm, PyPI, crates.io and Homebrew. Pick the endings and
   the store countries for this product.
4. **Same-name products.** For the best three or four, search the web for `"<name>" app`, `"<name>" software` and
   `"<name>"` with the category. Look at Google Play and Product Hunt too. For each hit: what it is, whether it is
   alive, and how close it is to ours. Cite links.
5. **Trademark screen.** Search exact and similar-sounding names in the launch countries: IP Australia, USPTO, WIPO
   Global Brand Database, and CNIPA for China. Look at software and the product's own class. If a site blocks
   automated use, give the user the link. This is a screen, not legal advice; suggest a lawyer if money rides on the name.
6. **Handles.** Open the profile pages on X, Instagram, Xiaohongshu and others that matter. A missing page does not
   prove that a handle is free: it may be suspended or reserved.
7. **Ear and eye.** Say it, spell it from hearing, read it in lower case, search it. Check its meaning and sound in
   English, Chinese and Japanese. Is it hopeless to search for because it is a common word?
8. **Recommend.** One name and a runner-up, with the reasons and the known risks. The user chooses.
9. **Secure it.** Give the user the chosen domain and its registry result, and let them check the final price and buy it.
   Then reserve the handles, the GitHub organisation and any package name. Screen again just before buying.
10. **Record** the name in `product.json`, and the reasons and rejected names in `docs/brand.md`.

## Reading the results

| Result | Means |
|---|---|
| `taken` | A record exists. Open it: a dead project matters less than a live product in our category |
| `similar` | A store app has the name inside a longer one. Often as serious as `taken` |
| `no record` | Nothing found there. A domain may still be reserved or sold at a premium |
| `unknown` | Not answered. Say so, and check by hand; never report it as free |

What rules a name out:

- A live product of the same or a similar name in the same category, or a matching trademark in it.
- No workable domain: not the bare name on a suitable ending, nor one clean variant such as `get<name>.com`.
- A bad meaning in a launch language, or people cannot spell it after hearing it.

A taken `.com` alone does not rule a name out. Look at who uses it.

## Privacy

The candidates go to public services. Do not send the idea, the user's name or the scope with them. Do not type candidates
into registrar search boxes one after another; use the registries' own answer, and go to a registrar only to buy.
