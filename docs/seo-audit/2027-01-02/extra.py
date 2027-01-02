from crawl import *
from bs4 import BeautifulSoup
import csv
def save(f,rows):
 with open(f+'.csv','w',encoding='utf-8-sig',newline='') as h:
  w=csv.DictWriter(h,fieldnames=rows[0]);w.writeheader();w.writerows(rows)
def norm(u):return u.split('#')[0].split('?')[0].rstrip('/')
def probe(u):
 r=get(u,stream=True,headers={'Accept-Language':'pl-PL,pl;q=0.9'})
 if r is None:return dict(url=u,status=0,chain='',final='',robots='',mime='',size='',cache='',canonical='')
 with r:
  c=''
  if 'text/html' in r.headers.get('content-type',''):
   a=BeautifulSoup(r.content,'lxml').select_one('link[rel=canonical]')
   c=a.get('href') if a else ''
  return dict(url=u,status=r.status_code,chain=' '.join(str(h.status_code) for h in r.history),final=r.url,robots=r.headers.get('x-robots-tag',''),mime=r.headers.get('content-type',''),size=r.headers.get('content-length',''),cache=r.headers.get('cache-control',''),canonical=c)
if __name__=='__main__':
 rows=json.loads((root/'crawl.json').read_text())
 known=set(); assets=set(i.text for i in ET.fromstring((root/'image-sitemap.xml').read_bytes().replace(b'& ',b'&amp; ')).findall('.//{*}image/{*}loc'))
 with cf.ThreadPoolExecutor(4) as pool:
  while True:
   links=set()
   for row in rows.copy():
    u=row['url']
    if u in known:continue
    known.add(u)
    if not path(u).exists():continue
    s=BeautifulSoup(path(u).read_bytes(),'lxml')
    for a in s.select('a[href]'):
     v=norm(urljoin(u,a['href']))
     if v.startswith(base) and not re.search(r'\.\w+$',urlparse(v).path):links.add(v)
    for a in s.select('img[src],audio[src],source[src]'):
     v=urljoin(u,a['src'])
     if v.startswith(base):assets.add(v)
   if not links-known:break
   rows.extend(pool.map(check,sorted(links-known)))
  (root/'all.json').write_text(json.dumps(rows))
  save('http_probes',list(pool.map(probe,[base,base+'/',base+'/sleep-sounds-app/',base+'/?utm_source=test',base+'/seo-audit-no-such-page-643','http://calmasounds.com','http://www.calmasounds.com','https://calmasounds.com',base+'/en',base+'/pl/sleep-sounds-app',base+'/pl'])))
  assets.update(base+'/blog/'+x+'.jpg' for x in ('noise-colors','rain-sleep','sleep-mask'));save('media_probes',list(pool.map(probe,sorted(assets))))


