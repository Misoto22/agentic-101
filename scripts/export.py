"""Write anonymous per-role vectors: no titles, companies, links or descriptions leave this script."""
import collections as C, json, os, re, datetime as dt
from directions import ORDER, posts
from taxonomy import CONCEPTS, STACK
con = {k: {a: re.compile(p, re.I) for a, p in v.items()} for k, v in CONCEPTS.items()}
stk = {k: re.compile(v[3], re.I) for k, v in STACK.items()}
def level(t):
    t = re.sub(r'product (?:manager|owner|lead)|产品(?:经理|负责人|专家)', '', t, flags=re.I)  # the job itself, not a rank
    if re.search(r'intern\b|internship|实习|校招|应届|\d届|graduate|campus|秋招|top talent', t, re.I): return 0
    if re.search(r'principal|staff\b|lead\b|head|director|chief|manager|负责人|专家|架构师|architect', t, re.I): return 3
    if re.search(r'senior|\bsr\b|高级|资深', t, re.I): return 2
    return 1
LV = ['entry', 'mid', 'senior', 'lead']
CK, SK, CO = list(CONCEPTS), list(STACK), ['AU', 'CN', 'HK']
D0 = dt.date(2026, 1, 1); rows = []; al = C.defaultdict(C.Counter)
for g, u in posts():
    cs = []
    for i, k in enumerate(CK):
        hit = [a for a, r in con[k].items() if r.search(u['d'])]
        if hit: cs.append(i); al[k].update(hit)
    ss = [i for i, k in enumerate(SK) if stk[k].search(u['d'])]
    day = (dt.date.fromisoformat(u['dt']) - D0).days
    rows.append([CO.index(u['country']), day, ORDER.index(g), level(u['title']), int(u['min_years']) if u['min_years'] else -1, cs, ss])
rows.sort(key=lambda r: (r[0], r[1]))
out = dict(origin=str(D0), collected='2026-12-29', countries=CO, levels=LV, directions=ORDER,
  concepts=[dict(id=k, aliases=[dict(name=a, count=n) for a, n in al[k].most_common()]) for k in CK],
  stack=[dict(id=k, label=STACK[k][0], category=STACK[k][1]) for k in SK], rows=rows)
json.dump(out, open('src/data/roles.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(rows), {k: sum(CO[r[0]] == k for r in rows) for k in CO}, {d: sum(r[2] == i for r in rows) for i, d in enumerate(ORDER)})
