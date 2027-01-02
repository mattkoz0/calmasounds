from extra import *
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',headless=True)
 p=b.new_page(locale='en-US',viewport={'width':390,'height':844},is_mobile=True)
 p.route("**/*",lambda route:route.continue_() if route.request.url.startswith(base) and '/_vercel/' not in route.request.url and route.request.resource_type not in ['image','font','media'] else route.abort())
 errs=[];p.on('pageerror',lambda e:errs.append(str(e)[:160]))
 rows=[]
 for u in [x for x in urls() if urlparse(x).path.count('/')<2 and len(urlparse(x).path)<7 or x.endswith(('/sleep-sounds-app','/white-noise-app','/sound-mixer-app','/blog/best-free-white-noise-app'))]:
  p.context.clear_cookies();errs.clear()
  try:
   p.goto(u,wait_until="load",timeout=17000);p.wait_for_timeout(450)
   targets=p.locator('a').evaluate_all("aa=>aa.map(a=>a.href)")
   rows.append(dict(url=u,final=p.url,h1=p.locator('h1').count(),overflow=p.evaluate('document.documentElement.scrollWidth>innerWidth'),important_links='|'.join(t for t in targets if any(x in t for x in ['/offline-sleep','/best-sleep-sounds-app-without','/calma-vs-'])),error=str(errs)))
   save('render_sample',rows)
  except Exception as e:print(str(e)[:80])
 b.close()
