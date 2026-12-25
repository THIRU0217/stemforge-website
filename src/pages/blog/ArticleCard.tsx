import { Link } from 'react-router-dom';
import type { Article } from 'virtual:blog';
import ImageNote from '@/components/feature/ImageNote';
import { categoryOf } from '@/blog/categories';
import { blogImage } from '@/blog/images';
import { formatDate } from '@/blog/store';

export default function ArticleCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  return (
    <article className={`card card-lift group relative flex h-full flex-col overflow-hidden ${featured ? 'lg:grid lg:grid-cols-2' : ''}`}>
      <div className="relative overflow-hidden bg-cloud">
        <img
          src={blogImage(article.image!)}
          alt={article.imageAlt}
          width={800}
          height={500}
          loading={featured ? undefined : 'lazy'}
          className={`w-full object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transform-none ${featured ? 'aspect-[16/10] h-full' : 'aspect-[16/10]'}`}
        />
        <ImageNote className="left-3 top-3" />
      </div>
      <div className={`flex flex-1 flex-col ${featured ? 'justify-center p-7 lg:p-12' : 'p-6'}`}>
        <p className="mb-3 flex flex-wrap items-center gap-2 text-xs font-medium">
          <span className="rounded-full bg-spark-soft px-3 py-1.5">{categoryOf(article.category)!.name}</span>
          {article.draft && <span className="rounded-full bg-ink px-3 py-1.5 text-white">Draft</span>}
          <span className="text-slate">
            {formatDate(article.date)} · {article.minutes} min read
          </span>
        </p>
        <h2 className={featured ? 'mb-3 text-2xl font-normal md:text-3xl' : 'mb-2 text-lg font-medium'}>
          {/* The whole card is clickable through this link. */}
          <Link to={`/blog/${article.slug}/`} className="after:absolute after:inset-0">
            {article.title}
          </Link>
        </h2>
        <p className="text-sm text-slate">{article.description}</p>
      </div>
    </article>
  );
}
