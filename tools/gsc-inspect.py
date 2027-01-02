# Parallel `sc.py inspect` (24 workers, well under the 600/min quota; about a minute instead of ~30).
# Usage: <play-reader venv python> tools/gsc-inspect.py gsc_data/<date>/api/inspect.json
import sys, json, threading, time
sys.path.insert(0, "C:/Users/mattk/.play-reader")
import sc
from googleapiclient.discovery import build
from concurrent.futures import ThreadPoolExecutor
SITE, OUT = "sc-domain:calmasounds.com", sys.argv[1]
loc = threading.local()
def one(url):
    if not hasattr(loc, "api"):
        c = sc.service_account.Credentials.from_service_account_file(sc.KEY, scopes=sc.SCOPES)
        loc.api = build("searchconsole", "v1", credentials=c, cache_discovery=False)
    err = None
    for n in range(3):
        try:
            r = loc.api.urlInspection().index().inspect(body={"inspectionUrl": url, "siteUrl": SITE, "languageCode": "pl"}).execute()
            return {"url": url, "result": r.get("inspectionResult", {})}
        except Exception as e:
            err = str(e)[:200]; time.sleep(2 * (n + 1))
    return {"url": url, "error": err, "result": {}}
t = time.time(); urls = sc.sitemap_urls(SITE)
with ThreadPoolExecutor(24) as ex: res = list(ex.map(one, urls))
json.dump(res, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
print(len(res), "urls, errors:", sum("error" in r for r in res), f"{time.time()-t:.0f}s")
