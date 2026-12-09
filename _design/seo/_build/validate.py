import json, collections, sys
d = json.load(open('/home/user/relative.dev/_design/seo/pages.json'))
pages = [x for x in d if x['type']=='page']; hubs=[x for x in d if x['type']=='hub']
err=[]
slugs = {x['slug'] for x in d}
def uniq(k):
    c = collections.Counter(x[k].lower() for x in d)
    for v,n in c.items():
        if n>1: err.append('dup %s: %s'%(k,v))
for k in ['slug','title','meta_description','h1','primary_keyword']: uniq(k)
if len(pages)!=100: err.append('pages=%d'%len(pages))
import re
for x in d:
    s=x['slug']
    if not re.fullmatch(r'/([a-z0-9-]+/)+', s): err.append('slug '+s)
    if len(x['title'])>60: err.append('title %d %s'%(len(x['title']),x['title']))
    if len(x['meta_description'])>155: err.append('meta %d %s'%(len(x['meta_description']),s))
    if len(x['meta_description'])<110: err.append('meta short %d %s'%(len(x['meta_description']),s))
    for r in x['related']:
        if r not in slugs: err.append('rel %s -> %s'%(s,r))
        if r==s: err.append('selfrel '+s)
    if not 3<=len(x['related'])<=5: err.append('relcount '+s)
    if x['hub']!='/' and x['hub'] not in slugs: err.append('hub %s -> %s'%(s,x['hub']))
    if x['type']=='page':
        if not 3<=len(x['secondary_keywords'])<=6: err.append('sk '+s)
        if not 6<=len(x['outline'])<=11: err.append('outline %d %s'%(len(x['outline']),s))
        if not 4<=len(x['faq_questions'])<=6: err.append('faq '+s)
        if not 3<=len(x['workflows'])<=5: err.append('wf '+s)
    for f in ['title','meta_description','h1','angle']:
        if '—' in x[f]: err.append('emdash '+s)
print('pages',len(pages),'hubs',len(hubs))
print('size',collections.Counter(x['size'] for x in pages))
print('groups',sorted(collections.Counter(x['writer_group'] for x in pages).items()))
print('cta',collections.Counter(x['cta'] for x in pages))
print('intent',collections.Counter(x['search_intent'] for x in pages))
print('outline>10',[ (x['slug'],len(x['outline'])) for x in pages if len(x['outline'])>10])
hk = collections.Counter(x['hub'] for x in pages); print('hub kids', dict(hk))
print('hubs without kids', [h['slug'] for h in hubs if h['slug'] not in hk and h['hub']!='/' and '/solutions/' not in h['slug']])
print('\n'.join(err) or 'OK'); sys.exit(1 if err else 0)
