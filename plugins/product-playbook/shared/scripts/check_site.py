#!/usr/bin/env python3
"""Check the public launch surface of a site. Read-only; standard library only.

Usage: check_site.py https://example.com [--ios] [--android]
       check_site.py http://localhost:8787    a local production build: links to its real domain are read locally
Exit status: 0 when every required check passes, 1 otherwise, 2 for bad usage.
"""

import argparse
import json
import re
import sys
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit

AGENT = "Mozilla/5.0 (compatible; launch-check/1.0)"


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


ROBOTS = {}  # address: its X-Robots-Tag header, filled by fetch


def fetch(url, follow=True):
    """Return (status, content type, body, final URL); status 0 means no answer."""
    opener = urllib.request.build_opener(*([] if follow else [NoRedirect]))
    request = urllib.request.Request(url, headers={"User-Agent": AGENT})
    try:
        with opener.open(request, timeout=20) as answer:
            ROBOTS[url] = ", ".join(answer.headers.get_all("X-Robots-Tag") or []).lower()
            return answer.status, answer.headers.get("Content-Type", ""), answer.read(5_000_000), answer.url
    except urllib.error.HTTPError as error:
        return error.code, error.headers.get("Content-Type", ""), b"", error.headers.get("Location") or url
    except (OSError, ValueError) as error:
        return 0, str(error), b"", url


class Head(HTMLParser):
    def __init__(self):
        super().__init__()
        self.meta, self.links, self.json_ld, self.title, self.lang = {}, [], [], "", ""
        self.headings, self.no_alt, self.anchors = [], 0, []
        self._in = None

    def handle_starttag(self, tag, attrs):
        a = {k: v or "" for k, v in attrs}
        if tag == "html":
            self.lang = a.get("lang", "")
        elif tag == "meta":
            self.meta.setdefault((a.get("property") or a.get("name", "")).lower(), a.get("content", ""))
        elif tag == "link":
            self.links.append((a.get("rel", "").lower().split(), a.get("href", ""), a.get("hreflang", "")))
        elif re.fullmatch("h[1-6]", tag):
            self.headings.append(int(tag[1]))
        elif tag == "img" and "alt" not in a:
            self.no_alt += 1
        elif tag == "a" and a.get("href") and "nofollow" not in a.get("rel", "").lower():
            self.anchors.append(a["href"])
        elif tag == "title" and not self.title:
            self._in = "title"
        elif tag == "script" and a.get("type", "").lower() == "application/ld+json":
            self._in = "ld"
            self.json_ld.append("")

    def handle_endtag(self, tag):
        if tag in ("title", "script"):
            self._in = None

    def handle_data(self, data):
        if self._in == "title":
            self.title += data
        elif self._in == "ld":
            self.json_ld[-1] += data

    def robots(self):
        return {part.strip() for part in self.meta.get("robots", "").lower().split(",")}

    def languages(self):
        return {lang: href for rels, href, lang in self.links if lang and "alternate" in rels}

    def link(self, rel):
        return next((href for rels, href, _ in self.links if rel in rels), "")


def own(html):
    """The page without the code it carries: a page inside a page, and scripts that write tags."""
    html = re.sub(r"""\bsrcdoc=("[^"]*"|'[^']*')""", "", html, flags=re.I)  # a page inside a page has its own code; first, as it can hold <script>
    html = re.sub(r"(<script\b[^>]*>).*?</script>", r"\1</script>", html, flags=re.S | re.I)  # code that writes tags is not a tag
    return html


def assets(html):
    """Every local file a page names: pictures in all sizes and themes, scripts and styles."""
    found = re.findall(r"""<(?:img|source|script|video|audio)\b[^>]*?\s(?:src|poster)=["']([^"']+)""", html)
    for group in re.findall(r"""\bsrcset=["']([^"']+)""", html, re.I):
        found += [part.split()[0] for part in re.split(r",\s+", group) if part.split()]
    found += re.findall(r"""<link\b[^>]*?rel=["'](?:stylesheet|preload)["'][^>]*?href=["']([^"']+)""", html)
    return {f.replace("&amp;", "&") for f in found if not f.startswith(("data:", "blob:", "#"))}


def owner_records(domain, origin, head):
    """Signs that a search engine was told who owns the site: (Google, Bing). Another method, such as a CNAME for Bing, leaves no sign here."""
    _, _, body, _ = fetch(f"https://dns.google/resolve?name={domain}&type=TXT")
    google = b"google-site-verification=" in body or bool(head.meta.get("google-site-verification"))
    status, _, body, _ = fetch(origin + "/BingSiteAuth.xml")
    return google, bool(head.meta.get("msvalidate.01")) or (status == 200 and b"<user>" in body)


def skips_level(levels):
    return any(b > a + 1 for a, b in zip(levels, levels[1:]))


# A GET should change nothing, but on some sites these do.
UNSAFE = re.compile(r"log-?out|sign-?out|unsubscribe|delete", re.I)


