#!/usr/bin/env python3
"""Screen product names: domains, App Store, GitHub and package registries. Read-only; standard library only.

Usage: check_name.py NAME [NAME ...] [--tld app,com,...] [--country au,us,cn] [--json]
Each name is sent to public registries and search services. A clear result is a first screen: it does not prove that a
domain can be bought at the normal price, or that a name is free to use as a trademark.
"""

import argparse
import json
import re
import socket
import sys
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor

AGENT = "name-check/1.0"
TLDS = "com,app,dev,io,ai,co,org,net,pro"
TAKEN, SIMILAR, FREE, UNKNOWN = "taken", "similar", "no record", "unknown"


def get(url):
    """Return (status, parsed JSON or None); status 0 means no answer."""
    request = urllib.request.Request(url, headers={"User-Agent": AGENT, "Accept": "application/json, application/rdap+json"})
    try:
        with urllib.request.urlopen(request, timeout=20) as answer:
            body = answer.read(5_000_000)
            try:
                return answer.status, json.loads(body)
            except ValueError:
                return answer.status, None
    except urllib.error.HTTPError as error:
        return error.code, None
    except OSError:
        return 0, None


def rdap_servers():
    """Map each TLD to its registry's RDAP server, from IANA's list."""
    _, data = get("https://data.iana.org/rdap/dns.json")
    found = {}
    for tlds, urls in (data or {}).get("services", []):
        for tld in tlds:
            found[tld] = next((u for u in urls if u.startswith("https")), urls[0])
    return found


def domain(name, tld, servers):
    host = f"{name}.{tld}"
    if server := servers.get(tld):
        status, data = get(f"{server.rstrip('/')}/domain/{host}")
        if status == 200 and data:
            events = {e.get("eventAction"): e.get("eventDate", "")[:10] for e in data.get("events", [])}
            return host, TAKEN, f"registered {events.get('registration', '?')}, expires {events.get('expiration', '?')}"
        if status == 404:
            return host, FREE, "not in the registry; may still be reserved or premium"
        detail = f"registry answered {status or 'nothing'}"
    else:
        detail = "this TLD has no RDAP server"
    try:
        socket.getaddrinfo(host, 443)
        return host, TAKEN, f"it resolves ({detail})"
    except OSError:
        return host, UNKNOWN, f"{detail}; check at a registrar"


def app_store(name, country):
    query = urllib.parse.urlencode({"term": name, "country": country, "entity": "software", "limit": 50})
    status, data = get(f"https://itunes.apple.com/search?{query}")
    label = f"App Store {country}"
    if status != 200 or data is None:
        return label, UNKNOWN, f"search answered {status or 'nothing'}"
    want = re.sub(r"\W", "", name.lower())
    exact, near = [], []
    for app in data.get("results", []):
        title = app.get("trackName", "")
        lead = re.sub(r"\W", "", re.split(r"\s[-–—|]\s|[:：]", title)[0].lower())
        line = f"{title} by {app.get('sellerName', '?')} [{app.get('primaryGenreName', '?')}]"
        if lead == want:
            exact.append(line)
        elif want in re.sub(r"\W", "", title.lower()):
            near.append(line)
    if exact:
        return label, TAKEN, "same name: " + "; ".join(exact[:3])
    if near:
        return label, SIMILAR, "; ".join(near[:3])
    return label, FREE, "no app of this name in the first 50 results"


def exists(label, url, note):
    status, _ = get(url)
    if status == 200:
        return label, TAKEN, note
    return label, FREE if status == 404 else UNKNOWN, "" if status == 404 else f"answered {status or 'nothing'}"


def github_repos(name):
    query = urllib.parse.quote(f"{name} in:name")
    status, data = get(f"https://api.github.com/search/repositories?q={query}&sort=stars&per_page=20")
    if status != 200 or data is None:
        return "GitHub projects", UNKNOWN, f"search answered {status or 'nothing'}"
    same = [r for r in data.get("items", []) if r["name"].lower() == name]
    if same:
        return "GitHub projects", TAKEN, "; ".join(f"{r['full_name']} ({r['stargazers_count']} stars)" for r in same[:3])
    return "GitHub projects", FREE, "no project of exactly this name near the top"


def screen(name, tlds, countries, servers):
    jobs = [lambda t=t: domain(name, t, servers) for t in tlds]
    jobs += [lambda c=c: app_store(name, c) for c in countries]
    jobs += [
        lambda: exists("GitHub account", f"https://api.github.com/users/{name}", f"github.com/{name}"),
        lambda: github_repos(name),
        lambda: exists("npm", f"https://registry.npmjs.org/{name}", f"npmjs.com/package/{name}"),
        lambda: exists("PyPI", f"https://pypi.org/pypi/{name}/json", f"pypi.org/project/{name}"),
        lambda: exists("crates.io", f"https://crates.io/api/v1/crates/{name}", f"crates.io/crates/{name}"),
        lambda: exists("Homebrew", f"https://formulae.brew.sh/api/formula/{name}.json", f"formula {name}"),
    ]
    with ThreadPoolExecutor(max_workers=6) as pool:
        return [dict(zip(("where", "result", "detail"), row)) for row in pool.map(lambda job: job(), jobs)]


def main():
    parser = argparse.ArgumentParser(description="Screen product names.")
    parser.add_argument("names", nargs="+")
    parser.add_argument("--tld", default=TLDS, help=f"comma-separated (default {TLDS})")
    parser.add_argument("--country", default="au,us", help="App Store countries (default au,us)")
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args()
    names = [re.sub(r"\s+", "", n.lower()) for n in args.names]  # "Down Road" is checked as downroad
    for name in names:
        if not re.fullmatch(r"[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?", name):
            parser.error(f"{name!r}: use the Latin spelling, letters, digits and hyphens, without a TLD")
    tlds = [t.strip().lstrip(".").lower() for t in args.tld.split(",") if t.strip()]
    countries = [c.strip().lower() for c in args.country.split(",") if c.strip()]
    servers = rdap_servers()
    report = {name: screen(name, tlds, countries, servers) for name in names}
    if args.json:
        print(json.dumps(report, ensure_ascii=False, indent=2))
        return 0
    for name, rows in report.items():
        print(f"\n{name}")
        for row in rows:
            print(f"  {row['result']:9}  {row['where']:18}  {row['detail']}")
    print("\nNot checked: trademarks, Google Play, social handles, other meanings. See references/naming.md.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
