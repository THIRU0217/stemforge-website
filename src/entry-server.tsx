import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import Shell from './Shell';
import { articleSlug, loadArticle } from './blog/store';
import { articles } from 'virtual:blog';
import { allPaths, headFor } from './seo/head';

export { allPaths, headFor, articles };
export { SITE_URL } from './seo/site';

export async function render(path: string) {
  const slug = articleSlug(path);
  if (slug) await loadArticle(slug);
  return renderToString(
    <StrictMode>
      <StaticRouter location={path} basename={__BASE_PATH__}>
        <Shell />
      </StaticRouter>
    </StrictMode>,
  );
}
