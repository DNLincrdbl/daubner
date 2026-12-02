import sys,os,re,json,shutil,unicodedata,urllib.parse
from bs4 import BeautifulSoup, NavigableString, Tag
D,PROJ=sys.argv[1],sys.argv[2]
idx=json.load(open(D+'/pages.json')); imap=json.load(open(D+'/images.json'))
IMGOUT=PROJ+'/public/img'; os.makedirs(IMGOUT,exist_ok=True)
def soup(n): return BeautifulSoup(open(f'{D}/pages/{n}.html',encoding='utf-8'),'html.parser')
def slugify(s):
    s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+','-',s).strip('-')
CATS=[ # key, title, source pages
 ('tortak','azonnal-elviheto-tortak'),('szeletek','szeletes-sutemenyek'),
 ('parfetortak','azonnal-elviheto-parfetortak'),('talkas-parfek','talkas-parfek'),
 ('sos-sutodei-termekek','sos-sutodei-termekek'),('edes-sutodei-termekek','edes-sutodei-termekek'),
 ('diszdobozos-edessegek','makaronok')]
ROUTES={'/karacsony':'/unnepi-rendeles','/karacsony/szaloncukrok':'/szaloncukrok','/tekercsek':'/tekercsek','/elerhetosegek':'/elerhetosegek','/content/kiegeszitok':'/kinalat/kiegeszitok'}
for k,src in CATS: ROUTES['/'+src]='/kinalat/'+k
def route(href):
    p=urllib.parse.urlparse(href)
    if p.hostname and 'daubnercukraszda' not in p.hostname: return href
    if href.startswith('mailto:'): return href
    path=urllib.parse.unquote(p.path).rstrip('/') or '/'
    if path in ROUTES: return ROUTES[path]
    if path.startswith('/content/'): return '/termek/'+path[9:]
    if path.startswith('/sites/default/files/'): return href
    return path
used={}
LINKNAMES={'/unnepi-rendeles':'Ünnepi rendelés felvétel','/elerhetosegek':'Elérhetőségek','/tekercsek':'Tekercsek','/szaloncukrok':'Szaloncukrok'}
def img(src):
    if not src or src.startswith('data:'): return None
    u=urllib.parse.urljoin('http://daubnercukraszda.hu/',src)
    p=urllib.parse.urlparse(u); path=urllib.parse.quote(urllib.parse.unquote(p.path),safe='/%')
    full='http://daubnercukraszda.hu'+path
    # prefer original over imagecache thumbnail
    orig=re.sub(r'/imagecache/[^/]+/','/',full)
    for cand in ([orig,full] if orig!=full else [full]):
        for key in (cand, cand+'?'):
            pass
        matches=[k for k in imap if k.split('?')[0]==cand]
        if matches:
            fn=imap[matches[0]]; base=os.path.splitext(urllib.parse.unquote(path.split('/')[-1]))
            name=slugify(base[0])+base[1].lower()
            if name in used and used[name]!=fn: name=slugify(base[0])+'-'+str(len(used))+base[1].lower()
            used[name]=fn; shutil.copy(f'{D}/img/{fn}',f'{IMGOUT}/{name}')
            return '/img/'+name
    print('MISSING IMG',src); return None
BLOCK={'p','h1','h2','h3','h4','h5','li','div','td','th','tr','table','fieldset','ul','ol','br'}
def inline_text(el):
    out=[]
    for c in el.children:
        if isinstance(c,NavigableString): out.append(str(c))
        elif c.name=='br': out.append('\n')
        elif c.name=='a' and c.get('href'):
            t=inline_text(c).strip()
            r=route(c["href"])
            if t.startswith('http'): t=LINKNAMES.get(r,t)
            if t: out.append(f'[{t}]({r})')
        elif c.name in ('strong','b'):
            t=inline_text(c)
            out.append(t)
        elif c.name=='img': pass
        else: out.append(inline_text(c))
    return ''.join(out)
def clean(t):
    t=t.replace('\xa0',' ').replace('­','')
    t=re.sub(r'\*\*(\s*)\*\*','\\1',t)
    t=re.sub(r'[ \t]+',' ',t); t=re.sub(r' *\n *','\n',t); t=re.sub(r'\n{2,}','\n',t); t=re.sub(r' ([,.;:!?)])',r'\1',t); t=re.sub(r'\( ','(',t)
    t=re.sub(r'\*\*\s*\*\*','',t)
    return t.strip()
def blocks(el, skip=lambda e: False):
    res=[]
    def walk(e):
        if skip(e): return
        has_block=any(isinstance(c,Tag) and c.name in BLOCK and c.name!='br' for c in e.children)
        if has_block:
            buf=[]
            for c in e.children:
                if isinstance(c,Tag) and c.name in BLOCK and c.name!='br':
                    if ''.join(buf).strip(): res.append(clean(''.join(buf)))
                    buf=[]; walk(c)
                elif isinstance(c,NavigableString): buf.append(str(c))
                elif isinstance(c,Tag):
                    if not skip(c): buf.append(inline_text(c) if c.name!='a' else inline_text(BeautifulSoup(str(c),'html.parser')))
            if ''.join(buf).strip(): res.append(clean(''.join(buf)))
        else:
            t=clean(inline_text(e))
            if t: res.append(t)
    walk(el)
    return [r for r in res if r and r not in ('*',)]
