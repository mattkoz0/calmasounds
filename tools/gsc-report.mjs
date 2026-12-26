// Compare two Search Console exports saved by sc.py into gsc_data/<date>/api/.
// Usage: node tools/gsc-report.mjs <newDir> <oldDir> <lastCompleteDate YYYY-MM-DD>
import fs from 'fs';

const [dir, old, end] = process.argv.slice(2);
if (!dir || !old || !end) {
  console.error('usage: node tools/gsc-report.mjs <newDir> <oldDir> <YYYY-MM-DD>');
  process.exit(1);
}
const BASE = 'https://www.calmasounds.com';
const LOCALES = /^\/(es|pl|de|fr|ko|ja|pt-BR)(\/|$)/;
const rows = (d, f) => (fs.existsSync(`${d}/${f}`) ? JSON.parse(fs.readFileSync(`${d}/${f}`, 'utf8')).rows || [] : []);
const short = (u) => u.replace(BASE, '') || '/';
const loc = (u) => short(u).match(LOCALES)?.[1] ?? 'en';
const typ = (u) => {
  const p = short(u);
  if (/\/blog(\/|$)/.test(p)) return 'blog';
  if (p === '/' || /^\/(es|pl|de|fr|ko|ja|pt-BR)$/.test(p)) return 'home';
  return 'product';
};
const addDays = (d, n) => {
  const x = new Date(`${d}T00:00:00Z`);
  x.setUTCDate(x.getUTCDate() + n);
  return x.toISOString().slice(0, 10);
};
const pos = (t) => (t.i ? (t.p / t.i).toFixed(1) : '-');
const acc = (t, r) => {
  t.c += r.clicks;
  t.i += r.impressions;
  t.p += r.position * r.impressions;
};
const zero = () => ({ c: 0, i: 0, p: 0 });

// Weekly trend
const weeks = {};
for (const r of rows(dir, 'perf_date_120d.json')) {
  const d = r.keys[0];
  if (d > end) continue;
  const w = addDays(d, -((new Date(`${d}T00:00:00Z`).getUTCDay() + 6) % 7));
  acc((weeks[w] ??= { ...zero(), n: 0 }), r);
  weeks[w].n++;
}
console.log('== weekly (Mon): clicks impressions avgPos days');
for (const [w, v] of Object.entries(weeks).slice(-12)) console.log(w, v.c, v.i, pos(v), v.n);

// 28 days vs previous 28 days by page
const curStart = addDays(end, -27);
const prevStart = addDays(end, -55);
console.log(`\n== cur ${curStart}..${end} vs prev ${prevStart}..${addDays(end, -28)}`);
const pages = {};
for (const r of rows(dir, 'perf_page_date_56d.json')) {
  const [u, d] = r.keys;
  if (d > end || d < prevStart) continue;
  pages[u] ??= { cur: zero(), prev: zero() };
  acc(pages[u][d >= curStart ? 'cur' : 'prev'], r);
}
for (const [name, fn] of [['lang', loc], ['type', typ]]) {
  const g = {};
  for (const [u, v] of Object.entries(pages)) {
    const k = fn(u);
    g[k] ??= { cur: zero(), prev: zero() };
    for (const w of ['cur', 'prev']) {
      g[k][w].c += v[w].c;
      g[k][w].i += v[w].i;
    }
  }
  console.log(`-- by ${name}: clicks cur/prev | impressions cur/prev`);
  const tot = { cc: 0, pc: 0, ci: 0, pi: 0 };
  for (const [k, v] of Object.entries(g).sort((a, b) => b[1].cur.c - a[1].cur.c)) {
    console.log(k.padEnd(8), v.cur.c, v.prev.c, '|', v.cur.i, v.prev.i);
    tot.cc += v.cur.c; tot.pc += v.prev.c; tot.ci += v.cur.i; tot.pi += v.prev.i;
  }
  console.log('TOTAL'.padEnd(8), tot.cc, tot.pc, '|', tot.ci, tot.pi);
}
console.log('-- top pages: clicks impressions pos | prev');
for (const [u, v] of Object.entries(pages).sort((a, b) => b[1].cur.c - a[1].cur.c || b[1].cur.i - a[1].cur.i).slice(0, 30))
  console.log(short(u).padEnd(55), v.cur.c, v.cur.i, pos(v.cur), '| prev', v.prev.c, v.prev.i, pos(v.prev));

