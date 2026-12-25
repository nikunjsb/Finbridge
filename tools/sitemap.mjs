import { createHash } from 'node:crypto';
import { siteOrigin } from './social-metadata.mjs';

// Include calculation changes that are invisible in an empty form. Do not
// hash the app bundle, which also changes on unrelated news releases.
const payroll = ['financial-core.js','gkv-rates.js','vendor/payroll-1.0.7/core.js','vendor/payroll-1.0.7/chunk-WBDRFOIQ.js'];
const inputs = {
  salary: [...payroll,'salary-options.js'],
  taxclasses: [...payroll,'tax-rules.js'],
  healthcompare: ['financial-core.js','gkv-rates.js'],
  doublehousehold: ['relocation-core.js'],
  propertyplan: ['property-core.js'],
  invest: ['investment-core.js'],
  'invest/compare': ['investment-comparison.js'],
  tax: ['expense-rules.js','expense-workspace-core.js'],
  residency: ['tax-rules.js'],
  cross: ['country-guides.js','tax-rules.js']
};
export function calculationInputs(route, read) {
  const sources = route.startsWith('taxplan/') && route !== 'taxplan/prepare'
    ? ['tax-rules.js','tax-workbench-rules.js'] : inputs[route] || [];
  const dependencies = sources.map(read);
  // Some interactive calculations are still defined inside app.js.
  const functions = {
    salary: ['salaryCalculate','taxClassPAPInputs','loadTaxClassPayroll'],
    taxclasses: ['taxClassPAPInputs','taxClassWithholding','renderTaxClassResults','loadTaxClassPayroll'],
    healthcompare: ['healthCompareCost','renderHealthCompare'],
    budget: ['budget'], tax: ['calculateExpense']
  };
  for (const name of functions[route] || []) {
    const source = read('app.js');
    const start = source.indexOf('function ' + name + '(');
    if (start < 0) throw Error('Update the sitemap calculation mapping for ' + name);
    const block = source.slice(start).split(/\n(?=(?:async )?function |export function )/,1)[0];
    dependencies.push(block);
  }
  return dependencies.map(source => source.replace(/\?v=[a-f0-9]{12}/g, ''));
}

// Restrict changes to page-specific content. Ignore the shared shell, asset
// versions, layout, illustrations, related-news carousel and review clock.
export function pageDigest(html, dependencies = []) {
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const body = html.match(/<div class="content" id="content" tabindex="-1">([\s\S]*?)<\/div><footer>/)?.[1];
  if (!title || !description || !body) throw Error('Missing page content for sitemap');
  // Keep the original digest order when dates move to the footer. A layout
  // change alone should not republish the entire news archive to crawlers.
  const content = body
    .replace(/(<\/header>)(<div class="news-prose">[\s\S]*?)(<dl class="news-dates">[\s\S]*?<\/dl>)/, '$1$3$2')
    .replace(/(<\/h1>)(<p>[\s\S]*?)(<div class="news-review">[\s\S]*?<\/div>)/, '$1$3$2')
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, '')
    .replace(/<aside class="news-related"[^>]*>[\s\S]*?<\/aside>/g, '')
    .replace(/<div class="news-review"><p><strong>Last reviewed[\s\S]*?<\/p>/g, '')
    .replace(/<p><strong>Last editorial check<\/strong>[^<]*<time[^>]*>[^<]*<\/time><\/p>/g, '')
    .replace(/<noscript>[\s\S]*?<\/noscript>/g, '')
    .replace(/<div><dt>Last verified<\/dt><dd>[\s\S]*?<\/dd><\/div>/g, '')
    .replace(/<[^>]+>/g, tag => ' ' + [...tag.matchAll(/\s(href|src|alt|value|min|max|step|placeholder)="([^"]*)"/g)]
      .map(([,name,value]) => name + '=' + value).join(' ') + ' ')
    .replace(/\s+/g,' ').trim();
  return createHash('sha256').update(JSON.stringify([title,description,content,...dependencies])).digest('hex').slice(0,32);
}

export function validPath(path) {
  return typeof path === 'string' && /^\/(?:[a-z0-9-]+\/)*$/.test(path);
}

export function validateState(state) {
  if (!state || Array.isArray(state) || !Object.keys(state).length) throw Error('Empty sitemap state');
  for (const [path, {digest,lastmod}] of Object.entries(state)) {
    if (!validPath(path) || !/^[a-f0-9]{32}$/.test(digest)) throw Error('Invalid sitemap entry: ' + path);
    if (!/^\d{4}-\d\d-\d\d(?:T\d\d:\d\d:\d\d(?:\.\d{3})?Z)?$/.test(lastmod)
        || !Number.isFinite(Date.parse(lastmod)) || new Date(lastmod).toISOString().slice(0,10) !== lastmod.slice(0,10))
      throw Error('Invalid lastmod: ' + path);
  }
}

export function sitemapFiles(pages, previous, now = new Date().toISOString()) {
  validateState(previous);
  const next = {};
  const rows = [];
  for (const {href,digest} of pages) {
    if (!validPath(href) || next[href]) throw Error('Invalid or duplicate sitemap path: ' + href);
    const old = previous[href];
    const lastmod = old?.digest === digest ? old.lastmod : now;
    if (Date.parse(lastmod) > Date.parse(now)) throw Error('Future sitemap date: ' + href);
    next[href] = {digest,lastmod};
    rows.push('  <url><loc>' + siteOrigin + href + '</loc><lastmod>' + lastmod + '</lastmod></url>');
  }
  validateState(next);
  const entries = Object.keys(next).sort().map(key => '  ' + JSON.stringify(key) + ': ' + JSON.stringify(next[key]));
  return {
    state: '{\n' + entries.join(',\n') + '\n}\n',
    xml: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + rows.join('\n') + '\n</urlset>\n'
  };
}
