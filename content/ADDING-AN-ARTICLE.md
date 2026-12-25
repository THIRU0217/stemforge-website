# Adding a blog article

One article is one Markdown file in `content/blog/`. Publish two a week.

## 1. Create the file

Name it after the address you want: `content/blog/my-article.md` becomes `/blog/my-article/`.

```yaml
---
title: "A clear headline"
slug: my-article
description: "One or two sentences, under 155 characters. Used in search results."
category: cbse            # india, tamil-nadu, cbse, world or future-of-education
date: 2027-01-05          # first published
updated: 2027-01-05       # change this whenever you edit the article
author: STEMForge Tech Labs
image: workshop-iot       # a file name from src/assets/ai, without .webp
image_alt: "What the picture shows"
draft: true               # true = never published
sources:
  - title: "Name of the document and its date"
    url: "https://..."
---
```

The picture is always labelled "Illustrative image" on the site.

## 2. Write

Use `##` for section headings (they build the contents list). Do not start with a `#` heading; the title is added for you.

- Keyword link: `[composite skill lab cost](kw:4)`. The number is the `id` in `seo/keywords.json`, which decides where it goes.
- At most 4 keyword links in an article (the author box adds a fifth), none in headings, each only once.
- Ordinary link: `[NEP 2020](https://...)`.
- A gap waiting for information: `<aside class="gap">What is needed</aside>`. The build stops if a published article still has one.

## 3. Rules

- Write in your own words. Never copy or auto-import news text or photos.
- Link a source for every date, number and policy claim. Prefer official pages.
- Say clearly when something is a draft or a proposal.
- No student photo or name without written parental consent.

## 4. Preview, approve, publish

1. `npm run dev`, then open `http://localhost:3000/blog/`. Drafts show here with a "Draft" label.
2. Get approval.
3. On publishing day, open every source again and check it still says what you wrote.
4. Set `draft: false` and today's `date` and `updated`.
5. `npm run build`, then `npm run check:seo`.
6. Deploy. The article, its category page, the sitemap and the RSS feed (`/rss.xml`) update by themselves.
