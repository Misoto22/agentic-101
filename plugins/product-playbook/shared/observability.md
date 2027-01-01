# Observability

Know that something is slow or broken, where, for whom and since which release, before a user says so. Instrument in
the first build wave: numbers added after a problem have nothing to compare with.

## Decide in architecture

- [ ] The three to five journeys that matter, such as launch to first useful screen, or search to result.
- [ ] A budget for each, as p50 and p95, on a named device and network. One file owns the budgets; code, tests and
      dashboards read it.
- [ ] One typed list of event and metric names, with units (`_ms`, `_bytes`), so every platform says the same thing.
- [ ] Fields on every event: surface, app version, platform, environment, outcome. Nothing personal.
- [ ] Where data goes, how long it stays and what it costs at ten times the use. Sample if needed, but keep every
      failure and slow request, and weight the counts by the sample rate.

## API and jobs

- [ ] One middleware times every route; no route opts in by hand. A test calls every route and fails if one records
      nothing.
- [ ] Record the route template, never the full URL: method, status, total ms, cache hit or miss, bytes, caller.
- [ ] Split the time: database, cache, each upstream service, with call counts. The total alone does not say what to fix.
- [ ] Outbound calls go through one measured wrapper with a timeout; a bare `fetch` fails the check.
- [ ] Jobs and queues: duration, items, outcome, age of the last success, backlog.
- [ ] Model calls: latency, time to first token, tokens, cost, model, outcome.
- [ ] A request id goes from client to server logs and appears in error reports.
- [ ] On Workers the clock moves only while waiting for I/O. Read CPU time from Cloudflare's own metrics.

## Apps

- [ ] Time the journeys with signposts (`OSSignposter`) or trace sections (Android), from the user's action to the
      moment the screen is useful.
- [ ] Field data: MetricKit on Apple platforms; Play Android vitals, plus JankStats where needed. Launch, hangs, hitches,
      memory, battery, crashes.
- [ ] Each API call from the client: route, total ms, status, retry, offline. Compare with the server's time to see
      the network's share.
- [ ] Failures and timeouts are recorded as well as successes, or the numbers look better than the product.
- [ ] Lab test for launch and scrolling on a real device, in a release build. Simulator numbers do not count.
- [ ] Uploads are batched, survive being offline, and never delay the interface.
- [ ] Crash reports are symbolicated for every release.

## Web

- [ ] Core Web Vitals from real visitors (LCP, INP, CLS) and TTFB, by page type and country.
- [ ] Server time by page type and cache state. Client errors with release and source maps.
- [ ] Bots, tests and your own checks are marked and left out of the figures.

## Use it

- [ ] One view per product: traffic, errors, p50 and p95 against budget, by route and by version.
- [ ] Alerts on what users feel: error rate, p95 over budget for a while, a stale job, an outside check failing. Each
      says where to look first. Recovery is reported too.
- [ ] CI guards what is stable: bundle size, query counts, lab launch time with a tolerance.
- [ ] After each release, compare with the one before.
- [ ] `docs/performance.md`: where each number lives, how to read it, and its traps.

## Privacy

- [ ] No tokens, addresses, message text, exact locations or raw ids in events or logs. Check the host's own request
      logs too, since they may keep full URLs.
- [ ] What is collected matches `docs/privacy-data.json`, the policy and the store forms.
- [ ] Performance data and product analytics are separate decisions. The second needs its own reason, and consent where
      the law asks for it.

A private tool needs only error alerts, job freshness and route timing.
