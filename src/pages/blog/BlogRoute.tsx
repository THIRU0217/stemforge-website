import { useParams } from 'react-router-dom';
import { articles } from 'virtual:blog';
import ArticlePage from './ArticlePage';
import BlogList from './BlogList';

/** /blog/<something>/ is a category list or an article. */
export default function BlogRoute() {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);
  return article ? <ArticlePage key={article.slug} article={article} /> : <BlogList />;
}
