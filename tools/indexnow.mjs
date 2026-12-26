// Notify IndexNow search engines (Bing, Yandex, Seznam, Naver…) about changed URLs.
// Run after a production deploy is live:
//   npm run indexnow                 -> every URL in the live sitemap.xml
//   npm run indexnow -- <url> [...]  -> only the given URLs
// The key is public by design; it is served from /<key>.txt.
const KEY = "fa49a5e2590c97672d065cf82154020a";
const HOST = "www.calmasounds.com";
const ORIGIN = `https://${HOST}`;

let urls = process.argv.slice(2);
if (!urls.length) {
  const xml = await (await fetch(`${ORIGIN}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}
urls = [...new Set(urls)].filter((u) => u.startsWith(ORIGIN));
if (!urls.length) {
  console.error("No URLs to submit.");
  process.exit(1);
}

const keyCheck = await fetch(`${ORIGIN}/${KEY}.txt`);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
  console.error(`Key file ${ORIGIN}/${KEY}.txt is not live yet — deploy first.`);
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: submitted ${urls.length} URLs -> HTTP ${res.status} ${res.statusText}`);
if (res.status >= 400) {
  console.error(await res.text());
  process.exit(1);
}
