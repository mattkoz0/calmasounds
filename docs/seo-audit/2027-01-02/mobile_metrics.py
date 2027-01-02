"""Run with ~/.play-reader/venv/Scripts/python.exe. Output outside the repo."""
from pathlib import Path
import sys,csv,datetime as dt
p=Path.home()/'.play-reader'
sys.path.insert(0,str(p))
import ga,play
from google.auth.transport.requests import AuthorizedSession
out=Path.home()/'calma-private-20270102'
out.mkdir(exist_ok=True)
s=AuthorizedSession(ga.creds)
api='https://analyticsadmin.googleapis.com/v1beta/'
resp=s.get(api+'accountSummaries',timeout=15)
print('admin',resp.status_code,resp.json().get('error',{}).get('status'))
for a in resp.json().get('accountSummaries',[]):
 for x in a.get('propertySummaries',[]):
  if 'color' in x['displayName'].lower() or x['property'].endswith('548124867'):continue
  for stream in s.get(api+x['property']+'/dataStreams',timeout=15).json().get('dataStreams',[]):
   if stream.get('webStreamData',{}).get('measurementId')=='G-DKG7861ZMZ':
    print('WEB',x['property'])
def export(n,d,m,f=()):
 try:
  h,r=ga.run_report("525157063",d.split(),m.split(),28,where=f,limit=100000)
  with open(out/('mobile_'+n+'.csv'),'w',encoding='utf-8-sig',newline='') as fp:
   w=csv.writer(fp);w.writerow(h);w.writerows(r)
  print(n,len(r),r[:2])
 except Exception as e: print(n,type(e).__name__)
ga.date_range=lambda days:{'start_date':'2026-12-03','end_date':'2026-12-30'}
export('platform','platform streamName','activeUsers newUsers totalRevenue purchaseRevenue totalAdRevenue')
export('country','countryId','activeUsers newUsers totalRevenue purchaseRevenue totalAdRevenue')
export('events','platform eventName','eventCount totalUsers')
export('sources','firstUserSource firstUserMedium firstUserCampaignName firstUserManualAdContent platform','newUsers activeUsers totalRevenue')
export('overall','','activeUsers newUsers totalRevenue purchaseRevenue totalAdRevenue')
try:
 for b in play.bucket_blobs('stats/', 'pl.mitysoft.calma'):
  if '202612' in b.name and ('store_performance' in b.name or 'overview' in b.name or 'utm' in b.name):
   print(b.name)
   (out/Path(b.name).name).write_text(play.decode_csv(b.download_as_bytes()),encoding='utf-8')
except Exception as e: print('Play',type(e).__name__)
ga.date_range=lambda days:{'start_date':'2026-07-04','end_date':'2026-12-30'}
export('website181','platform firstUserManualAdContent eventName','totalUsers eventCount totalRevenue',[('firstUserSource','website')])
ga.date_range=lambda days:{'start_date':'2026-12-03','end_date':'2026-12-28'}
export('paired','platform eventName','totalUsers eventCount')