def price_txt(t): return ' '.join(t.split())
# ---------- listings
cats=[]; product_cat={}
for key,src in CATS:
    pages=[n for n,u in idx.items() if n==src or n.startswith(src+'__Q')]
    pages.sort(key=lambda n: int(re.search(r'page=(\d+)',idx[n]).group(1)) if 'page=' in idx[n] else 0)
    s0=soup(pages[0]); pane=s0.select_one('.pane-page-content')
    title=' '.join(pane.select_one('.pane-title').get_text().split())
    hdr=pane.select_one('.view-header'); intro=blocks(hdr) if hdr else []
    items=[]
    for n in pages:
        for row in soup(n).select('.pane-page-content .views-row'):
            a=row.select_one('.views-field-field-image-fid a')
            it={'title':' '.join(row.select_one('.views-field-title').get_text().split())}
            if a: it['slug']=route(a['href']).split('/')[-1]
            i=row.select_one('.views-field-field-image-fid img'); it['image']=img(i['src']) if i else None
            i=row.select_one('.views-field-field-slice-image-fid img'); it['sliceImage']=img(i['src']) if i else None
            pr=row.select_one('[class*="views-field-field-unit-cost"]')
            if pr: it['price']=price_txt(pr.get_text())
            php=row.select_one('.views-field-phpcode')
            if php:
                it['sizes']=[' '.join(x.split()) for x in php.get_text('\n').split('\n') if x.strip()]
            if it.get('slug'): product_cat[it['slug']]=key
            items.append(it)
    cats.append({'key':key,'title':title,'intro':intro,'items':items})
# ---------- product detail pages
products={}
for n,u in idx.items():
    if not n.startswith('content__'): continue
    slug=n[9:]
    if slug in ('kiegeszitok','ujdonsag','informacio','parkolas'): continue
    s=soup(n); pane=s.select_one('.pane-page-content'); content=pane.select_one('.content')
    p={'slug':slug,'title':' '.join(pane.select_one('.pane-title').get_text().split()),'category':product_cat.get(slug)}
    i=content.select_one('.field-field-image img'); p['image']=img(i['src']) if i else None
    i=content.select_one('.field-field-slice-image img'); p['sliceImage']=img(i['src']) if i else None
    pr=content.select_one('.field[class*="field-field-unit-cost"]')
    if pr: p['price']=price_txt(pr.get_text())
    sizes=[]
    for fs in content.select('fieldset.content-multigroup-wrapper'):
        a=fs.select_one('.field-field-slice'); b=fs.select_one('.field-field-cost')
        sizes.append({'slices':' '.join(a.get_text().split()) if a else '', 'price':' '.join(b.get_text().split()) if b else ''})
    p['sizes']=sizes
    tbl=content.find('table')
    if tbl:
        rows=[[blocks(td) for td in tr.select('td,th')] for tr in tbl.select('tr')]
        rows=[[c for c in r if c] for r in rows]; rows=[r for r in rows if r]
        if len(rows)>=2 and 'rendelés' in ' '.join(rows[0][0]).lower():
            p['pickup']=[{'order':' '.join(rows[0][k]),'pickup':' '.join(rows[1][k])} for k in range(1,min(len(rows[0]),len(rows[1])))]
        else: p['table']=rows
    def skip(e):
        if not isinstance(e,Tag): return False
        cl=' '.join(e.get('class',[]))
        return e.name in ('table','fieldset') or 'field-field-' in cl or 'meta' in cl.split()
    p['body']=blocks(content,skip)
    products[slug]=p
# ---------- kiegeszitok (price list)
s=soup('content__kiegeszitok'); pane=s.select_one('.pane-page-content .content')
kieg=blocks(pane)
def merge(lines):
    out=[]
    for l in lines:
        if out and not re.search(r'[.!?:]$',out[-1]) and re.match(r'^[a-záéíóöőúüű(\[]',l): out[-1]+=' '+l
        else: out.append(l)
    return out
for p_ in products.values():
    if p_.get('table'): p_['table']=[[merge(c) for c in r] for r in p_['table']]
json.dump({'categories':cats,'products':products,'kiegeszitok':kieg},open(PROJ+'/src/data/catalog.json','w'),ensure_ascii=False,indent=1)
# special pages raw blocks for manual structuring
sp={}
for n in ['tekercsek','karacsony__szaloncukrok','karacsony','elerhetosegek','index']:
    s=soup(n); pane=s.select_one('.pane-page-content')
    sp[n]={'imgs':[img(i.get('src')) for i in pane.select('img')],'blocks':blocks(pane)}
json.dump(sp,open(D+'/special.json','w'),ensure_ascii=False,indent=1)
print(len(cats),'cats',sum(len(c['items']) for c in cats),'items',len(products),'products',len(os.listdir(IMGOUT)),'imgs')
