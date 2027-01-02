from analysis_gsc import *
import math
def load(k):return pd.read_csv(p/(k+'.csv'),keep_default_na=False)
fields=json.loads((p/'fields.json').read_text('utf8'))
def band(x):
 return next((j for j,t in enumerate([1,2,3,5,10,15,20,30,50,100]) if x<=t+.000001),10)
bins='1 2 3 4–5 6–10 11–15 16–20 21–30 31–50 51–100 >100'.split()
curves=[]
def curve(a,k):
 a['b']=a.position.map(band)
 prior=a.clicks.sum()/a.impressions.sum()
 base={}
 for j in range(len(bins)):
  g=a[a.b==j];s=summary(g)
  base[j]=(s['clicks']+prior*300)/(s['impressions']+300)
  curves.append(dict(source=k,bin=bins[j],**s,smoothed=base[j]))
 for col in ['device','brand_group','lang','intent','family','country']:
  if col not in a:continue
  for (j,v),g in a.groupby(['b',col]):
   s=summary(g);curves.append(dict(source=k,bin=bins[j],segment=col,value=v,**s,smoothed=(s['clicks']+base[j]*500)/(s['impressions']+500)))
 return base
t=tagged(read(90,'query_device'));t['intent']=np.where(t.app==1,'app','other')
base=curve(t,'query_device')
curve(read(90,'query_country'),'query_country')
u=read(90,'page_device');u['lang']=u.page.map(lang);u['family']=u.page.map(family)
pc=curve(u,'page_device')
save(pd.DataFrame(curves),'curves')
def estimate(a,ref,key):
 a['bucket']=a.position.map(lambda x:bins[band(x)])
 a['expected_ctr']=a.position.map(lambda x:ref[band(x)])
 a['expected_clicks']=a.impressions*a.expected_ctr
 a['gap']=(a.expected_clicks-a.clicks).clip(lower=0)
 a['rank_only']=a.apply(lambda x:max(0,x.impressions*(ref[max(0,band(x.position)-1)]-x.expected_ctr)),axis=1)
 a['small']=a.impressions<50
 return a.sort_values('gap',ascending=False)
pages=estimate(read(28,'page'),pc,'page')
save(pages,'page_gaps')
q=estimate(load('query_change28').query('impressions>0').copy(),base,'query')
save(q,'ctr_gaps')
m=load('matches28')
m.loc[(m['query']=='free sleep sounds app no subscription')&m.page.str.endswith('/sleep-sounds-app'),'category']='B'
m.loc[m['query'].str.contains(r'\bmarket\b|^relax rain app$|picks up|records sleep|tracker|diga|cancelling'),'category']='G'
m.loc[(m['query']=='are there any free apps for creating custom sleep sound mixes?')&(m.normalized==0),'category']='B'
save(m,'matches28')
def multi(n):
 a=read(n,'query_page');a=a[a.duplicated('query',keep=False)].copy()
 g=a.groupby('query')
 for k in ['clicks','impressions']:a[k+'_share']=a[k]/g[k].transform('sum').replace(0,np.nan)
 daily=read(n,'date_query_page')
 daily['week']=((pd.to_datetime(daily.date)-pd.to_datetime(daily.date).min()).dt.days//7)
 weeks=daily.groupby(['query','week','page']).impressions.sum().reset_index()
 leaders=weeks.sort_values(['query','week','impressions'],ascending=[True,True,False]).drop_duplicates(['query','week'])
 a['leaders']=a['query'].map(leaders.groupby('query').page.agg(lambda x:' | '.join(path(u) or '/' for u in x)))
 a['sd_daily_position']=daily.groupby(['query','page']).position.std().reindex(pd.MultiIndex.from_frame(a[['query','page']])).values
 for k in ['country','device']:
  z=read(n,'query_page_'+k).sort_values('impressions',ascending=False).drop_duplicates(['query','page'])
  a=a.merge(z[['query','page',k]],how='left')
 def words(u):return set(re.findall(r'\w+',fields.get(u,{}).get('body','').lower()))
 first=a.loc[a.groupby('query').impressions.idxmax()].set_index('query').page
 a['dominant']=a['query'].map(first)
 a['Jaccard']=[len(words(u)&words(v))/max(1,len(words(u)|words(v))) for u,v in zip(a.page,a.dominant)]
 return a.sort_values('impressions',ascending=False)
c=multi(28);save(c,'cannibalization');save(multi(0),'multi_history')
best=m.drop_duplicates('query')[['query','page','category','target','normalized']]
a=q.merge(best,how='left')
a=a[~a.category.isin(['G','NA'])&a.page.notna()].copy()
a['risk']=np.where(a['query'].isin(c[c.impressions>=10].groupby('query').filter(lambda g:len(g)>=2)['query']),.8,.2)
a['fit']=np.where(a['query'].str.contains('tinnitus|adhd|bab(?:y|ies)|insomnia|calm mixer|market'),.35,np.where((a.sound+a.need+a.feature>0)|a['query'].str.contains('sleep|sound|calma'),1,.55))
a['install']=np.where(a.app==1,1,np.where(a.feature==1,.75,.22))
a['pro']=np.where(a.purchase==1,1,np.where(a.feature==1,.65,np.where(a.free==1,.22,.38)))
a['business']=100*(.4*a.fit+.4*a.install+.2*a.pro)
a['visibility']=np.log1p(a.impressions).clip(upper=6)/6
a['pos_strength']=np.select([a.position.between(4,10),a.position.between(10,20),a.position<4],[1,.8,.45],.25)
a['gap_strength']=(a.gap/2).clip(upper=1)
a['trend']=(.5+.5*a.delta/(a.impressions+a.impressions_prior+15)).clip(0,1)
a['deficit']=a.category.map(dict(A=1,B=.32,C=.85,D=.8,E=.1,F=.7)).fillna(0)
a['ease']=np.where(a.category.isin(['A','F']),.4,.85)
a['effort']=np.where(a.ease>.5,'S','M')
a['competition_proxy']=np.where(a.position>20,.85,np.where(a['compare']==1,.75,.55))
a['confidence']=100*(.65*(a.impressions/100).clip(upper=1)+.2*(a.impressions_prior>0)+.15*(a.clicks>0))
a['intent']=np.where(a.competitor==1,.45,np.where(a.question==1,.65,np.where(a.app+a.purchase+a.feature>0,1,.4)))
a['score']=10*a.visibility+9*a.pos_strength+9*a.gap_strength+6*a.trend+7*a.intent+10*a.fit+14*a.install+9*a.pro+7*a.deficit+5*a.ease+4*(1-a.competition_proxy)+5*(1-a.risk)+.05*a.confidence
a['business_variant']=.75*a.score+.25*a.business
a['traffic_variant']=.75*a.score+25*a.visibility
a=a.sort_values('score',ascending=False)
save(a,'keyword_opportunities')
b=a[a.impressions>=15]
for name,g in [('top50',b.head(50)),('top_install',b[(b.app==1)&(b.fit==1)].head(10)),('top_pro',a[(a.purchase==1)&(a.app==1)&(a.impressions>=3)].head(10)),('top_ctr',a[(a.impressions>=50)&(a.gap>0)&(a.position<=20)].nlargest(20,'gap')),('zero_mention_keywords',a[a.normalized==0]),('top_urls',b.drop_duplicates('page').head(20))]:save(g,name)
for k in ['business_variant','traffic_variant']:print(k,len(set(b.head(10)['query'])&set(b.nlargest(10,k)['query'])))
print(c['query'].nunique(),len(c),len(a))



