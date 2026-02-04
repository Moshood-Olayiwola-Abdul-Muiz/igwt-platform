export const metaTags = ({ title, description }) => [
  { name: 'title', content: title },
  { name: 'description', content: description },
  { name: 'twitter:card', content: 'summary_large_image' },
  { name: 'og:title', content: title },
  { name: 'og:description', content: description }
];
