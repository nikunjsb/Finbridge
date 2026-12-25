import { renderGuideFaqs } from '../guide-faqs.js';
import { validateNews, checkRelease } from './news-validation.mjs';
import { buildAtlasIndex } from './atlas-index.mjs';
import { calculationInputs, pageDigest, sitemapFiles } from './sitemap.mjs';
import { withNewsSchema } from './news-schema.mjs';
import { isCurrentNews, reviewNotice, renderNewsReview } from '../news-reader.js';
import { filingReminder } from '../year-change.js';
import { catalogue, pageContent } from '../app.js';
import { staticLinks } from '../page-navigation.js';
import { applySecurityPolicy, CSP_META, contentSecurityPolicy, reviewPolicy } from './security-policy.mjs';
import { withSocialMetadata, stripSocialMetadata, makeLlmsTxt, articleImagePath } from './social-metadata.mjs';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { resolve, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

// Dependency-first hashes change the importing asset whenever a local dependency changes.
// Run before a release; --check verifies without writing. External URLs are untouched.
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const hash = text => createHash('sha256').update(text).digest('hex').slice(0, 12);
const pending = new Map(), seen = new Set();
function versionModule(name) {
  const path = resolve(root, name);
  if (!path.startsWith(root + '/')) throw Error('Asset outside repository');
  if (pending.has(path)) return hash(pending.get(path));
  if (seen.has(path)) throw Error('Circular module dependency: ' + name);
  seen.add(path);
  const text = readFileSync(path, 'utf8').replace(/(from\s*['"]|import\s*\(\s*['"])(\.\/[^'"?]+\.js)(?:\?v=[^'"]*)?(['"])/g, (match, prefix, child, quote) => {
    const childPath = resolve(dirname(path), child);
    const version = versionModule(childPath.slice(root.length + 1));
    return prefix + child + '?v=' + version + quote;
  });
  pending.set(path, text); seen.delete(path); return hash(text);
}
const appVersion = versionModule('app.js');
const cssVersion = hash(readFileSync(resolve(root, 'styles.css'), 'utf8'));
const buildVersion = hash(appVersion + ':' + cssVersion + ':' + hash(contentSecurityPolicy));
const indexPath = resolve(root, 'index.html');
let index = stripSocialMetadata(applySecurityPolicy(readFileSync(indexPath, 'utf8')));
if (!index.includes('<code id="fbBuildVersion">' + buildVersion + '</code>')) {
  const now = new Date();
  const date = new Intl.DateTimeFormat('en-GB', { day:'numeric', month:'long', year:'numeric', hour:'2-digit', minute:'2-digit', hourCycle:'h23', timeZone:'Europe/Berlin' }).format(now);
  index = index.replace(/Website (?:build|last updated): [^·]+ · version/, 'Website last updated: <time datetime="' + now.toISOString() + '">' + date + ' (Berlin time)</time> · version');
}
index = index.replace(/(src="\.\/app\.js)\?v=[^"]+/, '$1?v=' + appVersion).replace(/(href="\.\/styles\.css)\?v=[^"]+/, '$1?v=' + cssVersion).replace(/(<code id="fbBuildVersion">)[^<]*(<\/code>)/, '$1' + buildVersion + '$2');
// Keep one reusable shell. Drop the previous pre-render before regenerating it.
const contentSlot = '<div class="content" id="content" tabindex="-1">';
const shell = index.replace(/(<div class="content" id="content" tabindex="-1">)[\s\S]*?<\/div><footer><nav aria-label="Guides and news">/, '$1</div><footer><nav aria-label="Guides and news">');
if(!shell.includes(contentSlot+'</div><footer>'))throw Error('Missing page content slot');
const stories = JSON.parse(readFileSync(resolve(root,'app.js'),'utf8').match(/const expatNews=(\[[\s\S]*?\n\]);/)[1]);
// Produce headline-specific cards on normal builds when Python + Pillow are available.
validateNews(stories);
const release = JSON.parse(readFileSync(resolve(root,'tools/news-release.json'),'utf8'));
checkRelease(stories, release.published, release.approvals);
// CI --check is read-only; a shared branded news image is the safe fallback.
if (!process.argv.includes('--check') && stories.some(s => !existsSync(resolve(root,'.'+articleImagePath(s.id,s.title))))) {
  const cards = spawnSync('python3',[resolve(root,'tools/generate-social-images.py')],{cwd:root,encoding:'utf8'});
  if (cards.status !== 0) process.stderr.write('Optional headline cards unavailable; using branded news image where needed.\n');
  else process.stdout.write(cards.stdout);
}
const escape = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const sitemapPages = [];
const searchable = [];
const source = name => pending.get(resolve(root,name)) ?? readFileSync(resolve(root,name),'utf8');
for(const page of catalogue.pages){
  const {href,route,title,description,body,indexable}=page;
  const path=href.slice(1,-1);
  const url='https://atlas-everyday.com'+href;
  const story=stories.find(s=>route==='news/'+s.id);
  let content=body ? body+renderGuideFaqs(route,escape) : pageContent(route).content;
  const introductions = {
    taxguide: 'Gather your wage tax certificate, work expenses and reimbursement records. Group receipts by tax year and separate private costs from work use.',
    'taxplan/prepare': 'Choose the income year first. Use the German labels to match your wage statement to Anlage N and check prefilled amounts before submitting.',
    taxclasses: 'Compare both payslips together. Withholding affects cash flow during the year. Use the annual assessment to check the final household tax.',
    healthaccess: 'For routine appointments, search for a Hausarzt near your postcode and ask whether the practice accepts your insurance and new patients.',
    'language/courses': 'Choose your city or online study, then compare class hours, entry level and whether the examination fee is included.'
  };
  if (route in introductions) {
    content += '<p>' + escape(introductions[route]) + '</p>';
    if (['taxguide','taxplan/prepare'].includes(route)) content += filingReminder;
    content += '<p><a href="guides/germany-2027/">Germany 2027 changes</a></p>';
  }
  if(route==='news') {
    const headlines = stories.filter(isCurrentNews).map(s=>'<li><a href="news/'+s.id+'/">'+escape(s.title)+'</a>'+reviewNotice(s,true)+'</li>').join('');
    content = '<h1>Germany Expat Updates</h1>' + '<p>' + escape(description) + '</p><p><a href="/news-archive/">Browse the archive</a></p><ul>' + headlines + '</ul>' + renderNewsReview(undefined, stories.filter(isCurrentNews));
  }
  // The static snapshot must neither submit personal data nor depend on a
  // visitor's storage. The interactive render replaces it with live controls.
  if(/<(input|select|textarea|button)\b/.test(content)){
    content=content.replace(/<(input|select|textarea|button)\b(?![^>]*\sdisabled\b)/g,'<$1 disabled')+
      '<noscript><p>Enable JavaScript to use interactive controls and calculations.</p></noscript>';
  }
  const base=path?'<base href="'+ '../'.repeat(path.split('/').length)+'"/>':'';
  const pageHTML=shell.replace(CSP_META,CSP_META+base+(!indexable?'<meta name="robots" content="noindex">':''))
    .replace(/<link rel="canonical" href="[^"]+"\/>/,'<link rel="canonical" href="'+url+'"/>')
    .replace(/<title>.*?<\/title>/,()=>'<title>'+escape(title)+' | AtlasEveryday</title>')
    .replace(/(<meta name="description" content=")[^"]*/,(_,prefix)=>prefix+escape(description))
    .replace('<body>',path?'<body data-page="'+escape(route)+'">':'<body>')
    .replace(contentSlot,()=>contentSlot+staticLinks(content,catalogue));
  const shared=withSocialMetadata(pageHTML,root,story);
  const rendered = story ? withNewsSchema(shared,story) : shared;
  pending.set(resolve(root,path,'index.html'),rendered);
  if (indexable) {
    searchable.push({href,title,description,content});
    const digest = pageDigest(rendered, calculationInputs(route, source));
    sitemapPages.push({href,digest});
  }
}
pending.set(resolve(root,'atlas-search.json'),JSON.stringify(buildAtlasIndex(searchable))+'\n');
const curated=catalogue.pages.filter(p=>p.indexable && !['overview','salary'].includes(p.route)
  && !p.href.startsWith('/news/') && !p.href.startsWith('/glossary/'));
const salary=catalogue.resolveRoute('salary').page;
pending.set(resolve(root,'llms.txt'),makeLlmsTxt([...curated,catalogue.resolveRoute('news').page].map(p=>[p.href.slice(1,-1),p.route,p.title,p.description]),salary.title,salary.description));
const statePath = resolve(root,'tools/sitemap-state.json');
const sitemap = sitemapFiles(sitemapPages, JSON.parse(readFileSync(statePath,'utf8')));
pending.set(statePath, sitemap.state);
pending.set(resolve(root,'sitemap.xml'), sitemap.xml);

// Publish the same early policy on standalone pages without changing their content.
for (const [name,policy] of [['impressum.html',contentSecurityPolicy],['guides/elster-in-english/index.html',contentSecurityPolicy],['REVIEWS/2026-11-14-expense-responsive.html',reviewPolicy]]) {
  const path = resolve(root,name);
  pending.set(path,applySecurityPolicy(readFileSync(path,'utf8'),policy));
}

const changed = [...pending].filter(([path, text]) => !existsSync(path) || readFileSync(path, 'utf8') !== text);
if (process.argv.includes('--check')) {
  if (changed.length) { process.stderr.write('Stale asset versions: ' + changed.map(([path]) => basename(path)).join(', ') + '\n'); process.exitCode = 1; }
  else process.stdout.write('Asset versions match all local module contents.\n');
} else {
  for (const [path, text] of changed) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, text);
  }
  process.stdout.write('Versioned ' + changed.length + ' assets; website build ' + buildVersion + '.\n');
}
