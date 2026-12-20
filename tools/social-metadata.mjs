import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

export const siteOrigin = 'https://atlas-everyday.com';
const siteName = 'AtlasEveryday';
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
// Titles and descriptions already encoded in HTML must not be double-escaped.
const unescape = value => value.replace(/&(?:amp|quot|apos|lt|gt|#39);/g, match => ({'&amp;':'&','&quot;':'"','&apos;':"'",'&lt;':'<','&gt;':'>','&#39;':"'"})[match]);
export const articleImagePath = (id,title) => {
  if (!/^[a-z0-9-]+$/.test(id)) throw Error('Invalid article ID');
  return `/assets/social/news/${id}-${createHash('sha256').update(title).digest('hex').slice(0,12)}.png`;
};
export function stripSocialMetadata(html) {
  return html.replace(/<meta\s+(?:property="og:[^"]+"|name="twitter:[^"]+")\s+content="[^"]*"\s*\/?\s*>/g, '')
    .replace(/<link rel="describedby" href="https:\/\/atlas-everyday\.com\/llms\.txt"\s*\/?\s*>/g, '');
}
export function withSocialMetadata(html, root, story) {
  const clean = stripSocialMetadata(html);
  const title = unescape(clean.match(/<title>([^<]+)<\/title>/)?.[1] || '');
  const description = unescape(clean.match(/<meta name="description" content="([^"]+)"/)?.[1] || '');
  const url = clean.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!title || !description || !url || new URL(url).origin !== siteOrigin) throw Error('Missing page title, description or canonical URL for social metadata');
  const news = url.startsWith(siteOrigin + '/news/');
  const candidate = story && articleImagePath(story.id, story.title);
  const hasArticleImage = candidate && existsSync(resolve(root, '.' + candidate));
  const image = hasArticleImage ? candidate : news ? '/assets/social/news.png' : '/assets/social/atlas-everyday.png';
  if (!existsSync(resolve(root, '.' + image))) throw Error('Missing share image: ' + image);
  const alt = hasArticleImage ? `AtlasEveryday news: ${story.title}` : news ? 'AtlasEveryday Germany expat updates' : 'AtlasEveryday — your guide to life in Germany';
  const tags = [ ['og:title', title], ['og:description', description], ['og:type', story ? 'article':'website'], ['og:url',url], ['og:site_name',siteName], ['og:locale','en_GB'], ['og:image',siteOrigin+image], ['og:image:type','image/png'], ['og:image:width','1200'], ['og:image:height','630'], ['og:image:alt',alt] ].map(([key,value])=>`<meta property="${key}" content="${escape(value)}"/>`);
  tags.push(...[['twitter:card','summary_large_image'],['twitter:title',title],['twitter:description',description],['twitter:image',siteOrigin+image],['twitter:image:alt',alt]].map(([key,value])=>`<meta name="${key}" content="${escape(value)}"/>`));
  tags.push(`<link rel="describedby" href="${siteOrigin}/llms.txt"/>`);
  return clean.replace('</head>',tags.join('')+'</head>');
}
const line = value => String(value).replace(/\s+/g,' ').trim();
const label = value => line(value).replace(/([\\\[\]])/g,'\\$1');
export function makeLlmsTxt(topics, salaryTitle, salaryDescription) {
  const topicLinks = topics.map(([path,,title,description])=>`- [${label(title)}](${siteOrigin}/${path}/): ${line(description)}`);
  return ['# AtlasEveryday', '', '> Independent English-language guides, calculators and news for people moving to, living in and working in Germany, including cross-border guidance.', '', 'AtlasEveryday offers educational information and estimated calculations, not individualized legal, tax, investment or medical advice. Rules and news may change; verify effective dates, proposal status and official sources before acting. News articles distinguish updates and proposals from enacted rules. Personal financial records are saved locally in the browser by the planning tools.', '', '## Start here', '', `- [Homepage](${siteOrigin}/): Browse guides, calculators, checklists and practical information.`, `- [${label(salaryTitle)}](${siteOrigin}/tools/german-net-salary-calculator/): ${line(salaryDescription)}`, '', '## Guides and news', '', ...topicLinks, '', '## Optional', '', `- [Sitemap](${siteOrigin}/sitemap.xml): Full index of published pages, including individual news articles.`, ''].join('\n');
}
