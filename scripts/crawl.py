import sys, os, re, urllib.request, urllib.parse, hashlib, json
from html.parser import HTMLParser
OUT=sys.argv[1]; os.makedirs(OUT+'/pages',exist_ok=True); os.makedirs(OUT+'/img',exist_ok=True)
BASE='http://daubnercukraszda.hu/'
HOSTS={'daubnercukraszda.hu','www.daubnercukraszda.hu'}
skip=re.compile(r'(/user|/node/add|/admin|/search|/filter|/print|\.css|\.js|\.ico|/rss|/feed|/comment|/logout|/sites/default/files/.*\.(pdf|doc))',re.I)
imgext=re.compile(r'\.(png|jpe?g|gif|webp|svg)$',re.I)
def get(u):
    r=urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'})
    with urllib.request.urlopen(r,timeout=30) as f: return f.read(), f.geturl(), f.headers.get('Content-Type','')
class P(HTMLParser):
    def __init__(s): super().__init__(); s.links=[]; s.imgs=[]
    def handle_starttag(s,t,a):
        a=dict(a)
        if t=='a' and a.get('href'): s.links.append(a['href'])
        if t=='img' and a.get('src'): s.imgs.append(a['src'])
def norm(u,base):
    u=urllib.parse.urljoin(base,u.strip()); u=u.split('#')[0]
    p=urllib.parse.urlparse(u)
    if p.hostname not in HOSTS: return None
    return 'http://daubnercukraszda.hu'+urllib.parse.quote(urllib.parse.unquote(p.path),safe='/%')+(('?'+p.query) if p.query else '')
seen=set(); q=[BASE]; imgs=set(); idx={}
while q and len(seen)<400:
    u=q.pop(0)
    if u in seen: continue
    seen.add(u)
    try: body,final,ct=get(u)
    except Exception as e: print('ERR',u,e); continue
    if 'html' not in ct: continue
    name=urllib.parse.unquote(urllib.parse.urlparse(u).path).strip('/').replace('/','__') or 'index'
    if urllib.parse.urlparse(u).query: name+='__Q'+hashlib.md5(u.encode()).hexdigest()[:6]
    open(f'{OUT}/pages/{name}.html','wb').write(body); idx[name]=u
    p=P(); p.feed(body.decode('utf-8','replace'))
    for i in p.imgs:
        n=norm(i,u)
        if n: imgs.add(n)
    for l in p.links:
        n=norm(l,u)
        if not n: continue
        if imgext.search(n): imgs.add(n); continue
        if skip.search(n) or '/sites/default/files' in n: continue
        if n not in seen: q.append(n)
json.dump(idx,open(OUT+'/pages.json','w'),indent=1,ensure_ascii=False)
imap={}
for i in sorted(imgs):
    if '/themes/' in i and 'images' not in i: pass
    fn=urllib.parse.unquote(urllib.parse.urlparse(i).path).lstrip('/').replace('/','__')
    try: b,_,ct=get(i); open(f'{OUT}/img/{fn}','wb').write(b); imap[i]=fn
    except Exception as e: print('IMGERR',i,e)
json.dump(imap,open(OUT+'/images.json','w'),indent=1,ensure_ascii=False)
print(len(idx),'pages',len(imap),'images')
