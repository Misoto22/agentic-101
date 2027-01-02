---
name: product-audit
description: Audit an existing product or repository, read-only - find facts defined twice (colours, fonts, icons, copy, prices, rules), what is missing before going public or pushing growth (SEO, stores, privacy, performance measurement, infrastructure), and whether it still does its job. Use whenever the user asks what a project lacks, whether it is ready, or whether values are duplicated or out of step between web, app and server - 审计这个项目, 检查一下这个项目, 看看还缺什么, 上线前还缺什么, 有没有重复定义, 是不是各写了一份, audit this project, launch checklist, what am I missing. Its checklists and scanners cover more than a quick read of the code. Not for a review of a diff or commits, a security-only review, one failing check, or fixing one known bug.
---

# Product audit

> Trial version. In an early test it did no better than an audit without the skill. Say so once, in the report.

Find where the project breaks the single-source rule and what it is missing for its surfaces. The audit is read-only:
no edits, deploys, console changes or issues until the user picks what to fix.

Script paths below are relative to this skill's folder. Use only the checklists that fit the project: [surfaces.md](../../shared/surfaces.md)
lists the kinds that need fewer.

When the user asks about one subject, such as SEO, do steps 1, 2 and 10 in full and the rest only for that subject; say in the
report what was left out. For SEO that means: in 3 to 5 the facts that search engines read (address, titles, descriptions, dates, the
one-line description); 6 and 7 in full; in 8 all of growth.md and the parts of web.md on pages, speed and privacy.

## Steps

1. **Read the project's own rules first:** `AGENTS.md`, README, decisions, the CI checks. Audit the current `main`; if
   the checkout is behind or on another branch, say so, and read `origin/main` instead.
2. **Fix the surfaces and stage:** web, app (which platforms), service, package; private tool, in development, or
   public. This decides which
   items apply.
3. **Map the owners.** For each row of [ssot.md](../../shared/ssot.md) that applies, find the file that owns the fact today. The
   default paths there are suggestions: a project whose colours live in `design/tokens.json` is correct. Judge
   whether there is one owner, not what it is called.
   Compare the design document with what is live. A document that describes an earlier look is a finding.
   So is a main screen that lists as text what is by nature a map, a timeline or a picture.
4. **Scan:** `python3 ../../shared/scripts/scan_ssot.py <repo>`. It lists candidates only. Open each one before reporting it:
   generated files, tests, third-party logos and historical documents are usually fine.
   It finds style values, addresses and ids, not rules or copy.
5. **Look for what the scan cannot see:** the same rule written in two languages, two components doing one job, two
   names for one thing, copy that differs between site, store and profiles, routes or journeys nothing measures, a policy that disagrees with the code.
6. **Check the live site,** if it has one: `python3 ../../shared/scripts/check_site.py https://<domain>`. Add `--ios` or
   `--android` only when there is such an app.
7. **Open the search consoles** of a public site, yourself, through a Search Console server or a browser where the user is signed in. Ownership records in DNS only
   show that someone began. Follow [Read the consoles](../../shared/growth.md#read-the-consoles): look only, change nothing.
   An SEO audit without this step is not finished.
8. **Walk the checklists** in `../../shared/`: [infra](../../shared/infra.md), [observability](../../shared/observability.md) and
   [brand](../../shared/brand.md) for all, then [web](../../shared/web.md) and [growth](../../shared/growth.md), [app](../../shared/app.md), [service](../../shared/service.md) or
   [package](../../shared/package.md) as they apply.
9. **Check the early decisions still hold:** does the product do the job in `docs/scope.md`, has scope crept, did the
   sign of success appear? A project without these files gets a short reconstruction, marked as inferred.
10. **Report.** For a large repository, give each area to a read-only subagent and check their findings yourself.

## What each item can be

| Result | Meaning |
|---|---|
| OK | Seen working; name the evidence |
| Violation | Two or more places own one fact. Give each place as `file:line`, and whether the values already differ |
| Unguarded | One owner today, but nothing fails when a copy appears |
| Missing | Applies to these surfaces and stage, and is not there. If the repository looks incomplete, ask where the rest is first |
| Defect | Plainly broken, though no fact is duplicated, such as an endpoint with fixed input |
| Not needed | Does not apply; one short reason |
| Not verified | Tried, and it needs a login, a device or the user: say what was tried. Never report this as missing. A page you could have opened is not in this group |

## Order of findings

1. Values that already disagree, and anything that blocks launch or review.
2. Copies that agree today but have no check.
3. Missing items for this stage.
4. Polish.

## Report

```text
<Project>: <surfaces, platforms, stage, commit audited>
Verdict: <one or two sentences>

| # | Result | Finding | Evidence | Fix | Size |

Owner map: <fact, owner file, guarded or not>
Search consoles (public site): Google <account, sitemap and its last read, indexed pages, clicks, top queries, date of the data>; Bing <the same>
Not verified: <item, what is needed to check it>
```

Size is S (under an hour), M (a day) or L (more). Small improvements that break nothing go in as **Missing**, last.

Then propose the smallest set of fixes that removes the most risk. A usual order is: name the owner, point every use
at it, add the check, delete the copies. Do not suggest a rewrite, or moving files only to match the default paths.
Several repositories are not a finding in themselves. They are when owned facts are copied between them or one change
needs pull requests in step; then compare the cost of merging with that of a checked copy.

After the user's go-ahead, run the fixes as workstreams ([workstreams.md](../product-build/references/workstreams.md)). Changing an owner and its
uses is one piece of work for one worker; only unrelated owners run in parallel.
