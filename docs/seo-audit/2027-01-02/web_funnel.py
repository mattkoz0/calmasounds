"""Run via ~/.play-reader/venv/Scripts/python.exe after read access to the matching stream."""
from pathlib import Path
import sys, csv, re
sys.path.insert(0,str(Path.home()/'.play-reader'))
import ga
from google.auth.transport.requests import AuthorizedSession
session=AuthorizedSession(ga.creds)
api='https://analyticsadmin.googleapis.com/v1beta/'
def pages(path,key):
    token=None
    while True:
        response=session.get(api+path,params={'pageToken':token},timeout=30)
        if not response.ok: raise SystemExit('Admin unavailable '+str(response.status_code))
        data=response.json()
        yield from data.get(key,[])
        token=data.get('nextPageToken')
        if not token: break
def find():
    for account in pages('accountSummaries','accountSummaries'):
        for item in account.get('propertySummaries',[]):
            prop=item['property']
            if prop.endswith('548124867'):continue
            for stream in pages(prop+'/dataStreams','dataStreams'):
                if stream.get('webStreamData',{}).get('measurementId')=='G-DKG7861ZMZ':
                    return prop.split('/')[-1],stream['name'].split('/')[-1]
    raise SystemExit('No matching stream G-DKG7861ZMZ')
prop,stream=find()
out=Path.home()/'calma-private-20270102'
out.mkdir(exist_ok=True)
ga.date_range=lambda days:{'start_date':'2026-12-03','end_date':'2026-12-30'}
def report(dims,metrics,event=None,organic=True):
    filters=[('streamId',stream)]
    if organic:filters.append(('sessionDefaultChannelGroup','Organic Search'))
    _,rows=ga.run_report(prop,dims,metrics,28,event=event,where=filters,limit=100000)
    if len(rows)>=100000: raise RuntimeError('Paginate Data API before using this result')
    return rows
landings=report(['landingPage'],['sessions','engagedSessions'])
clicks={k:(e,s) for k,e,s in report(['landingPage'],['eventCount','sessions'],'store_click')}
redirects={k:e for k,e in report(['landingPage'],['eventCount'],'store_redirect')}
with open(out/'web_funnel.csv','w',encoding='utf-8-sig',newline='') as f:
    w=csv.writer(f)
    w.writerow(['landing','sessions','engaged','store_click','sessions_click','rate','redirect','installs','purchases'])
    for k,sessions,engaged in landings:
        e,s=clicks.get(k,(0,0))
        w.writerow([k,sessions,engaged,e,s,int(s)/int(sessions) if int(sessions) else '',redirects.get(k,0),'N/A','N/A'])
with open(out/'web_ai.csv','w',encoding='utf-8-sig',newline='') as f:
    w=csv.writer(f)
    w.writerow(['source','medium','sessions','engaged'])
    for row in report(['sessionSource','sessionMedium'],['sessions','engagedSessions'],organic=False):
        if row[1]=='referral' and re.search(r'(^|\.)(chatgpt\.com|chat\.openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai|grok\.com)$',row[0],re.I):
            w.writerow(row)
