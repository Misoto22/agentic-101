from load import *
import pickle,hashlib
cjk=lambda s:len(re.findall(r'[\u4e00-\u9fff]',s))
PLAIN=re.compile(r'(?<![a-z])agents?(?![a-z])',re.I)
funnel=C.Counter(all=len(R)); K=[]
for r in R:
    t,d=r['title'],r['d']; zh=cjk(d)>0.15*max(1,len(d)); r['zh']=zh
    a=len(AG.findall(d)) or (len(PLAIN.findall(d)) if zh else 0)
    ta=bool(TA.search(t)); eng=bool(ENG.search(t)) and not NON.search(t)
    c='A' if ta else 'B' if TL.search(t) and a else 'C' if a and STACK.search(d) else None
    if not c: continue
    funnel['related']+=1
    if not eng: funnel['nontech']+=1; continue
    funnel['tech']+=1; r['c']=c; K.append(r)
def nt(t):
    t=t.lower(); t=re.sub(r'[\((【\[][^\))】\]]*[\))】\]]','',t); return re.sub(r'[\W_]+','',t)
def nc(c):
    c=c.lower().split('·')[0]; z=re.findall(r'[\u4e00-\u9fff]+',c); 
    if '字节' in c or 'bytedance' in c: return 'bytedance'
    if z and len(z[0])>=2: return z[0][:4]
    return re.sub(r'\b(pty|ltd|limited|group|inc|ab|as|a/s|oy|oyj|the|co|plc|australia|hong kong)\b|\W','',c)[:14]
p=list(range(len(K)))
def f(i):
    while p[i]!=i: p[i]=p[p[i]]; i=p[i]
    return i
seen={}
for i,r in enumerate(K):
    ks=[('t',r['country'],nc(r['company']),nt(r['title']))]
    b=re.sub(r'\W+','',r['d'].lower())
    if len(b)>150 and r['ex']=='f': ks.append(('d',r['country'],hashlib.md5(b[:600].encode()).hexdigest()))
    for k in ks:
        if k in seen: p[f(i)]=f(seen[k])
        else: seen[k]=i
G=C.defaultdict(list)
for i,r in enumerate(K): G[f(i)].append(r)
U=[]
for g in G.values():
    b=max(g,key=lambda r:(r['ex']=='f',len(r['d']))); b['n']=len(g); b['c']=min(x['c'] for x in g); b['open']=any(x['closed']=='f' for x in g); b['full']=b['ex']=='f' and len(b['d'])>=(120 if b['zh'] else 400); U.append(b)
funnel['unique']=len(U); funnel['full']=sum(u['full'] for u in U)
pickle.dump((dict(funnel),U),open(__import__('os').environ['JOBS_PKL'],'wb'))
print(funnel); print(C.Counter((u['c'],u['full']) for u in U)); print(C.Counter(u['country'] for u in U if u['full'])); print(C.Counter(u['platform'] for u in U if u['full']).most_common()); print(C.Counter(u['open'] for u in U if u['full']))
print('biggest groups',[(u['n'],u['company'],u['title']) for u in sorted(U,key=lambda u:-u['n'])[:12]])