def is_json(text):
    try:
        json.loads(text)
        return True
    except ValueError:
        return False


def main():
    parser = argparse.ArgumentParser(description="Check the public launch surface of a site.")
    parser.add_argument("url")
    parser.add_argument("--pages", type=int, default=200, help="how many sitemap pages to open (default 200)")
    parser.add_argument("--links", type=int, default=200, help="how many other links inside the site to open (default 200)")
    parser.add_argument("--ios", action="store_true")
    parser.add_argument("--android", action="store_true")
    args = parser.parse_args()
    parts = urlsplit(args.url)
    local = parts.hostname in ("localhost", "127.0.0.1", "::1")
    if not parts.netloc or parts.scheme != "https" and not (local and parts.scheme == "http"):
        parser.error("give a full https:// address, or http://localhost:<port>")
    origin = f"{parts.scheme}://{parts.netloc}"

    def here(href):
        """The address to fetch: on a local build, the site's own absolute links point at a domain that is not live."""
        full = urljoin(origin, href)
        own = urlsplit(head.link("canonical")).netloc
        return origin + "/" + full.split("/", 3)[-1] if local and own and urlsplit(full).netloc == own else full

    failed = warned = 0

    def check(name, ok, detail="", required=True):
        nonlocal failed, warned
        if not ok:
            failed, warned = failed + required, warned + (not required)
        mark = "PASS" if ok else "FAIL" if required else "WARN"
        print(f"{mark}  {name}{'' if ok or not detail else ': ' + detail}")

    status, kind, body, _ = fetch(origin + "/")
    check("home page answers 200", status == 200, f"{status} {kind}")
    if status != 200:
        return 1
    head = Head()
    head.feed(body.decode("utf-8", "replace"))

    check("title", bool(head.title.strip()))
    check("meta description", bool(head.meta.get("description")))
    check("html lang", bool(head.lang))
    check("canonical", bool(head.link("canonical")))
    check("indexable", not head.robots() & {"noindex", "none"}, "the home page says noindex")
    for key in ("og:title", "og:description", "og:image", "twitter:card"):
        check(key, bool(head.meta.get(key)))
    if image := head.meta.get("og:image"):
        got = fetch(here(image))
        check("share image loads", got[0] == 200 and got[1].startswith("image/"), f"{got[0]} {got[1]}")
    check("JSON-LD", bool(head.json_ld) and all(map(is_json, head.json_ld)), "missing or not valid JSON")
    for rel in ("icon", "apple-touch-icon", "manifest"):
        href = head.link(rel)
        got = fetch(here(href)) if href else (0, "no link tag")
        check(rel, got[0] == 200, f"{got[0]} {got[1]}")
    check("hreflang", any(lang for *_, lang in head.links), "fine for a site in one language", required=False)

    status, _, robots, _ = fetch(origin + "/robots.txt")
    check("robots.txt", status == 200, str(status))
    check("robots.txt names the sitemap", b"sitemap:" in robots.lower())
    status, _, sitemap, _ = fetch(origin + "/sitemap.xml")
    check("sitemap.xml", status == 200 and b"<loc>" in sitemap, str(status))
    pages = [here(u) for u in re.findall(r"<loc>\s*([^<\s]+)", sitemap.decode("utf-8", "replace"))][:args.pages]
    if pages and pages[0].endswith(".xml"):
        pages = [here(u) for x in pages for u in re.findall(r"<loc>\s*([^<\s]+)", fetch(x)[2].decode("utf-8", "replace"))][:args.pages]
    with ThreadPoolExecutor(6) as pool:
        got = list(pool.map(fetch, pages))
        bad = [f"{u} {g[0]}" for u, g in zip(pages, got) if g[0] != 200]
        check(f"{len(pages)} pages from the sitemap answer 200", not bad, "; ".join(bad[:5]))
        texts = {u: g[2].decode("utf-8", "replace") for u, g in zip(pages, got) if g[0] == 200}
        files = sorted({urljoin(u, f) for u, t in texts.items() for f in assets(own(t))})
        for u, t in texts.items():
            for css in re.findall(r"url\(['\"]?([^'\")]+)", own(t)):
                files += [urljoin(u, css)] if not css.startswith(("data:", "#")) else []
        files = sorted({here(f) for f in files if urlsplit(here(f)).netloc == parts.netloc})
        bad = [f"{u} {g[0]}" for u, g in zip(files, pool.map(fetch, files)) if g[0] != 200]
        check(f"{len(files)} pictures, scripts and styles on them load", not bad, "; ".join(bad[:5]))
    seen, heads = {}, {}
    for u, t in texts.items():
        h = heads[u] = Head()
        h.feed(t)
        seen.setdefault((h.title.strip(), h.lang), []).append(u)
    twice = [v for v in seen.values() if len(v) > 1]
    check("each page has its own title", not twice, "; ".join(" = ".join(v[:2]) for v in twice[:3]), required=False)

    def pages_where(name, test, required=False):
        bad = [u for u, h in heads.items() if test(h)]
        check(name, not bad, f"{len(bad)} pages, such as {', '.join(bad[:3])}", required)

    pages_where("no page in the sitemap says noindex", lambda h: h.robots() & {"noindex", "none"}, required=True)
    bad = [u for u in heads if re.search(r"\b(noindex|none|nosnippet|max-snippet:\s*0)\b", ROBOTS.get(u, ""))]
    check("no X-Robots-Tag header hides a page or its snippet", not bad, f"{len(bad)} pages, such as {', '.join(bad[:3])}", required=False)
    bad = [u for u, h in heads.items() if h.link("canonical") and here(urljoin(u, h.link("canonical"))) != u]
    check("each page in the sitemap is its own canonical", not bad, f"{len(bad)} pages, such as {', '.join(bad[:3])}", required=False)
    bad = [f"{u} -> {to}" for u, h in heads.items() for to in {here(urljoin(u, x)) for x in h.languages().values()}
           if to in heads and u not in {here(urljoin(to, x)) for x in heads[to].languages().values()}]
    check("language versions point at each other", not bad, f"{len(bad)} links, such as {'; '.join(bad[:2])}", required=False)
    told = {}
    for u, h in heads.items():
        told.setdefault((h.meta.get("description", "").strip(), h.lang), []).append(u)
    twice = [v for (text, _), v in told.items() if text and len(v) > 1]
    check("each page has its own description", not twice, "; ".join(" = ".join(v[:2]) for v in twice[:3]), required=False)
    pages_where("every page has a description, of 200 characters at most", lambda h: not 0 < len(h.meta.get("description", "").strip()) <= 200)
    pages_where("no page limits its snippet", lambda h: h.robots() & {"nosnippet", "max-snippet:0"})
    pages_where("one H1 on each page", lambda h: h.headings.count(1) != 1)
    pages_where("headings skip no level", lambda h: skips_level(h.headings))
    pages_where("every picture has an alt attribute (empty counts: look at those yourself)", lambda h: h.no_alt)

    linked = {}
    for u, h in heads.items():
        for href in h.anchors:
            to = here(urljoin(u, href)).split("#")[0]
            if urlsplit(to).netloc == parts.netloc and to not in pages and not UNSAFE.search(to):
                linked.setdefault(to, u)
    some = sorted(linked)[:args.links]
    with ThreadPoolExecutor(6) as pool:
        bad = [f"{u} (on {linked[u]})" for u, g in zip(some, pool.map(fetch, some)) if g[0] in (404, 410)]
    left = f", {len(linked) - len(some)} not opened" if len(linked) > len(some) else ""
    check(f"{len(some)} other links inside the site lead somewhere{left}", not bad, "; ".join(bad[:5]))

    status, kind, _, _ = fetch(origin + "/llms.txt")
    check("llms.txt", status == 200 and "html" not in kind, f"{status} {kind}")
    status = fetch(origin + "/launch-check-no-such-page")[0]
    check("unknown page answers 404", status == 404, str(status))
    status, kind, _, _ = fetch(origin + "/.well-known/security.txt")
    check("security.txt", status == 200 and "html" not in kind, str(status), required=False)

    if not local and not parts.netloc.startswith("www.") and parts.netloc.count(".") == 1:
        status, _, _, target = fetch(f"https://www.{parts.netloc}/", follow=False)
        ok = status in (301, 308) and urlsplit(target).netloc == parts.netloc
        check("www redirects to the bare domain", ok, str(status or "no answer"), required=False)

    if not local:
        google, bing = owner_records(parts.netloc.removeprefix("www."), origin, head)
        check("ownership record for Google Search Console", google, "none in DNS or on the home page", required=False)
        check("ownership record for Bing Webmaster Tools", bing, "no BingSiteAuth.xml or meta tag; a CNAME would not show here", required=False)
        print("NOTE  a record is not a submitted sitemap: open both consoles (growth.md, Read the consoles)")

    if args.ios or args.android:
        for path in ("/privacy", "/terms", "/support"):
            check(path, fetch(origin + path)[0] == 200)
    if args.ios:
        path = "/.well-known/apple-app-site-association"
        status, kind, body, _ = fetch(origin + path, follow=False)
        ok = status == 200 and "json" in kind and is_json(body.decode("utf-8", "replace"))
        check("apple-app-site-association, no redirect", ok, f"{status} {kind}")
    if args.android:
        status, kind, body, _ = fetch(origin + "/.well-known/assetlinks.json", follow=False)
        ok = status == 200 and "json" in kind and is_json(body.decode("utf-8", "replace"))
        check("assetlinks.json, no redirect", ok, f"{status} {kind}")

    print(f"\n{failed} failed, {warned} warnings")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
