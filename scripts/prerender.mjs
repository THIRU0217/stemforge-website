// Writes one HTML file per page, plus sitemap.xml, robots.txt and rss.xml.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const out = resolve(process.argv[2] ?? 'out');
const server = resolve('.ssr/entry-server.js');
const { render, headFor, allPaths, articles, SITE_URL } = await import(pathToFileURL(server));

const template = readFileSync(join(out, 'index.html'), 'utf8');
for (const mark of ['<!--head-->', '<div id="root"></div>']) {
  if (!template.includes(mark)) throw new Error(`index.html is missing ${mark}`);
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function headTags(head) {
  const meta = (key, name, content) => `<meta ${key}="${name}" content="${esc(content)}" />`;
  return [
    `<title>${esc(head.title)}</title>`,
    meta('name', 'description', head.description),
    meta('name', 'robots', head.noindex ? 'noindex, follow' : 'index, follow'),
    head.canonical && `<link rel="canonical" href="${esc(head.canonical)}" />`,
    meta('property', 'og:type', head.type),
    meta('property', 'og:site_name', 'STEMForge Tech Labs'),
    meta('property', 'og:title', head.title),
    meta('property', 'og:description', head.description),
    head.canonical && meta('property', 'og:url', head.canonical),
    meta('property', 'og:image', head.image),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', head.title),
    meta('name', 'twitter:description', head.description),
    meta('name', 'twitter:image', head.image),
    ...head.jsonLd.map((d) => `<script type="application/ld+json" data-seo>${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`),
  ]
    .filter(Boolean)
    .join('\n    ');
}

/** "/solutions" is served from solutions.html, "/blog/" from blog/index.html (as GitHub Pages does). */
const fileFor = (path) => (path.endsWith('/') ? `${path}index.html` : `${path}.html`).slice(1);

async function write(path, file, rootAttributes = '') {
  const body = await render(path);
  const html = template
    .replace('<!--head-->', () => headTags(headFor(path)))
    .replace('<div id="root"></div>', () => `<div id="root"${rootAttributes}>${body}</div>`);
  const target = join(out, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, html);
}

const paths = allPaths();
for (const path of paths) await write(path, fileFor(path));
await write('/404', '404.html', ' data-not-found');

const indexed = paths.map((path) => headFor(path)).filter((head) => !head.noindex);
writeFileSync(
  join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexed
    .map((h) => `  <url><loc>${esc(h.canonical)}</loc><lastmod>${h.updated}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`,
);
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

const published = articles.filter((a) => !a.draft);
writeFileSync(
  join(out, 'rss.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n<channel>\n  <title>STEMForge Blog</title>\n  <link>${SITE_URL}/blog/</link>\n  <description>STEM, robotics and AI education news for schools.</description>\n  <language>en-IN</language>\n${published
    .map(
      (a) =>
        `  <item>\n    <title>${esc(a.title)}</title>\n    <link>${SITE_URL}/blog/${a.slug}/</link>\n    <guid>${SITE_URL}/blog/${a.slug}/</guid>\n    <pubDate>${new Date(`${a.date}T00:00:00+05:30`).toUTCString()}</pubDate>\n    <description>${esc(a.description)}</description>\n  </item>\n`,
    )
    .join('')}</channel>\n</rss>\n`,
);

rmSync(resolve('.ssr'), { recursive: true, force: true });
console.log(`pre-rendered ${paths.length} pages and 404.html; ${indexed.length} in the sitemap; ${published.length} published articles`);
