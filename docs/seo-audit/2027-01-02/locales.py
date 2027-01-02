from extra import *
def trylang(x):
 lang,slug=x
 r=get(base+'/'+slug,headers={'Accept-Language':lang})
 return dict(slug=slug,lang=lang,final=r.url,status=r.status_code,redirects=[h.status_code for h in r.history])
with cf.ThreadPoolExecutor(3) as pool:
 save('language_redirects',list(pool.map(trylang,[(l,s)for l in ['en','pl','de','es','fr','pt-BR','ja','ko']for s in ('pink-noise-app','rain-sounds-app')])))
for u in ['https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url='+base,'https://chromeuxreport.googleapis.com/v1/records:queryRecord']:
 try:
  r=requests.get(u,timeout=18) if 'pagespeed' in u else requests.post(u,json={'origin':base},timeout=12);print(u,r.status_code)
 except requests.RequestException:print('timeout')
