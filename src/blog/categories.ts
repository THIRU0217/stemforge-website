import { articles } from 'virtual:blog';

export const PER_PAGE = 9;

export const categories = [
  {
    slug: 'india',
    name: 'India',
    title: 'STEM & AI Education News from India | STEMForge Blog',
    description: 'National policy and school news on STEM, robotics and AI education in India, explained for schools.',
  },
  {
    slug: 'tamil-nadu',
    name: 'Tamil Nadu',
    title: 'Tamil Nadu AI & Robotics School News | STEMForge Blog',
    description: 'AI, robotics and STEM developments in Tamil Nadu schools, with links to the sources.',
  },
  {
    slug: 'cbse',
    name: 'CBSE',
    title: 'CBSE Skill Lab & AI Curriculum Updates | STEMForge Blog',
    description: 'CBSE circulars on Composite Skill Labs, Computational Thinking and AI, explained for principals.',
  },
  {
    slug: 'world',
    name: 'World',
    title: 'AI in Schools Around the World | STEMForge Blog',
    description: 'How school systems in other countries are bringing AI and STEM into classrooms.',
  },
  {
    slug: 'future-of-education',
    name: 'Future of education',
    title: 'Planning for the Future of Education | STEMForge Blog',
    description: 'Practical guidance on labs, teacher training and hands-on learning for schools planning ahead.',
  },
];

export const categoryOf = (slug: string) => categories.find((c) => c.slug === slug);
export const inCategory = (slug?: string) => (slug ? articles.filter((a) => a.category === slug) : articles);
export const pageCount = (items: number) => Math.max(1, Math.ceil(items / PER_PAGE));
