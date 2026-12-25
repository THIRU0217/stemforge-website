declare module 'virtual:blog' {
  export interface Article {
    slug: string;
    title: string;
    description: string;
    category: string;
    date: string;
    updated: string;
    author: string;
    image?: string;
    imageAlt?: string;
    draft: boolean;
    minutes: number;
    headings: string[];
  }
  export interface ArticleBody {
    html: string;
    toc: { id: string; text: string }[];
    sources: { title: string; url: string }[];
  }
  export const articles: Article[];
  export const loaders: Record<string, () => Promise<{ default: ArticleBody }>>;
}
