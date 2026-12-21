import { siteOrigin } from './social-metadata.mjs';

// Use the publication and revision dates shown to readers, including the
// previous-edition fallback. Neither source dates nor build times are edits.
export function withNewsSchema(html, story) {
  const url = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const image = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  const dates = html.match(/<dl class="news-dates">([\s\S]*?)<\/dl>/)?.[1] || '';
  const datePublished = dates.match(/<dt>First published on AtlasEveryday<\/dt><dd><time datetime="([^"]+)"/)?.[1];
  const dateModified = dates.match(/<dt>Article updated<\/dt><dd><time datetime="([^"]+)"/)?.[1];
  if (url !== siteOrigin + '/news/' + story.id + '/' || !image || !datePublished) {
    throw Error('Incomplete news metadata for ' + story.id);
  }
  const organization = { '@type': 'Organization', name: 'AtlasEveryday', url: siteOrigin + '/' };
  const article = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    '@id': url + '#article',
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    headline: story.title,
    description: story.summary,
    articleSection: story.category,
    inLanguage: 'en-GB',
    image: [image],
    datePublished,
    dateModified,
    author: organization,
    publisher: organization
  };
  // JSON-LD is non-executable. Prevent text containing a closing script tag
  // from ending the HTML data block, and preserve dollar signs in copy.
  const json = JSON.stringify(article).replaceAll('<', '\\u003c');
  return html.replace('</title>', () => '</title><script type="application/ld+json">' + json + '</script>');
}
