#!/usr/bin/env python3
"""Check store texts kept as files, in the layout fastlane uses.

  check_listing.py --apple store/apple --google store/google     (each holds one folder per locale)

Finds missing or empty texts, texts over the store's limit, and wasted or risky keywords. Exit 1 when it finds a problem.
Limits read from Apple's and Google's documentation on 2026-12-31.
"""
import argparse
import pathlib
import re
import sys

APPLE = {"name": 30, "subtitle": 30, "keywords": 100, "promotional_text": 170, "description": 4000}
GOOGLE = {"title": 30, "short_description": 80, "full_description": 4000}


def words(s):
    return set(re.findall(r"\w+", s.lower()))


def check(root, limits, store):
    problems = []
    locales = sorted(d for d in pathlib.Path(root).iterdir() if d.is_dir() and any((d / f"{k}.txt").exists() for k in limits))
    if not locales:
        problems.append(f"{store}: no locale folders with texts in {root}")
    for d in locales:
        t = {k: (d / f"{k}.txt").read_text().strip() if (d / f"{k}.txt").exists() else "" for k in limits}
        for k, limit in limits.items():
            if not t[k] and k != "promotional_text":
                problems.append(f"{store} {d.name}: {k} is missing")
            elif len(t[k]) > limit:
                problems.append(f"{store} {d.name}: {k} has {len(t[k])} characters, limit {limit}")
        if t.get("keywords"):
            ks = [k for k in t["keywords"].split(",")]
            if any(k != k.strip() for k in ks):
                problems.append(f"{store} {d.name}: spaces after commas waste the keyword limit")
            seen = words(t["name"]) | words(t["subtitle"])
            again = sorted({w for k in ks for w in words(k)} & seen)
            if again:
                problems.append(f"{store} {d.name}: keywords repeat the name or subtitle: {', '.join(again)}")
            low = [k.strip().lower() for k in ks]
            twice = sorted({k for k in low if low.count(k) > 1 or (k + "s") in low})
            if twice:
                problems.append(f"{store} {d.name}: repeated or plural keywords: {', '.join(twice)}")
    return len(locales), problems


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--apple")
    ap.add_argument("--google")
    a = ap.parse_args()
    if not (a.apple or a.google):
        ap.error("give --apple, --google or both")
    bad = []
    for root, limits, store in ((a.apple, APPLE, "Apple"), (a.google, GOOGLE, "Google")):
        if root and not pathlib.Path(root).is_dir():
            bad.append(f"{store}: {root} does not exist")
        elif root:
            n, p = check(root, limits, store)
            print(f"{store}: {n} locales checked")
            bad += p
    print("\n".join(bad) or "No problems found. Whether the words are the right ones needs a person.")
    return int(bool(bad))


if __name__ == "__main__":
    sys.exit(main())
