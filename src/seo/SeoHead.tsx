import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { headFor } from './head';

/** Keeps the tags in <head> right as the visitor moves between pages. The built files already carry them. */
export default function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const head = headFor(pathname);
    document.title = head.title;

    const set = (selector: string, create: () => HTMLElement, attribute: string, value: string) => {
      const el = document.head.querySelector(selector) ?? document.head.appendChild(create());
      el.setAttribute(attribute, value);
    };
    const meta = (key: 'name' | 'property', name: string, value: string) =>
      set(
        `meta[${key}="${name}"]`,
        () => {
          const el = document.createElement('meta');
          el.setAttribute(key, name);
          return el;
        },
        'content',
        value,
      );

    meta('name', 'description', head.description);
    meta('name', 'robots', head.noindex ? 'noindex, follow' : 'index, follow');
    meta('property', 'og:type', head.type);
    meta('property', 'og:title', head.title);
    meta('property', 'og:description', head.description);
    meta('property', 'og:url', head.canonical);
    meta('property', 'og:image', head.image);
    meta('name', 'twitter:title', head.title);
    meta('name', 'twitter:description', head.description);
    meta('name', 'twitter:image', head.image);

    set('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), 'href', head.canonical);

    document.head.querySelectorAll('script[data-seo]').forEach((el) => el.remove());
    for (const data of head.jsonLd) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.dataset.seo = '';
      script.textContent = JSON.stringify(data);
      document.head.appendChild(script);
    }
  }, [pathname]);

  return null;
}
