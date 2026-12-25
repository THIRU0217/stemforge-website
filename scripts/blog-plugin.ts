import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import matter from 'gray-matter';
import { Marked } from 'marked';
import type { Plugin, ViteDevServer } from 'vite';

/**
 * Turns content/blog/*.md into modules the site can import.
 * Drafts are included only by `npm run dev`, or a build made with BLOG_DRAFTS=1 for review.
 */
const CATEGORIES = ['india', 'tamil-nadu', 'cbse', 'world', 'future-of-education'];
const REQUIRED = ['title', 'slug', 'description', 'category', 'date', 'updated', 'author', 'sources', 'image', 'image_alt'];
const MAX_KEYWORD_LINKS = 5;

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const idFor = (s: string) => s.toLowerCase().replace(/<[^>]+>|&[a-z#0-9]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const day = (value: unknown) => (value instanceof Date ? value.toISOString().slice(0, 10) : String(value));

export function readKeywords(root: string) {
  const map = JSON.parse(readFileSync(resolve(root, 'seo/keywords.json'), 'utf8'));
  /** Where keyword `id` points today: its own link, or the stand-in while the target is on hold. */
  const target = (id: number): string => {
    const entry = map.keywords.find((k: { id: number }) => k.id === id);
    if (!entry) throw new Error(`Unknown keyword id ${id}`);
    return map.holds[entry.link]?.use ?? entry.link;
  };
  return { map, target };
}

export function readArticles(root: string, includeDrafts: boolean) {
  const dir = resolve(root, 'content/blog');
  const { target } = readKeywords(root);
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.md')) : [];

  const articles = files.map((file) => {
    const { data, content } = matter(readFileSync(resolve(dir, file), 'utf8'));
    const fail = (why: string): never => {
      throw new Error(`content/blog/${file}: ${why}`);
    };
    for (const key of REQUIRED) if (!data[key]) fail(`front matter "${key}" is missing`);
    if (!CATEGORIES.includes(data.category)) fail(`unknown category "${data.category}"`);
    // Anything other than an explicit "false" stays a draft.
    const draft = data.draft !== false;
    if (!draft && content.includes('class="gap"')) fail('still has a "needs your input" gap, so it cannot be published');

    const toc: { id: string; text: string }[] = [];
    let keywordLinks = 0;
    let inHeading = false;
    const marked = new Marked({
      renderer: {
        heading({ tokens, depth }) {
          inHeading = true;
          const html = this.parser.parseInline(tokens);
          inHeading = false;
          const id = idFor(html);
          if (depth === 2) toc.push({ id, text: html.replace(/<[^>]+>/g, '') });
          return `<h${depth} id="${id}">${html}</h${depth}>\n`;
        },
        link({ href, tokens }) {
          const text = this.parser.parseInline(tokens);
          if (href.startsWith('kw:')) {
            if (inHeading) fail('keyword links are not allowed in headings');
            keywordLinks += 1;
            const id = Number(href.slice(3));
            return `<a href="${escape(target(id))}" data-kw="${id}">${text}</a>`;
          }
          const outside = /^https?:/.test(href);
          return `<a href="${escape(href)}"${outside ? ' target="_blank" rel="noopener"' : ''}>${text}</a>`;
        },
      },
    });

    const body = marked.parse(content, { async: false }) as string;
    // The author box adds one brand link to every article.
    if (keywordLinks + 1 > MAX_KEYWORD_LINKS) fail(`${keywordLinks + 1} keyword links; the limit is ${MAX_KEYWORD_LINKS}`);

    const words = body.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
    return {
      meta: {
        slug: String(data.slug),
        title: String(data.title),
        description: String(data.description),
        category: String(data.category),
        date: day(data.date),
        updated: day(data.updated),
        author: String(data.author),
        image: String(data.image),
        imageAlt: String(data.image_alt),
        draft,
        minutes: Math.max(1, Math.round(words / 200)),
        headings: toc.map((h) => h.text),
      },
      body: { html: body, toc, sources: data.sources as { title: string; url: string }[] },
      file,
    };
  });

  const slugs = articles.map((a) => a.meta.slug);
  const twice = slugs.find((s, i) => slugs.indexOf(s) !== i);
  if (twice) throw new Error(`Two articles use the slug "${twice}"`);

  return articles
    .filter((a) => includeDrafts || !a.meta.draft)
    .sort((a, b) => b.meta.date.localeCompare(a.meta.date) || a.file.localeCompare(b.file));
}

export default function blogPlugin(): Plugin {
  let root = '';
  let includeDrafts = false;

  return {
    name: 'stemforge-blog',
    configResolved(config) {
      root = config.root;
      includeDrafts = config.command === 'serve' || process.env.BLOG_DRAFTS === '1';
    },
    resolveId(id) {
      if (id === 'virtual:blog' || id.startsWith('virtual:blog-article/')) return `\0${id}`;
    },
    load(id) {
      if (!id.startsWith('\0virtual:blog')) return;
      const articles = readArticles(root, includeDrafts);
      if (id === '\0virtual:blog') {
        const loaders = articles
          .map((a) => `${JSON.stringify(a.meta.slug)}: () => import('virtual:blog-article/${a.meta.slug}')`)
          .join(',\n');
        return `export const articles = ${JSON.stringify(articles.map((a) => a.meta))};\nexport const loaders = {${loaders}};`;
      }
      const slug = id.slice('\0virtual:blog-article/'.length);
      const article = articles.find((a) => a.meta.slug === slug);
      return `export default ${JSON.stringify(article?.body ?? null)};`;
    },
    configureServer(server: ViteDevServer) {
      const watched = [resolve(root, 'content/blog'), resolve(root, 'seo/keywords.json')];
      server.watcher.add(watched);
      const refresh = (file: string) => {
        if (!watched.some((w) => file.startsWith(w))) return;
        for (const module of server.moduleGraph.idToModuleMap.values())
          if (module.id?.startsWith('\0virtual:blog')) server.moduleGraph.invalidateModule(module);
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.on('add', refresh).on('change', refresh).on('unlink', refresh);
    },
  };
}
