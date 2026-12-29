"""Hiring trends. Long series: Indeed Hiring Lab (CC BY 4.0). Role and level mix: our own snapshot."""
import csv, json, os, re, sys, collections as C
H = os.environ['HL_DIR']; START = '2022-01-01'
KEY = {'software': 'Software Development', 'data': 'Data & Analytics', 'systems': 'IT Systems & Solutions', 'infra': 'IT Infrastructure, Operations & Support'}
out = {'series': {}, 'sectors': {}, 'aiShare': [], 'asOf': None}
for c in ['US', 'AU']:
    D = C.defaultdict(dict)
    for r in csv.DictReader(open(f'{H}/job_postings_by_sector_{c}.csv')):
        if r['variable'] == 'total postings': D[r['display_name']][r['date']] = float(r['indeed_job_postings_index'])
    A = {r['date']: float(r['indeed_job_postings_index_SA']) for r in csv.DictReader(open(f'{H}/aggregate_job_postings_{c}.csv')) if r['variable'] == 'total postings'}
    days = sorted(d for d in A if d >= START); pick = days[::-1][::14][::-1]; last = days[-1]; ago = str(int(last[:4]) - 1) + last[4:]
    out['asOf'] = last
    out['series'][c] = [dict(date=d, all=round(A[d], 1), **{k: round(D[n][d], 1) for k, n in KEY.items()}) for d in pick]
    out['sectors'][c] = sorted([dict(name=n, yoy=round((v[last] / v[ago] - 1) * 100, 1), index=round(v[last], 1)) for n, v in D.items()], key=lambda x: -x['yoy'])
S = C.defaultdict(dict)
for r in csv.DictReader(open(f'{H}/AI_posting.csv')):
    if r['date'] >= START and r['jobcountry'] in ('US', 'AU', 'GB', 'DE'): S[r['date']][r['jobcountry']] = round(float(r['AI_share_postings']), 2)
ds = sorted(S); out['aiShare'] = [dict(date=d, **S[d]) for d in ds[::-1][::14][::-1]]
sys.argv = ['x']; from load import R, AG, LLM
FAM = [('fde', r'forward[- ]deployed|\bfde\b|solutions? engineer|implementation engineer|前沿部署|解决方案(?:工程师|架构)'),
 ('agent', r'agentic|\bai agents?\b|\bagents? (?:engineer|develop|platform|architect)|agent\s?(?:开发|研发|工程|平台|算法|应用|架构)|智能体'),
 ('ai', r'\bai\b|\bllm|\bml\b|machine learning|gen(?:erative)?[- ]?ai|applied scientist|大模型|人工智能|机器学习|算法|\bnlp\b'),
 ('data', r'data (?:engineer|scien|analy|platform|architect)|analytics engineer|数据(?:开发|工程|分析|平台|科学)|\bbi\b'),
 ('qa', r'\bqa\b|quality assurance|test (?:engineer|automation|lead|analyst)|tester|\bsdet\b|测试'),
 ('security', r'security|cyber|安全'), ('platform', r'devops|\bsre\b|site reliability|platform engineer|cloud engineer|infrastructure|运维|云原生'),
 ('mobile', r'\bios\b|android|mobile|flutter|客户端|移动端'), ('frontend', r'front[- ]?end|前端|\bui engineer'), ('backend', r'back[- ]?end|后端|后台|服务端|java\b|golang'),
 ('fullstack', r'full[- ]?stack|全栈'), ('product', r'product (?:manager|owner|lead)|产品经理|产品负责人'),
 ('software', r'software (?:engineer|develop)|developer|programmer|\bsde\b|\bswe\b|软件(?:开发|工程)|开发工程师|研发工程师|utvecklare|udvikler|utvikler|kehittäjä')]
FAM = [(k, re.compile(p, re.I)) for k, p in FAM]
LV = [('entry', r'intern\b|internship|trainee|graduate|junior|\bjr\b|entry[- ]level|campus|new grad|实习|校招|应届|\d届|初级'),
 ('staff', r'\bstaff\b|principal|distinguished|fellow|architect|架构师|专家'), ('manager', r'\blead\b|head of|director|manager|chief|\bvp\b|负责人|经理|总监|主管'), ('senior', r'senior|\bsr\b|高级|资深')]
LV = [(k, re.compile(p, re.I)) for k, p in LV]
AGN = re.compile(r'alignerr|telus digital|outlier|dataannotation|code camp', re.I)
seen = set(); T = C.defaultdict(lambda: [0, 0, 0, 0]); CO = ['AU', 'CN', 'HK']
norm = lambda s: re.sub(r'[\W_]+', '', s.lower())
for r in R:
    if r['country'] not in CO or r['ex'] in ('t', 'true') or len(r['d']) < 400 or AGN.search(r['company']): continue
    k = (norm(r['title']), norm(r['company']), r['country'])
    if k in seen: continue
    seen.add(k); f = next((n for n, p in FAM if p.search(r['title'])), None)
    if not f: continue
    l = next((n for n, p in LV if p.search(r['title'])), 'mid')
    if f == 'product' and l == 'manager': l = 'mid'
    y = r['min_years']; c = T[(r['country'], f, l)]; c[0] += 1; c[1] += bool(AG.search(r['d'])); c[2] += bool(LLM.search(r['d'])); 
out['families'] = [k for k, _ in FAM]; out['levels'] = ['entry', 'mid', 'senior', 'staff', 'manager']
out['mix'] = [[CO.index(c), out['families'].index(f), out['levels'].index(l), v[0], v[1], v[2]] for (c, f, l), v in sorted(T.items())]
json.dump(out, open('src/data/trends.json', 'w'), separators=(',', ':'))
print(os.path.getsize('src/data/trends.json'), out['asOf'], len(out['series']['US']), out['aiShare'][-1], out['aiShare'][0], len(seen))
for i, f in enumerate(out['families']):
    m = [x for x in out['mix'] if x[1] == i]; n = sum(x[3] for x in m); print(f, n, 'agent%', round(100*sum(x[4] for x in m)/n), 'llm%', round(100*sum(x[5] for x in m)/n), {out['levels'][j]: (sum(x[3] for x in m if x[2]==j), round(100*sum(x[4] for x in m if x[2]==j)/max(1,sum(x[3] for x in m if x[2]==j)))) for j in range(5)})
