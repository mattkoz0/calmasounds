"""Intercept third parties and prevent actual store visits, use Chrome."""
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
import csv,json
with sync_playwright() as pw,open("tracking_check.csv","w",encoding='utf-8-sig',newline="") as out:
 w=csv.writer(out)
 w.writerow(["path","consent","tag","href","events"])
 b=pw.chromium.launch(channel="chrome",headless=True)
 for path,consent in [("/sleep-sounds-app","accepted"),("/ja/sleep-sounds-app","accepted"),("/pl/sleep-sounds-app","accepted"),("/best-sleep-sounds-app-without-subscription","accepted"),("/sleep-sounds-app","declined"),("/","accepted")]:
  p=b.new_page(locale="en-US",viewport={"width":390,"height":844})
  tags=[]
  def route(r):
   u=urlparse(r.request.url)
   if u.hostname=="www.calmasounds.com" and r.request.resource_type in ["document","script","stylesheet"]:return r.continue_()
   if u.hostname=="www.googletagmanager.com":tags.append(u.query);return r.fulfill(status=200,body="",content_type="text/javascript")
   r.abort()
  p.route("**/*",route)
  p.add_init_script("localStorage.setItem('cookie-consent','"+consent+"');document.addEventListener('click',e=>e.preventDefault(),true)")
  p.goto('https://www.calmasounds.com'+path+'?utm_source=audit&utm_campaign=example',wait_until='load')
  p.wait_for_timeout(1200)
  rows=p.evaluate("""()=>[...document.querySelectorAll('a[href]')].filter(a=>/apps.apple.com|play.google.com|\\/download/.test(a.href)).map(a=>{let i=window.dataLayer?.length||0;a.click();return [a.href,Array.from(window.dataLayer||[]).slice(i).map(x=>Array.from(x))]})""")
  for href,events in rows:w.writerow([path,consent,','.join(tags),href,json.dumps(events)])
  print(path,consent,tags,len(rows),sum(len(x[1]) for x in rows))
  p.close()
 b.close()

