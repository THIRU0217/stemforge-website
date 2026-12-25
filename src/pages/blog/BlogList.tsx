import { useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import Footer from '@/components/feature/Footer';
import BackToTop from '@/components/feature/BackToTop';
import PageHero from '@/components/feature/PageHero';
import { categories, categoryOf, inCategory, pageCount, PER_PAGE } from '@/blog/categories';
import heroImage from '@/assets/ai/hero-solutions.webp';
import NotFound from '../NotFound';
import ArticleCard from './ArticleCard';

export default function BlogList() {
  const { slug, page: pageParam } = useParams();
  const { pathname } = useLocation();
  const [query, setQuery] = useState('');
  const category = slug ? categoryOf(slug) : undefined;
  const all = inCategory(slug);
  const pages = pageCount(all.length);
  const page = Number(pageParam ?? 1);
  if ((slug && !category) || !(page >= 1 && page <= pages)) return <NotFound />;

  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const found = all.filter((a) => {
    const text = [a.title, a.description, categoryOf(a.category)!.name, ...a.headings].join(' ').toLowerCase();
    return words.every((w) => text.includes(w));
  });
  const searching = words.length > 0;
  const shown = searching ? found : all.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const featured = !searching && page === 1 ? shown[0] : undefined;
  const root = category ? `/blog/${category.slug}/` : '/blog/';
  const pageLink = (n: number) => (n === 1 ? root : `${root}page/${n}/`);

  return (
    <div className="min-h-screen bg-paper">
      <PageHero image={heroImage} abstract>
        <h1 className="h1 mb-6 max-w-[22ch]">
          {category ? `${category.name}: STEM, robotics and AI in schools` : 'STEM, Robotics & AI Education News'}
        </h1>
        <p className="max-w-[60ch] text-base text-mist md:text-lg">
          {category
            ? category.description
            : 'News and plain-language guides on STEM, robotics and AI in schools: India, Tamil Nadu, CBSE and other countries.'}
        </p>
      </PageHero>

      <section className="section relative z-10 -mt-11 rounded-t-panel bg-paper">
        <div className="wrap">
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <nav aria-label="Blog categories" className="flex flex-wrap gap-2">
              {[{ slug: '', name: 'All' }, ...categories].map((c) => {
                const to = c.slug ? `/blog/${c.slug}/` : '/blog/';
                const current = (slug ?? '') === c.slug;
                return (
                  <Link
                    key={to}
                    to={to}
                    aria-current={current ? 'page' : undefined}
                    className={`btn !min-h-[44px] !px-5 !py-2 ${current ? 'btn-ink' : 'btn-outline'}`}
                  >
                    {c.name}
                  </Link>
                );
              })}
            </nav>
            <label className="relative block lg:w-72">
              <span className="sr-only">Search articles</span>
              <i className="ri-search-line pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate" aria-hidden="true"></i>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles"
                className="w-full rounded-full border border-slate/70 bg-white py-3 pl-11 pr-5 text-base focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink"
              />
            </label>
          </div>

          <p className="sr-only" role="status">
            {searching ? `${found.length} articles found` : ''}
          </p>

          {featured && (
            <div className="mb-6">
              <ArticleCard article={featured} featured />
            </div>
          )}
          {shown.length > 0 ? (
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {shown.slice(featured ? 1 : 0).map((article) => (
                <li key={article.slug}>
                  <ArticleCard article={article} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="card p-8 text-center text-slate">
              {searching ? 'No articles match your search.' : 'No articles published yet.'}
            </p>
          )}

          {!searching && pages > 1 && (
            <nav aria-label="Pages" className="mt-12 flex justify-center gap-2">
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <Link
                  key={n}
                  to={pageLink(n)}
                  aria-current={n === page ? 'page' : undefined}
                  aria-label={`Page ${n}`}
                  className={`btn !h-12 !w-12 !px-0 ${pathname.replace(/\/$/, '') === pageLink(n).replace(/\/$/, '') ? 'btn-ink' : 'btn-outline'}`}
                >
                  {n}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </section>
      <Footer />
      <BackToTop />
    </div>
  );
}
