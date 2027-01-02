from analysis_gsc import *
import urllib.request
from functools import lru_cache
def norm(x):return ' '.join(re.findall(r'\w+',ud.normalize('NFKC',x).casefold().replace('whitenoise','white noise')))
stop=set('the is for i an of what how do does and to a are in on it with which you my der die das ist und für de la el que le à pour des czy jak na i w'.split())
syn={}
for line in ['application app applications apps aplikacja aplikacji aplikacje aplicativo aplicación appli','noise noises rauschens rauschen szum szumy ruido bruit ruído','brown braunes braunem braunen brauner brązowy','pink rosa rosanes','white weisses weissem weissen weisser weiss biały','rain rainfall regen pluie lluvia deszcz','sounds sound audio sonidos son sons dźwięki','sleep sleeping schlafen schlaf dormir snu sommeil sono','free gratis kostenlos kostenlose darmowa gratuit gratuita','mix mixer mixing mixes layer layering','offline disconnected','study studying lernen','difference vs unterschied vergleich','subscription subscriptions abo']:
 for x in line.split():syn[x]=line.split()[0]
@lru_cache(None)
def toks(x):
 return set(re.findall('[ぁ-鿿가-힣]|[^ぁ-鿿가-힣\\s]+',norm(x)))
def sem(x):return {syn.get(w,w) for w in toks(x)-stop}
fields={}
base='https://www.calmasounds.com/'
def extract(u):
 f=p/'html'/((path(u).replace('/','__') or 'home')+'.html')
 if not f.exists():
  if '_next' in u or '.png' in u:return
  try:
   with urllib.request.urlopen(u,timeout=10) as r:
    print('redirect',u,r.url)
    raw=r.read().decode()
  except Exception:return
 else:raw=f.read_text('utf8')
 s=BeautifulSoup(raw,'lxml');m=s.main or s.article
 if not m:return
 def join(k):return ' '.join(h.get_text(' ',strip=True) for h in m.select(k))
 data=' '.join(t.text for t in s.select('script[type="application/ld+json"]'))
 for t in m.select('script,style,footer,nav,header nav,[hidden],[aria-hidden=true],#more-apps,aside'):t.decompose()
 faq=' '.join(t.get_text(' ',strip=True) for t in m.select('section') if re.search('FAQ|frequent|häufig|preguntas|perguntas|questions|pytania|質問|질문',t.get_text(' ',strip=True)[:85],re.I))
 fields[u]=dict(title=s.title.text,description=(s.select_one('meta[name=description]') or {}).get('content',''),h1=join('h1'),h2=join('h2'),h3=join('h3'),intro=m.p.get_text(' ',strip=True) if m.p else '',body=m.get_text(' ',strip=True),faq=faq,alt=' '.join(t.get('alt','') for t in m.select('img')),anchor=join('a'),schema=data)
a=read(0,'query_page')
for u in set(a.page)|set(pd.read_csv(p/'inspection_join.csv').page):extract(u)
(p/'fields.json').write_text(json.dumps(fields,ensure_ascii=False),encoding='utf8')
def match(q,u):
 if u not in fields:return dict(category='NA',target=u)
 f=fields[u];n=norm(q);w=toks(q);i=w-stop or w;su=sem(q)
 def cov(x,y):return len(x&y)/max(len(x),1)
 b=f['body'];z={k:cov(i,toks(v)) for k,v in f.items()}
 t=tag(q)
 sc=cov(su,sem(b))
 target=u
 for pat,slug in [('offline|without wi','offline-sleep-sounds-app'),('subscription|pay once','best-sleep-sounds-app-without-subscription'),('rain.*white|white.*rain','blog/rain-sounds-vs-white-noise'),('nature sounds? app','nature-sounds-app'),('rain sounds? app','rain-sounds-app'),('white noise app','white-noise-app'),('brown noise app','brown-noise-app'),('sleep sounds? app','sleep-sounds-app'),('mixer','sound-mixer-app')]:
  if lang(u)=='en' and re.search(pat,n):target=base+slug;break
 exact=b.casefold().count(q.casefold());nm=norm(b).count(n)
 weak=any(n in norm(f[k]) for k in ['alt','schema','description','anchor'])
 cat='G' if n in ['android','free','ambas cosas','iphone','ios','app'] else 'F' if target!=u and sc<.9 else ('E' if z['h1']>=.6 or z['h2']>=.75 or nm>=2 else 'D') if nm else 'B' if sc>=.8 else 'C' if weak else 'A'
 if q=='how do sleep sound apps work offline?' and path(u)=='sleep-sounds-app':cat='A'
 return dict(category=cat,target=target,exact=exact,normalized=nm,token=cov(w,toks(b)),important=z['body'],semantic=sc,**z)
z=pd.concat([a,pd.DataFrame([match(q,u) for q,u in a[['query','page']].values])],axis=1)
save(z,'query_page_performance')
save(z.rename(columns={k:k+'_history' for k in ['clicks','impressions','ctr','position']}).merge(read(28,'query_page'),how='right').sort_values('impressions',ascending=False),'matches28')
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.cluster import MiniBatchKMeans
from threadpoolctl import threadpool_limits
with threadpool_limits(limits=1):
 t=read(0,'query');vec=TfidfVectorizer(analyzer='char_wb',ngram_range=(3,5),min_df=3)
 X=vec.fit_transform(t['query']);t['cluster']=MiniBatchKMeans(n_clusters=45,n_init=3,random_state=42).fit_predict(X)
 save(t,'clusters')
 save(pd.DataFrame([dict(cluster=k,examples=' | '.join(g.nlargest(5,'impressions')['query']),**summary(g)) for k,g in t.groupby('cluster')]).sort_values('impressions',ascending=False),'cluster_summary')
