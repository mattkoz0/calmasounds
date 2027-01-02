from pathlib import Path
import datetime as dt,csv,sys
sys.path.insert(0,str(Path.home()/'.play-reader'))
import sc
site='sc-domain:calmasounds.com'
out=Path(sys.argv[1]).resolve()
out.mkdir(exist_ok=True)
today=dt.date.today()
def get(name,a,b,d,t='web',state='final'):
 dims=d.split()
 rows=[]
 while True:
  body=dict(startDate=str(a),endDate=str(b),dimensions=dims,type=t,dataState=state,rowLimit=25000,startRow=len(rows))
  r=sc.api.searchanalytics().query(siteUrl=site,body=body).execute(num_retries=5)
  if r.get('metadata'): print(r['metadata'])
  batch=r.get('rows',[])
  rows+=batch
  if len(batch)<25000:break
 with (out/(name+'.csv')).open('w',newline='',encoding='utf-8-sig') as file:
  w=csv.writer(file)
  w.writerow(dims+['clicks','impressions','ctr','position'])
  for x in rows:w.writerow(x.get('keys',[])+[x.get(k) for k in ['clicks','impressions','ctr','position']])
 print(name,len(rows),flush=True)
 return rows
day=dt.timedelta(days=1)
start=today-490*day
get('recent',today-10*day,today,'date',state='all')
dates=get('dates',start,today,'date')
end=dt.date.fromisoformat(dates[-1]['keys'][0])
print(end)
for n in [0,28,-28,90,-90,7,180]:
 b=end if n>=0 else end+n*day
 a=b-(abs(n)-1)*day if n else start
 for d in 'query;query page;page;country;device;query country;page country;page device;query device;query page country;query page device;date page;date query;date query page'.split(';'):
  get(str(n)+'_'+d.replace(' ','_'),a,b,d)
for t in ['image','video','news','discover','googleNews']:
 try:
  if get(t,start,end,'date',t):
   for d in ['page','query','device','country']:get(t+d,start,end,d,t)
 except Exception as e:print(type(e))

