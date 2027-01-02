from extra import *
rows=[]
for f in sorted(root.glob('lh-*.json')):
 s=json.loads(f.read_text(encoding='utf8'));a=s['audits'];req=a['network-requests'].get('details',{}).get('items',[])
 def metric(k,n=0):return round(a.get(k,{}).get('numericValue',0),n) if req else ''
 def size(k):return round(sum(i.get('transferSize',0) for i in req if i.get('resourceType')==k or k=='all')/1024,1) if req else ''
 rows.append(dict(run=f.stem,url=s['requestedUrl'],final=s['finalDisplayedUrl'],version=s['lighthouseVersion'],error=s.get('runtimeError',{}).get('code',''),score=round(s['categories']['performance']['score']*100) if req else '',LCP=metric('largest-contentful-paint'),CLS=metric('cumulative-layout-shift',4),FCP=metric('first-contentful-paint'),TBT=metric('total-blocking-time'),TTFB=metric('server-response-time'),requests=len(req) if req else '',KiB=size('all'),JS=size('Script'),img=size('Image'),font=size('Font'),media=size('Media'),external=' '.join(sorted(set(urlparse(i['url']).netloc for i in req if not i['url'].startswith(base))))))
save('lab_results',rows)
for i in rows: print(i['run'],*[i[k]for k in ['score','LCP','CLS','TBT','TTFB','requests','KiB','JS','img','font','media','external']])
