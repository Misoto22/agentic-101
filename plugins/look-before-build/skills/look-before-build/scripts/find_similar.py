#!/usr/bin/env python3
"""Search the App Store and GitHub for products like ours. Read-only; needs no key.

Usage: find_similar.py "what it does" ["another wording" ...] [--country au,us] [--top 12] [--json]
Results are candidates by wording, not proof of a match: open them. Exit 0: searched. Exit 1: every search failed.
"""
import argparse
import json
import shutil
import subprocess
import sys
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "find-similar/1.0", "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=15) as r:
        return json.load(r)


def app_store(query, country):
    q = urllib.parse.urlencode({"term": query, "country": country, "entity": "software", "limit": 25})
    return [{
        "name": a["trackName"], "url": a["trackViewUrl"].split("?")[0], "country": country, "seller": a.get("sellerName", ""),
        "rating": round(a.get("averageUserRating") or 0, 1), "ratings": a.get("userRatingCount") or 0,
        "price": a.get("formattedPrice", "?"), "updated": a.get("currentVersionReleaseDate", "")[:10], "id": a["trackId"], "rank": n,
    } for n, a in enumerate(get(f"https://itunes.apple.com/search?{q}").get("results", []), 1)]


def github_search(q):
    """Through the signed-in gh command when there is one: the public limit is ten searches a minute."""
    if shutil.which("gh"):
        r = subprocess.run(["gh", "api", f"search/repositories?{q}"], capture_output=True, text=True, timeout=30)
        if r.returncode == 0:
            return json.loads(r.stdout)
    return get(f"https://api.github.com/search/repositories?{q}")


def github(query):
    q = urllib.parse.urlencode({"q": f'"{query}" in:name,description,topics', "per_page": 15})
    return [{
        "name": r["full_name"], "url": r["html_url"], "stars": r["stargazers_count"], "updated": (r["pushed_at"] or "")[:10],
        "licence": (r.get("license") or {}).get("spdx_id") or "none", "archived": r["archived"], "about": (r["description"] or "")[:80], "rank": n,
    } for n, r in enumerate(github_search(q).get("items", []), 1)]


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("query", nargs="+")
    ap.add_argument("--country", default="au,us", help="App Store countries, comma separated")
    ap.add_argument("--top", type=int, default=12)
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()
    jobs = [("App Store " + c, app_store, (q, c)) for q in a.query for c in a.country.lower().split(",")]
    jobs += [("GitHub", github, (q,)) for q in a.query]
    apps, repos, failed = {}, {}, []
    with ThreadPoolExecutor(4) as ex:
        for (label, fn, args), fut in [(j, ex.submit(j[1], *j[2])) for j in jobs]:
            try:
                rows = fut.result()
            except Exception as e:  # network, rate limit or changed format: report it, keep the rest
                failed.append(f"{label} \"{args[0]}\": {e}")
                continue
            for r in rows:
                store, key = (apps, r["id"]) if fn is app_store else (repos, r["name"])
                old = store.get(key)
                if fn is app_store and old:
                    best = min(old["rank"], r["rank"])
                    r = dict(max(old, r, key=lambda x: x["ratings"]), rank=best)
                store[key] = r
    apps = sorted(apps.values(), key=lambda r: (r["rank"], -r["ratings"]))
    repos = sorted(repos.values(), key=lambda r: (r["rank"], -r["stars"]))
    if a.json:
        print(json.dumps({"apps": apps[:a.top], "repos": repos[:a.top], "failed": failed}, ensure_ascii=False, indent=1))
    else:
        print(f"App Store: {len(apps)} found, closest wording first; rating, number of ratings, country")
        for r in apps[:a.top]:
            print(f"  {r['rating']:<4}{r['ratings']:>8} {r['country']} {r['price']:<8}{r['updated']} {r['name'][:52]}  https://apps.apple.com/{r['country']}/app/id{r['id']}")
        print(f"GitHub: {len(repos)} found, closest wording first; stars, licence, last push")
        for r in repos[:a.top]:
            print(f"  {r['stars']:>7} {r['licence']:<13}{r['updated']} {'ARCHIVED ' if r['archived'] else ''}{r['name']}  {r['about']}")
        print("Not covered: Google Play, the web, Product Hunt, social platforms.")
        for f in failed:
            print("FAILED", f)
    return int(len(failed) == len(jobs))


if __name__ == "__main__":
    sys.exit(main())
