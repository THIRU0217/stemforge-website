import { loaders, type ArticleBody } from 'virtual:blog';

const cache = new Map<string, ArticleBody>();

export const cachedArticle = (slug: string) => cache.get(slug);

export async function loadArticle(slug: string) {
  if (!cache.has(slug) && loaders[slug]) cache.set(slug, (await loaders[slug]()).default);
  return cache.get(slug);
}

/** The article slug in a path, when the path is an article. */
export function articleSlug(path: string) {
  const slug = path.match(/^\/blog\/([a-z0-9-]+)\/?$/)?.[1];
  return slug && loaders[slug] ? slug : undefined;
}

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** "2026-12-25" as "25 December 2026", the same on the server and in every browser. */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${months[m - 1]} ${y}`;
}
