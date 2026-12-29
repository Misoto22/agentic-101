"""Evidence for the career paths: posts per path, and how many ask for agent or LLM skills. Counts only; no job or employer is written out."""
import csv, json, os, re, unicodedata, collections as C
from taxonomy import CONCEPTS
csv.field_size_limit(10**9)
P = {'agent': r'agentic|\bai agents?\b|\bagents? (?:engineer|develop|platform|architect)|agent\s?(?:开发|研发|工程|平台|算法|应用|架构)|智能体|forward[- ]deployed|\bfde\b',
 'design': r'design engineer|design technologist|ux engineer|ui engineer|product designer|\bu[xi]\b.*design|ui/ux|交互设计|界面设计|体验设计|ui设计|产品设计师',
 'product': r'product (?:manager|owner|lead)|产品经理|产品负责人',
 'data': r'data (?:engineer|scien|analy|platform|architect)|analytics engineer|数据(?:开发|工程|分析|平台|科学)',
 'quality': r'\bqa\b|quality assurance|test (?:engineer|automation|lead|analyst)|\bsdet\b|测试',
 'platform': r'devops|\bsre\b|site reliability|platform engineer|cloud engineer|运维|云原生',
 'software': r'software (?:engineer|develop)|front[- ]?end|back[- ]?end|full[- ]?stack|developer|前端|后端|全栈|软件(?:开发|工程)|开发工程师'}
HARD = re.compile(r'mechanical|electrical|civil|structural|hydraulic|asic|vlsi|circuit|piping|hardware|机械|结构|电气', re.I)
P = {k: re.compile(v, re.I) for k, v in P.items()}; TITLE_DE = re.compile(r'design engineer|design technologist|ux engineer', re.I)
AG = re.compile(r'\bagentic\b|\bai agents?\b|\bllm agents?\b|智能体|\bagent\b', re.I); LLM = re.compile(r'\bllms?\b|large language model|generative ai|\bgen ?ai\b|大模型|生成式|claude|chatgpt|copilot|cursor', re.I)
AI_TITLE = re.compile(r'(?<![a-z])(?:ai|ml|llm|nlp)(?![a-z])|machine learning|大模型|算法|人工智能', re.I); CON = {k: re.compile('|'.join(v.values()), re.I) for k, v in CONCEPTS.items()}
ASK = {'agent': 'software', 'ai': 'data', 'product': 'product', 'platform': 'platform', 'quality': 'quality', 'design': 'design'}; asks = C.defaultdict(C.Counter); asked = C.Counter()  # title family -> the path it leads to
norm = lambda s: re.sub(r'[\W_]+', '', s.lower()); seen = set(); T = C.defaultdict(lambda: [0, 0, 0]); de = C.Counter()
for r in csv.DictReader(open(os.environ['JOBS_CSV'])):
    c = r['country']
    if c not in ('AU', 'CN', 'HK') or r['ex'] in ('t', 'true') or len(r['d']) < 400: continue
    k = (norm(r['title']), norm(r['company']), c)
    if k in seen: continue
    seen.add(k); f = next((n for n, p in P.items() if p.search(r['title'])), None)
    d = unicodedata.normalize('NFKC', r['d']); g = 'ai' if f in (None, 'software') and AI_TITLE.search(r['title']) else f
    if g in ASK and (AG.search(d) or LLM.search(d)) and not (g == 'design' and HARD.search(r['title'] + ' ' + r['d'][:1500])):
        asked[ASK[g]] += 1; asks[ASK[g]].update(k for k, p in CON.items() if p.search(d))
    if not f or (f == 'design' and HARD.search(r['title'] + ' ' + r['d'][:1500])): continue
    if TITLE_DE.search(r['title']): de[c] += 1
    v = T[(f, c)]; v[0] += 1; v[1] += bool(AG.search(r['d'])); v[2] += bool(LLM.search(r['d']))
out = {f: {c: dict(posts=T[(f, c)][0], agent=T[(f, c)][1], ai=T[(f, c)][2]) for c in ('AU', 'CN', 'HK')} for f in P}
needs = {p: dict(posts=n, top=[dict(id=k, share=round(100 * v / n)) for k, v in asks[p].most_common(6)]) for p, n in asked.items()}
json.dump({'paths': out, 'needs': needs, 'designEngineerTitles': dict(de)}, open('src/data/paths.json', 'w'), indent=1)
for f, v in out.items(): n = sum(x['posts'] for x in v.values()); print(f, n, {c: x['posts'] for c, x in v.items()}, 'agent %d%%' % (100 * sum(x['agent'] for x in v.values()) / n), 'ai %d%%' % (100 * sum(x['ai'] for x in v.values()) / n))
print('design engineer titles', dict(de))
