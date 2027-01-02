from pathlib import Path
import requests, re, time, concurrent.futures as cf, json, threading, os
from urllib.parse import urlparse,urljoin,unquote
from xml.etree import ElementTree as ET
root=Path(os.environ.get("AUDIT_PRIVATE",Path.home()/"calma-private-20270102"))
cache=root/"html"
cache.mkdir(parents=True,exist_ok=True)
base='https://www.calmasounds.com'
def path(u):return cache/((urlparse(u).path.strip('/').replace('/','__') or 'home')+'.html')
local=threading.local()
def get(u,**kw):
 if not hasattr(local,'s'): local.s=requests.Session()
 for i in range(3):
  try:
   local.s.cookies.clear();time.sleep(.16);r=local.s.get(u,timeout=12,**kw)
   if r.status_code<500 and r.status_code!=429:return r
  except requests.RequestException:pass
  time.sleep(2**i)
 return None
def check(u):
 r=get(u)
 if r is None:return {'url':u,'status':0}
 path(u).write_bytes(r.content)
 return {'url':u,'status':r.status_code,'final':r.url,'redirects':[x.status_code for x in r.history],'xrobots':r.headers.get('x-robots-tag',''),'cache':r.headers.get('cache-control',''),'vercel':r.headers.get('x-vercel-cache',''),'bytes':len(r.content)}
def urls():return [i.text for i in ET.parse(root/'sitemap.xml').findall('.//{*}url/{*}loc')]
if __name__=='__main__':
 for name in ['sitemap.xml','robots.txt','image-sitemap.xml','llms.txt']:
  r=get(base+'/'+name);print(name,r.status_code,len(r.content));(root/name).write_bytes(r.content)
 with cf.ThreadPoolExecutor(4) as pool:
  rows=list(pool.map(check,sorted(urls(),key=lambda x:bool(re.match('^/(pl|es|de|ja|ko|pt-BR|fr)(/|$)',urlparse(x).path)))))
 (root/'crawl.json').write_text(json.dumps(rows))