// Low CTR at good positions
console.log('\n== low CTR: pos <= 12, impressions >= 100 (28d)');
for (const r of rows(dir, 'perf_page_28d.json').filter((r) => r.position <= 12 && r.impressions >= 100).sort((a, b) => a.ctr - b.ctr).slice(0, 12))
  console.log(short(r.keys[0]).padEnd(55), r.clicks, r.impressions, `${(100 * r.ctr).toFixed(1)}%`, r.position.toFixed(1));

// Queries
const q = rows(dir, 'perf_query_28d.json');
const qOld = Object.fromEntries(rows(old, 'perf_query_28d.json').map((r) => [r.keys[0], r]));
console.log(`\n== queries: ${q.length} (old ${Object.keys(qOld).length})`);
console.log('-- top by impressions: clicks impressions pos | old pos old impressions');
for (const r of [...q].sort((a, b) => b.impressions - a.impressions).slice(0, 30))
  console.log(r.keys[0].slice(0, 60).padEnd(60), r.clicks, r.impressions, r.position.toFixed(1), '| old', qOld[r.keys[0]]?.position.toFixed(1) ?? '-', qOld[r.keys[0]]?.impressions ?? '');
console.log('-- striking distance: pos 5-20, impressions >= 20');
for (const r of q.filter((r) => r.position >= 5 && r.position <= 20 && r.impressions >= 20).sort((a, b) => b.impressions - a.impressions).slice(0, 25))
  console.log(r.keys[0].slice(0, 60).padEnd(60), r.clicks, r.impressions, r.position.toFixed(1));
const long = q.filter((r) => r.keys[0].split(/\s+/).length >= 8);
console.log(`-- long conversational queries (8+ words): ${long.length}, clicks ${long.reduce((a, r) => a + r.clicks, 0)}, impressions ${long.reduce((a, r) => a + r.impressions, 0)}`);
for (const r of long.sort((a, b) => b.impressions - a.impressions).slice(0, 12)) console.log('  ', r.keys[0].slice(0, 100), r.impressions, r.position.toFixed(1));

// Index coverage
const ins = (d) => (fs.existsSync(`${d}/inspect.json`) ? Object.fromEntries(JSON.parse(fs.readFileSync(`${d}/inspect.json`, 'utf8')).map((x) => [x.url.replace(/\/$/, ''), x.result?.indexStatusResult || {}])) : null);
const n = ins(dir);
const o = ins(old);
if (n && o) {
  const ok = (m) => Object.values(m).filter((v) => v.verdict === 'PASS').length;
  console.log(`\n== indexed ${ok(n)}/${Object.keys(n).length} (old ${ok(o)}/${Object.keys(o).length})`);
  for (const fn of [loc, typ]) {
    const g = {};
    for (const [u, v] of Object.entries(n)) {
      const k = fn(u);
      g[k] ??= [0, 0, 0];
      g[k][1]++;
      if (v.verdict === 'PASS') g[k][0]++;
      if (o[u]?.verdict === 'PASS') g[k][2]++;
    }
    console.log(Object.entries(g).map(([k, v]) => `${k} ${v[0]}/${v[1]} (${v[2]})`).join(' | '));
  }
  for (const u of Object.keys(n)) if (n[u].verdict === 'PASS' && o[u]?.verdict !== 'PASS') console.log('  +', short(u));
  for (const u of Object.keys(n)) if (n[u].verdict !== 'PASS' && o[u]?.verdict === 'PASS') console.log('  -', short(u));
  for (const [u, v] of Object.entries(n)) if (v.googleCanonical && v.googleCanonical.replace(/\/$/, '') !== u) console.log('  canonical', short(u), '->', short(v.googleCanonical));
  for (const [u, v] of Object.entries(n)) if (v.verdict !== 'PASS' && !/zeskanowana|Crawled/.test(v.coverageState || '')) console.log('  other', short(u), v.coverageState);
}
