// Checks the built site against seo/keywords.json.  Usage: npm run check:seo -- [folder]
// To include drafts, first build with: BLOG_DRAFTS=1 OUT_DIR=/some/folder npm run build
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { join, relative, resolve } from 'node:path';
import matter from 'gray-matter';

const out = resolve(process.argv[2] ?? 'out');
const map = JSON.parse(readFileSync('seo/keywords.json', 'utf8'));
const failures = [];
const fail = (why) => failures.push(why);

// Serve the folder the way GitHub Pages does, so status codes are real.
const fileFor = (path) => {
  const clean = decodeURIComponent(path);
  const tries = clean.endsWith('/') ? [`${clean}index.html`] : [clean, `${clean}.html`];
  return tries.map((t) => join(out, t)).find((f) => existsSync(f) && statSync(f).isFile());
};
const server = createServer((req, res) => {
  const file = fileFor(new URL(req.url, 'http://x').pathname);
  res.writeHead(file ? 200 : 404);
  res.end(file ? readFileSync(file) : 'not found');
});
await new Promise((done) => server.listen(0, done));
const origin = `http://127.0.0.1:${server.address().port}`;
const pageCache = new Map();
async function page(path) {
  if (!pageCache.has(path)) {
    const res = await fetch(origin + path);
    pageCache.set(path, { status: res.status, html: await res.text() });
  }
  return pageCache.get(path);
}

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
const htmlFiles = walk(out).filter((f) => f.endsWith('.html'));
const urlOf = (file) => `/${relative(out, file)}`.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');

const unescape = (s) => s.replace(/&quot;/g, '"').replace(/&amp;/g, '&');

// --- every page -------------------------------------------------------------
const titles = new Map();
const descriptions = new Map();
for (const file of htmlFiles) {
  const url = urlOf(file);
  const html = readFileSync(file, 'utf8');
  if (/example\.com/.test(html)) fail(`${url}: mentions example.com`);
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) fail(`${url}: ${h1} H1 headings`);
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  const description = html.match(/<meta name="description" content="(.*?)"/)?.[1];
  if (!title) fail(`${url}: no title`);
  if (!description) fail(`${url}: no description`);
  for (const [seen, value, what] of [[titles, title, 'title'], [descriptions, description, 'description']]) {
    if (seen.has(value)) fail(`${url}: same ${what} as ${seen.get(value)}`);
    else seen.set(value, url);
  }
  if (url !== '/404') {
    if (!/<link rel="canonical" href="https:\/\/stemforgetechlabs\.com\//.test(html)) fail(`${url}: no canonical`);
    for (const tag of ['og:title', 'og:description', 'og:url', 'og:image'])
      if (!html.includes(`property="${tag}"`)) fail(`${url}: no ${tag}`);
  }
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json" data-seo>(.*?)<\/script>/gs)) {
    try {
      JSON.parse(json);
    } catch {
      fail(`${url}: structured data does not parse`);
    }
  }
  // The footer lists every keyword, each pointing where the map says.
  if (html.includes('<footer')) {
    const inFooter = new Map(
      [...html.matchAll(/<a [^>]*data-footer-kw="(\d+)"[^>]*>/g)].map((m) => [Number(m[1]), unescape(m[0].match(/href="([^"]*)"/)?.[1] ?? '')]),
    );
    for (const k of map.keywords)
      if (inFooter.get(k.id) !== (map.holds[k.link]?.use ?? k.link)) fail(`${url}: footer link for keyword ${k.id} is missing or wrong`);
  }
  // Internal links and in-page anchors.
  for (const [, raw] of html.matchAll(/<a [^>]*href="([^"]*)"/g)) {
    const href = unescape(raw);
    if (href === '#' || href === '') fail(`${url}: empty link`);
    if (!href.startsWith('/') && !href.startsWith('#')) continue;
    const [path, hash] = href.split('#');
    const target = await page(path || url);
    if (target.status !== 200) fail(`${url}: broken link ${href}`);
    else if (hash && !target.html.includes(`id="${hash}"`)) fail(`${url}: no #${hash} on ${path || url}`);
  }
}
if (!existsSync(join(out, '404.html'))) fail('404.html is missing');
if ((await fetch(`${origin}/no-such-page`)).status !== 404) fail('unknown address does not give 404');
for (const name of ['sitemap.xml', 'robots.txt', 'rss.xml']) if (!existsSync(join(out, name))) fail(`${name} is missing`);
const sitemap = existsSync(join(out, 'sitemap.xml')) ? readFileSync(join(out, 'sitemap.xml'), 'utf8') : '';
for (const [, loc] of sitemap.matchAll(/<loc>https:\/\/stemforgetechlabs\.com(.*?)<\/loc>/g))
  if ((await page(loc)).status !== 200) fail(`sitemap lists ${loc}, which is not 200`);

