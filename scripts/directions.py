"""Which direction of the course a post belongs to. The career paths and the market pages both count with this, so their numbers agree."""
import collections as C, hashlib, re
from load import R, AG, LLM, ENG, NON
ORDER = ['software', 'data', 'platform', 'product', 'quality', 'design']  # ids in src/content/paths.ts
I = lambda p: re.compile(p, re.I)
DESIGN = I(r'design engineer|design technologist|ux engineer|ui engineer|product designer|\bu[xi]\b.*design|ui/ux|交互设计|界面设计|体验设计|ui设计|产品设计师')
HARD = I(r'mechanical|electrical|civil|structural|hydraulic|asic|vlsi|circuit|piping|hardware|机械|结构|电气')
PRODUCT = I(r'product (?:manager|owner|lead)|产品(?:经理|负责人|专家|实习)')
QUALITY = I(r'\bqa\b|quality assurance|test (?:engineer|automation|lead|analyst|develop)|\bsdet\b|测试|评测|\bevals?\b|evaluation'); NOT_QUALITY = I(r'渗透|penetration|\brater\b')
PLATFORM = I(r'devops|\bsre\b|site reliability|platform engineer|cloud engineer|运维|云原生|\b(?:ml|llm)ops\b|\binfra(?:structure)?\b|agent\s?平台|智能体平台|agent(?:ic|s)?(?: ai)? platform')
AGENT = I(r'agentic|\bagents?\b|agent(?=[\u4e00-\u9fff])|(?<=[\u4e00-\u9fff])agent|智能体|forward[- ]deployed|\bfde\b')
AI = I(r'(?<![a-z])(?:ai|ml|llm|nlp|aigc)(?![a-z])|machine learning|applied scientist|大模型|算法|人工智能|机器学习')
GIG = I(r'alignerr|telus digital|outlier|dataannotation|code camp')
def direction(title, text):
    """The first match wins, so a product manager for agents counts as product. Selling or teaching AI is not engineering, so it is left out."""
    if DESIGN.search(title): return None if HARD.search(title + ' ' + text[:1500]) else 'design'
    if PRODUCT.search(title): return 'product'
    if QUALITY.search(title): return None if NOT_QUALITY.search(title) else 'quality'
    if not ENG.search(title) or NON.search(title): return None
    return 'platform' if PLATFORM.search(title) else 'software' if AGENT.search(title) else 'data' if AI.search(title) else None
def posts():
    """Posts that mention agents or language models and fit a direction, once each: same title and employer, or same text, is one post."""
    seen = set(); norm = lambda s: re.sub(r'[\W_]+', '', s.lower())
    for r in R:
        c, d = r['country'], r['d']
        if c not in ('AU', 'CN', 'HK') or r['ex'] in ('t', 'true') or len(d) < 400 or GIG.search(r['company']) or not (AG.search(d) or LLM.search(d)): continue
        g = direction(r['title'], d)
        if not g: continue
        keys = {(c, norm(r['title']), norm(r['company'])), (c, g, hashlib.md5(norm(d)[:600].encode()).hexdigest())}
        if keys & seen: seen |= keys; continue
        seen |= keys; yield g, r
if __name__ == '__main__':
    import random; random.seed(7); B = C.defaultdict(list)
    for g, r in posts(): B[g].append(r)
    for g in ORDER: print(f"\n## {g} {len(B[g])} {dict(C.Counter(r['country'] for r in B[g]))}\n" + ' | '.join(r['title'][:38] for r in random.sample(B[g], min(30, len(B[g])))))
