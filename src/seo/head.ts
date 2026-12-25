import { articles } from 'virtual:blog';
import { categories, categoryOf, PER_PAGE, inCategory, pageCount } from '@/blog/categories';
import { blogImage } from '@/blog/images';
import { ORGANIZATION, SITE_URL } from './site';

export interface Head {
  title: string;
  description: string;
  canonical: string;
  noindex: boolean;
  type: 'website' | 'article';
  image: string;
  jsonLd: object[];
  /** Day the page last changed, for the sitemap. */
  updated: string;
}

/** The day the fixed pages were last edited. */
const PAGES_UPDATED = '2026-12-25';

interface Page {
  path: string;
  name: string;
  title: string;
  description: string;
}

export const pages: Page[] = [
  {
    path: '/',
    name: 'Home',
    title: 'STEM & STEAM Education Company in Puducherry | STEMForge',
    description:
      'NEP 2020 based STEAM, robotics and AI education for schools, with lab setup, teacher training and year-long academic integration.',
  },
  {
    path: '/solutions',
    name: 'Solutions',
    title: 'STEM, AI & Robotics Lab Setup for Schools | STEMForge',
    description:
      'STEM, AI and robotics lab setup for schools, with teacher training and student workshops. See what each lab includes and its price range.',
  },
  {
    path: '/academic-integration',
    name: 'Academic Integration',
    title: 'NEP 2020 STEAM & AI Curriculum for Schools | STEMForge',
    description:
      'A 12-month plan to bring STEAM, robotics, coding and AI into CBSE, ICSE and State Board classrooms in line with NEP 2020.',
  },
  {
    path: '/testimonials',
    name: 'Testimonials',
    title: 'College & Corporate Training Stories | STEMForge',
    description:
      'Embedded systems, Raspberry Pi, Python data analytics and Power BI training delivered for colleges and companies in Tamil Nadu and Puducherry.',
  },
  {
    path: '/composite-skill-lab/',
    name: 'Composite Skill Lab Guide',
    title: 'CBSE Composite Skill Lab Guide for Schools | STEMForge',
    description:
      'CBSE Composite Skill Lab rules, space, deadline, equipment and cost planning, explained for principals and school managements.',
  },
  {
    path: '/blog/',
    name: 'Blog',
    title: 'STEM, Robotics & AI Education News | STEMForge Blog',
    description:
      'News and plain-language guides on STEM, robotics and AI in schools: India, Tamil Nadu, CBSE and other countries.',
  },
];

const trim = (path: string) => (path.length > 1 ? path.replace(/\/+$/, '') : path);
const absolute = (path: string) => `${SITE_URL}${path}`;

function breadcrumbs(trail: [string, string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: absolute(path),
    })),
  };
}

const base = { noindex: false, type: 'website' as const, image: absolute('/og-image.png'), updated: PAGES_UPDATED };

/** A blog list: the whole blog or one category, at a given page number. */
function listHead(slug: string | undefined, page: number): Head | null {
  const category = slug ? categoryOf(slug) : undefined;
  if (slug && !category) return null;
  const list = inCategory(slug);
  if (page < 1 || page > pageCount(list.length)) return null;

  const root = category ? `/blog/${category.slug}/` : '/blog/';
  const path = page > 1 ? `${root}page/${page}/` : root;
  const main = pages.find((p) => p.path === '/blog/')!;
  const suffix = page > 1 ? ` (page ${page})` : '';
  const title = category ? category.title : main.title;

  const trail: [string, string][] = [['Home', '/'], ['Blog', '/blog/']];
  if (category) trail.push([category.name, root]);

  return {
    ...base,
    title: title.replace(' | ', `${suffix} | `),
    description: `${category ? category.description : main.description}${suffix}`,
    canonical: absolute(path),
    // An empty list is a thin page: keep it out of search until it has an article.
    noindex: list.length === 0,
    jsonLd: [breadcrumbs(trail)],
    updated: list.map((a) => a.updated).sort().pop() ?? PAGES_UPDATED,
  };
}

/** Search tags for a path. Unknown paths get the not-found tags. */
export function headFor(pathname: string): Head {
  const path = trim(pathname);
  const page = pages.find((p) => trim(p.path) === path);

  if (page && page.path !== '/blog/') {
    return {
      ...base,
      title: page.title,
      description: page.description,
      canonical: absolute(page.path),
      jsonLd:
        page.path === '/'
          ? [
              { '@context': 'https://schema.org', ...ORGANIZATION },
              {
                '@context': 'https://schema.org',
                '@type': 'WebSite',
                '@id': absolute('/#website'),
                url: absolute('/'),
                name: 'STEMForge Tech Labs',
                publisher: { '@id': ORGANIZATION['@id'] },
              },
            ]
          : [breadcrumbs([['Home', '/'], [page.name, page.path]])],
    };
  }

  const list = path.match(/^\/blog(?:\/([a-z0-9-]+?))??(?:\/page\/(\d+))?$/);
  if (list) {
    const head = listHead(list[1], Number(list[2] ?? 1));
    if (head) return head;
  }

  const article = articles.find((a) => path === `/blog/${a.slug}`);
  if (article) {
    const canonical = absolute(`/blog/${article.slug}/`);
    const category = categoryOf(article.category)!;
    const image = article.image ? absolute(blogImage(article.image)) : base.image;
    return {
      // Leave the brand off long titles so search results do not cut the headline.
      title: article.title.length > 52 ? article.title : `${article.title} | STEMForge`,
      description: article.description,
      canonical,
      noindex: article.draft,
      type: 'article',
      image,
      updated: article.updated,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: article.title,
          description: article.description,
          datePublished: article.date,
          dateModified: article.updated,
          mainEntityOfPage: canonical,
          image,
          author: { '@type': 'Organization', name: article.author, url: absolute('/') },
          publisher: { '@type': 'Organization', name: ORGANIZATION.name, logo: { '@type': 'ImageObject', url: ORGANIZATION.logo } },
        },
        breadcrumbs([['Home', '/'], ['Blog', '/blog/'], [category.name, `/blog/${category.slug}/`], [article.title, `/blog/${article.slug}/`]]),
      ],
    };
  }

  return {
    ...base,
    title: 'Page not found | STEMForge',
    description: 'This page does not exist. Go to the STEMForge Tech Labs home page.',
    canonical: '',
    noindex: true,
    jsonLd: [],
  };
}

/** Every address that gets its own HTML file. */
export function allPaths(): string[] {
  const lists = [undefined, ...categories.map((c) => c.slug)].flatMap((slug) => {
    const root = slug ? `/blog/${slug}/` : '/blog/';
    return Array.from({ length: pageCount(inCategory(slug).length) }, (_, i) => (i ? `${root}page/${i + 1}/` : root));
  });
  return [...pages.filter((p) => p.path !== '/blog/').map((p) => p.path), ...lists, ...articles.map((a) => `/blog/${a.slug}/`)];
}

export { PER_PAGE };
