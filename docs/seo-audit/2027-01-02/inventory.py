from extra import *
import networkx as nx, collections as co
rows=json.loads((root/'all.json').read_text())
D={r['url']:r for r in rows}
SM={i.find('{*}loc').text:i for i in ET.parse(root/'sitemap.xml').getroot()}
A={}; E=[];G=nx.DiGraph();G.add_nodes_from(D);issues=[];text={};parts={}
def issue(u,x,p='P2'):issues.append(dict(url=u,issue=x,priority=p))
try: ET.parse(root/'image-sitemap.xml')
except ET.ParseError as e: issue(base+'/image-sitemap.xml',str(e),'P1')
for u,r in D.items():
 if r['status']!=200:issue(u,str(r['status']),'P1')
 if not path(u).exists():continue
 s=BeautifulSoup(path(u).read_bytes(),'lxml',from_encoding='utf-8')
 def val(css,attr):
  a=s.select_one(css);return a.get(attr,'') if a else ''
 m=s.main or s.body
 lang=s.html.get('lang')
 A[u]={a['hreflang']:norm(a['href']) for a in s.select('link[hreflang]')}
 schemas=[json.loads(i.text) for i in s.select('script[type*=ld]') if i.text]
 types=' '.join(str(i.get('@type')) for obj in schemas for i in obj.get('@graph',[obj]))
 parts[u]=[p.get_text(" ",strip=True) for p in m.select('p,li,h2,h3')]
 text[u]=m.get_text(" ",strip=True)
 h=s.select('h1')
 links=m.select('a[href*="apps.apple.com"],a[href*="play.google"]')
 r.update(sitemap=u in SM,lang=lang,canonical=val('link[rel=canonical]','href'),robots=val('meta[name=robots]','content'),hreflangs=len(A[u]),en=A[u].get('en',''),title=s.title.text if s.title else '',description=val('meta[name=description]','content'),h1=h[0].get_text(" ",strip=True) if h else '',h1s=len(h),h2=len(m.select('h2')),chars=len(text[u]),schema=types,audio=len(m.select('audio')),stores=len(links),cta=' | '.join(dict.fromkeys(i.get_text(' ',strip=True) for i in links)),screens=' '.join(set(re.findall(r'screenshots/\d+_([\w-]+)\.',unquote(str(m.select('img')))))),external=len(m.select('a[href^="http"]'))-len(links),tables=len(m.select('table')),examples=len(m.select('ol,ul')),lastmod=SM[u].findtext('{*}lastmod') if u in SM else '')
 if u in SM:
  if norm(r['canonical'])!=u:issue(u,'canonical','P1')
  if len(h)!=1:issue(u,'H1')
  if 'noindex' in (r['robots']+r['xrobots']).lower():issue(u,'noindex','P1')
  al={a.get('hreflang'):norm(a.get('href')) for a in SM[u].findall('{*}link')}
  if al!=A[u]:issue(u,'alternates HTML vs sitemap')
  if A[u].get(lang)!=u:issue(u,'self/lang')
  if A[u].get('x-default')!=A[u].get('en'):issue(u,'default')
 for a in s.select('a[href]'):
  v=norm(urljoin(u,a['href']))
  if v not in D:continue
  kind='footer' if a.find_parent('footer') else 'nav' if a.find_parent(['header','nav']) else 'context' if a.find_parent('main') else 'common'
  E.append(dict(source=u,target=v,anchor=a.get_text(' ',strip=True) or a.get('aria-label',''),kind=kind,href=a['href']))
  if u!=v:G.add_edge(u,v)
depth=nx.single_source_shortest_path_length(G,base)
pr=dict.fromkeys(D,1/len(D))
for j in range(90):
 sink=sum(pr[x] for x in D if not G.out_degree(x))
 pr={x:(.15+.85*sink)/len(D)+.85*sum(pr[y]/G.out_degree(y) for y in G.predecessors(x)) for x in D}
grams={u:set(t[i:i+10] for i in range(len(t)-9)) for u,t in text.items()}
for u,r in D.items():
 if u not in A:continue
 inc=[e for e in E if e['target']==u and e['source']!=u]
 cc=co.Counter(i['kind'] for i in inc)
 sim,v=max((len(grams[u]&g)/max(1,len(grams[u]|g)),v) for v,g in grams.items() if u!=v and D[v]['lang']==r['lang'])
 r.update(incoming=len(inc),refs=G.in_degree(u),context=cc['context'],footer=cc['footer'],nav=cc['nav'],common=cc['common'],context_ratio=round(cc['context']/max(1,len(inc)),3),outgoing=G.out_degree(u),depth=depth.get(u,''),pr=round(pr[u],7),nearest=v,jaccard=round(sim,3),en_blocks=sum(len(p)>35 and p in parts.get(r['en'],[]) for p in parts[u]) if r['lang']!='en' else 0)
 if u not in SM:continue
 if any(A.get(v,{}).get(r['lang'])!=u for v in A[u].values()):issue(u,'reciprocity')
 r['local_depth']=nx.single_source_shortest_path_length(G,base+('/'+r['lang'] if r['lang']!='en' else '')).get(u,'');
 if r['local_depth']=='':issue(u,'unreachable locally','P1')
 if r['context']==0:issue(u,'no editorial links','P2')
 for k in ['title','description','h1']:
  if not r[k] or sum(D[v].get(k)==r[k] for v in SM)>1:issue(u,'missing or duplicate '+k)
 if r['en_blocks']:issue(u,'identical paragraphs EN')
 if sim>.65:issue(u,'similarity')
for item in csv.DictReader(open('media_probes.csv',encoding='utf-8-sig')):
 if item['status']!='200':issue(item['url'],item['status'],'P1')
save('url_inventory',rows);save('internal_edges',E);save('technical_issues',issues)
(root/'parts.json').write_text(json.dumps(parts))
print(len(rows),co.Counter(i['issue'] for i in issues),co.Counter(i['status'] for i in rows))