// --- articles ---------------------------------------------------------------
const articles = readdirSync('content/blog')
  .filter((f) => f.endsWith('.md'))
  .map((f) => matter(readFileSync(join('content/blog', f), 'utf8')))
  .map((m) => ({ ...m.data, content: m.content, id: null }));
const rows = [];
for (const a of articles) {
  const url = `/blog/${a.slug}/`;
  const built = await page(url);
  const published = a.draft === false;
  if (published && built.status !== 200) fail(`${url}: published but not built`);
  if (published && a.content.includes('class="gap"')) fail(`${url}: published with an unfilled gap`);
  const links = [...a.content.matchAll(/\]\(kw:(\d+)\)/g)].map((m) => Number(m[1]));
  if (links.length + 1 > 5) fail(`${url}: ${links.length + 1} keyword links`);
  if (new Set(links).size !== links.length) fail(`${url}: a keyword is linked twice`);
  if (/^#{1,6} .*\]\(kw:/m.test(a.content)) fail(`${url}: keyword link in a heading`);
  if (built.status === 200) {
    const inPage = (built.html.match(/data-kw="/g) ?? []).length;
    if (inPage !== links.length + 1) fail(`${url}: ${inPage} keyword links in the page, expected ${links.length + 1}`);
  }
  rows.push({ slug: a.slug, links, published, gap: a.content.includes('class="gap"'), built: built.status === 200 });
}

// --- keywords ---------------------------------------------------------------
console.log(`\nChecked folder: ${out}\n\nKEYWORDS`);
const letter = new Map();
let ok = 0;
let waiting = 0;
for (const k of map.keywords) {
  const hold = map.holds[k.link];
  const href = hold?.use ?? k.link;
  const [path, hash] = href.split('#');
  const target = await page(path);
  const reachable = target.status === 200 && (!hash || target.html.includes(`id="${hash}"`));
  if (!reachable) fail(`keyword ${k.id}: ${href} is not reachable`);

  const brand = k.articles.includes('all');
  const linking = brand ? rows : rows.filter((r) => r.links.includes(k.id));
  if (!linking.length) fail(`keyword ${k.id} "${k.keyword}": no article links it`);
  const live = linking.filter((r) => r.published).length;
  if (hold) waiting += 1;
  else if (reachable && linking.length) ok += 1;
  const status = !reachable || !linking.length ? 'FAIL' : hold ? 'WAITING' : 'OK';
  const where = brand ? `all ${rows.length} articles` : linking.map((r) => r.slug).join(', ');
  console.log(
    `${String(k.id).padStart(2)}  ${status.padEnd(7)} ${k.keyword}\n      -> ${href} [${reachable ? 200 : target.status}]${
      hold ? `  (wanted ${k.link}, held until ${hold.until})` : ''
    }\n      linked from: ${where}${live ? '' : '  (draft only)'}`,
  );
}

console.log('\nARTICLES');
for (const r of rows)
  console.log(
    `${r.published ? 'published' : 'DRAFT    '}  ${r.links.length + 1} keyword links  ${r.gap ? 'needs your input  ' : ''}/blog/${r.slug}/${r.built ? '' : '  (not in this build)'}`,
  );

server.close();
console.log(`\n${htmlFiles.length} HTML files; ${map.keywords.length} keywords: ${ok} OK, ${waiting} waiting on confirmation.`);
if (failures.length) {
  console.log(`\nFAILED (${failures.length})\n${failures.map((f) => ` - ${f}`).join('\n')}`);
  process.exit(1);
}
console.log('All checks passed.');
