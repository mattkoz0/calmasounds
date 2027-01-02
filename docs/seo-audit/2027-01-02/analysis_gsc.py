from pathlib import Path
import pandas as pd,numpy as np,sys,json,re,unicodedata as ud
from collections import Counter
from urllib.parse import urlsplit,unquote
from bs4 import BeautifulSoup
p=Path(sys.argv[1]);out=Path(__file__).parent
def read(n,k):return pd.read_csv(p/f'{n}_{k}.csv',keep_default_na=False)
def save(a,f):a.to_csv(p/(f+'.csv'),encoding='utf-8-sig',index=False,float_format='%.6g')
def path(u):return unquote(urlsplit(u).path).strip('/')
def lang(u):
 x=path(u).split('/')[0]
 return x if x in 'de pl ko ja es fr pt-BR'.split() else 'en'
def family(u):
 x=path(u)
 return 'home' if not x or x==lang(u) else 'blog' if 'blog' in x else 'comparison' if 'vs-' in x else 'utility' if re.search('support|privacy|terms|press|bio|download',x) else 'landing'
def summary(a):
 c,i=a.clicks.sum(),a.impressions.sum()
 return dict(clicks=c,impressions=i,CTR=c/i if i else None,pos=(a.position*a.impressions).sum()/i if i else None)
def groups(a,k):
 return pd.DataFrame([{k:x,**summary(g)} for x,g in a.groupby(k)]).sort_values('clicks',ascending=False)
rules={
'app':r'\b(apps?|applications?|download|android|iphone|ios|ipad|play store|app store|aplikacj\w*|pobierz|herunterladen|aplicaci[oó]n|aplicativo|descargar|baixar|appli|télécharger)\b|アプリ|ダウンロード|어플|앱|다운로드',
'platform':'android|iphone|ipad|ios|안드로이드|아이폰|アンドロイド',
'offline':'offline|off-line|without (internet|wi.?fi)|no wi.?fi|airplane mode|bez internetu|ohne internet|sin internet|hors ligne|sans internet|sem internet|オフライン|오프라인',
'purchase':'subscription|one[ -]time|lifetime|no monthly|no recurring|pay once|buy once|ad[ -]?free|without ads|no ads|premium|pricing|price|cost|subskrypc|bez reklam|jednoraz|ohne abo|werbefrei|einmalkauf|sin suscrip|sin anuncios|pago único|sans abonnement|sans pub|achat unique|sem assinatura|sem anúncios|compra única|買い切り|広告なし|サブスク|구독|광고 없|평생',
'no_sub':'no subscription|without (a )?subscription|pay once|one.time|bez subskrypcji|ohne abo|sin suscrip|sans abonnement|sem assinatura|買い切り|구독 없',
'free':r'\bfree\b|no payment|without paying|darmow|bezpłat|za darmo|kostenlos|gratis|gr[aá]tis|gratuit|gratuit[ao]|無料|무료',
'competitor':'calm app|bettersleep|better sleep app|relax melodies|headspace|noisli|mynoise|dark noise|white noise lite|sleepa|sleep sounds by|alternat|similar to|instead of|zamiennik|ähnlich|parecido|similaire|代わり|代替|대안|비슷한',
'feature':'screen off|lock screen|background play|sleep timer|fade.?out|mix|custom|layer|no login|no account|without registration|w tle|minutnik|mikser|ohne konto|hintergrund|misch|temporizador|mezcla|sin cuenta|minuteur|mélang|sans compte|mistur|sem conta|タイマー|ミックス|バックグラウンド|타이머|믹스|백그라운드',
'sound':'noise|rain|thunder|ocean|fan |nature|forest|fireplace|water|ambient|binaural|brainwave|szum|deszcz|natury|rausch|regen|naturgeräusch|ruido|lluvia|naturaleza|bruit|pluie|nature|ruído|chuva|natureza|ノイズ|雨音|自然音|소음|빗소리|자연의 소리',
'need':'adhd|tinnitus|study|studying|focus|concentration|baby|newborn|insomnia|snor|neighbou?r|mask|block|deep sleep|fall asleep|anxiety|stress|meditat|relax|sen|spania|snu|uszne|nauki|schlaf|lernen|konzentration|dormir|sueño|estudiar|sommeil|étudier|sono|estudar|睡眠|眠|集中|수면|잠|집중',
'compare':r'\b(best|better|top|recommend\w*|compar\w*|difference|vs|versus|reviews?|worth it)|najlep|różnic|porówna|unterschied|vergleich|besser|mejor|diferencia|meilleur|différence|melhor|diferença|違い|おすすめ|比較|추천|차이|비교',
'problem':"how to|how can|what helps|can't sleep|cannot sleep|trouble sleeping|fall asleep faster|stay asleep|block out|drown out|stop hearing|mask sounds|jak zasnąć|zagłuszy|einschlafen|übertönen|cómo dormir|tapar|comment dormir|masquer|como dormir|abafar|眠れない|消す方法|잠이 안|차단",
'question':r'^(who|what|when|where|why|how|which|whose|whom|can|could|should|would|will|do|does|did|is|are|was|were|has|have|had|may|must|jak\w*|czy|co|dlaczego|wie|was|ist|welche\w*|warum|kann|qué|cómo|cuál|pourquoi|quel\w*|comment|est.ce|como|qual|o que|por que)\b|^[¿]|[?？]$|とは|ですか|なぜ|どう|무엇|어떻게|인가요',
'brand':r'calma[ .-]?sounds?|mitysoft|mit[y i]soft|calmaa app|calama sounds|\b(app calma|calma app|calma sleep)\b|カルマアプリ|칼마 앱',
'ambiguous':r'\bcalma\b'}
save(pd.DataFrame(list(rules.items()),columns=['segment','python_regex_I']),'regex')
def tag(q):
 q=ud.normalize('NFKC',q).casefold().strip()
 a={k:int(bool(re.search(v,q))) for k,v in rules.items()}
 a['feature']|=a['offline']
 a['brand_group']='brand' if a['brand'] else 'uncertain' if a['ambiguous'] else 'nonbrand'
 a['words']=None if re.search('[ぁ-鿿가-힣]',q) else len(q.split())
 return a
