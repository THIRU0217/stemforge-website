import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { articles, type Article } from 'virtual:blog';
import Footer from '@/components/feature/Footer';
import BackToTop from '@/components/feature/BackToTop';
import PageHero from '@/components/feature/PageHero';
import Mark from '@/components/feature/Mark';
import { categoryOf } from '@/blog/categories';
import { blogImage } from '@/blog/images';
import { cachedArticle, formatDate, loadArticle } from '@/blog/store';
import { SITE_URL } from '@/seo/site';
import ArticleCard from './ArticleCard';
import ShareButtons from './ShareButtons';

export default function ArticlePage({ article }: { article: Article }) {
  const [body, setBody] = useState(() => cachedArticle(article.slug));
  useEffect(() => {
    loadArticle(article.slug).then(setBody);
  }, [article.slug]);

  const category = categoryOf(article.category)!;
  const others = articles.filter((a) => a.slug !== article.slug);
  const related = [...others.filter((a) => a.category === article.category), ...others.filter((a) => a.category !== article.category)].slice(0, 3);

  return (
    <div className="min-h-screen bg-paper">
      <PageHero image={blogImage(article.image!)}>
        <p className="mb-6 flex flex-wrap gap-2 text-xs font-medium">
          <Link to={`/blog/${category.slug}/`} className="rounded-full bg-spark px-3 py-1.5 text-ink">
            {category.name}
          </Link>
          {article.draft && <span className="rounded-full bg-white px-3 py-1.5 text-ink">Draft: not published</span>}
        </p>
        <h1 className="h1 mb-6 max-w-[24ch]">{article.title}</h1>
        <p className="mb-6 max-w-[60ch] text-base text-mist md:text-lg">{article.description}</p>
        <p className="text-sm text-mist">
          By {article.author} · Published {formatDate(article.date)} · Updated {formatDate(article.updated)} · {article.minutes} min read
        </p>
      </PageHero>

      <article className="section relative z-10 -mt-11 rounded-t-panel bg-white">
        <div className="wrap grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            {!!body?.toc.length && (
              <nav aria-label="Contents" className="rounded-card bg-paper p-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate">Contents</p>
                <ul className="space-y-2.5 text-sm">
                  {body.toc.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="hover:underline">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </aside>

          <div className="max-w-[68ch]">
            <div className="prose-article" dangerouslySetInnerHTML={{ __html: body?.html ?? '' }} />

            {!!body?.sources.length && (
              <section aria-labelledby="sources" className="mt-12 border-t border-line pt-8">
                <h2 id="sources" className="mb-4 text-xl font-medium">
                  Sources
                </h2>
                <ul className="space-y-2 text-sm">
                  {body.sources.map((source) => (
                    <li key={source.url}>
                      <a href={source.url} target="_blank" rel="noopener" className="break-words text-amber-text underline">
                        {source.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
              <ShareButtons url={`${SITE_URL}/blog/${article.slug}/`} title={article.title} />
              <Link to="/#contact" className="btn btn-spark">
                Book a Free Demo
              </Link>
            </div>

            <div className="mt-10 flex items-start gap-4 rounded-card bg-paper p-6">
              <Mark className="mt-1 h-6 w-6 shrink-0" />
              <div>
                <p className="font-medium">
                  <Link to="/" data-kw="36" className="underline">
                    STEMForge Tech Labs (Stem Forge Tech Labs)
                  </Link>
                </p>
                <p className="mt-1 text-sm text-slate">STEAM, AI and robotics education for schools, based in Puducherry, India.</p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section">
          <div className="wrap">
            <h2 className="h2 mb-10">Related articles</h2>
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <ArticleCard article={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <Footer />
      <BackToTop />
    </div>
  );
}
