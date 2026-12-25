/** Facts about the site used in search tags. Use only what is visible on the pages. */
export const SITE_URL = 'https://stemforgetechlabs.com';

export const ORGANIZATION = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'STEMForge Tech Labs',
  alternateName: 'Stem Forge Tech Labs',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/icon-512.png`,
  email: 'info@stemforgetechlabs.in',
  telephone: '+91 7826019010',
  address: { '@type': 'PostalAddress', addressLocality: 'Puducherry', addressCountry: 'IN' },
  sameAs: [
    'https://linkedin.com/company/stemforge-tech-labs',
    'https://www.threads.com/@stemforgeofficial',
    'https://www.instagram.com/stemforgeofficial',
    'https://www.youtube.com/@stemforgetechlabs',
  ],
};