tags={q:tag(q) for q in read(0,'query')['query']}
def tagged(a):return pd.concat([a,pd.DataFrame([tags.get(q) or tag(q) for q in a['query']])],axis=1)
dates=pd.read_csv(p/'dates.csv')
tr=[];segments=[];series=[];langs=[]
for n in (7,28,-28,90,-90,180,0):
 a=dates.iloc[-abs(n):] if n>0 else dates.iloc[n*2:n] if n else dates
 q=tagged(read(n,'query'));u=read(n,'page')
 tr.append(dict(days=n,start=a.date.min(),end=a.date.max(),**summary(a),urls=len(u),queries=len(q),q_clicks=q.clicks.sum(),q_impr=q.impressions.sum(),**{'top'+str(b):sum(q.position<=b) for b in [3,5,10,20,50]}))
 u['lang']=u.page.map(lang);u['family']=u.page.map(family)
 langs.append(groups(u,'lang').assign(days=n))
 for k in ['family','lang','brand_group','device','country']:
  t=q if k=='brand_group' else u if k in u else read(n,k)
  for v,g in t.groupby(k):series.append(dict(days=n,segment=k,value=v,**summary(g)))
 masks={k:q[k]>0 for k in rules}
 masks.update({str(j)+'+':q.words>=j for j in [4,5,6,8,10]})
 for key,y in masks.copy().items():
  if key in ['offline','no_sub','free','sound','competitor','problem','platform','question','need']:masks['app+'+key]=y&masks['app']
  if key in ['offline','compare']:masks['question+'+key]=y&masks['question']
 masks['long+commercial']=masks['4+']&(masks['app']|masks['purchase'])
 masks['zero50']=(q.clicks==0)&(q.impressions>=50)
 masks['intent4-20']=(masks['app']|masks['purchase'])&q.position.between(4,20)
 z=tagged(read(n,'query_device'));z=z[(z.brand_group=='nonbrand')&(z.device=='MOBILE')]
 segments.append(dict(days=n,segment='nonbrand mobile',N=len(z),**summary(z)))
 for k,m in masks.items():segments.append(dict(days=n,segment=k,N=m.sum(),**summary(q[m])))
 if n in [28,90]:
  for key in ['query','page']:
   b=read(n,key).merge(read(-n,key),on=key,how='outer',suffixes=('','_prior')).fillna(0)
   b['delta']=b.impressions-b.impressions_prior
   b['state']=np.select([b.impressions_prior==0,b.impressions==0,b.delta>0,b.delta<0],['new','lost','up','down'],'flat')
   save(tagged(b) if key=='query' else b,key+'_change'+str(n))
save(pd.DataFrame(tr),'trends');save(pd.DataFrame(series),'segments');save(pd.DataFrame(segments),'intent');save(pd.concat(langs),'international_performance')
save(tagged(read(0,'query')),'all_keywords')
ng=Counter();im=Counter()
for q,i in read(0,'query')[['query','impressions']].values:
 w=re.findall(r'\w+',q.lower())
 for j in range(2,6):
  for g in set(' '.join(t) for t in zip(*(w[h:] for h in range(j)))):ng[g]+=1;im[g]+=i
save(pd.DataFrame([(g,k,im[g]) for g,k in ng.most_common() if k>=2],columns=['gram','queries','impressions']),'ngrams')
insp=json.loads(Path(sys.argv[2]).read_text('utf-8-sig'))
a=pd.DataFrame([dict(page=i['url'].rstrip('/')+('/' if not path(i['url']) else ''),**{k:v for k,v in i['result']['indexStatusResult'].items() if isinstance(v,str)}) for i in insp])
a['lang']=a.page.map(lang)
save(a.merge(read(28,'page'),on='page',how='left'),'inspection_join')
print(pd.DataFrame(tr).round(4).to_string(index=False))


