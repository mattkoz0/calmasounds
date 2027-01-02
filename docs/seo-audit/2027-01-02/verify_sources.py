import sys,json,subprocess,csv
from pathlib import Path
sys.path.insert(0,str(Path.home()/'.play-reader'))
import sc
p=Path(sys.argv[1])
def git(part):return json.loads(subprocess.check_output(['gh','api','repos/mattkoz0/calmasounds/deployments'+part]))
with (p/'deploys.csv').open('w',newline='') as f:
 w=csv.writer(f);w.writerow(['created','sha','success_time'])
 for d in git('?environment=Production&per_page=15'):
  t=next((x['created_at'] for x in git('/'+str(d['id'])+'/statuses') if x['state']=='success'),None)
  w.writerow([d['created_at'],d['sha'][:7],t])
site='sc-domain:calmasounds.com'
rows=json.loads(Path(sys.argv[2]).read_text('utf-8-sig'))
with (p/'repeat_inspection.csv').open('w',newline='',encoding='utf-8-sig') as f:
 w=csv.writer(f);w.writerow(['URL','previous','fresh','lastCrawl'])
 for i in rows:
  u=i['url'];path=u.split('.com')[-1]
  if path.count('/')<=1 or path.endswith('/sleep-sounds-app'):
   r=sc.api.urlInspection().index().inspect(body=dict(inspectionUrl=u,siteUrl=site,languageCode='en-US')).execute(num_retries=3)['inspectionResult']['indexStatusResult']
   w.writerow([u,i['result']['indexStatusResult']['verdict'],r['verdict'],r.get('lastCrawlTime')]);f.flush()
