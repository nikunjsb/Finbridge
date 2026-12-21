import { validateNews, checkRelease } from './news-validation.mjs';
import { withNewsSchema } from './news-schema.mjs';
import { isCurrentNews, reviewNotice, renderNewsReview, editorialNote, renderNews } from '../news-reader.js';
import { filingReminder } from '../year-change.js';
import { topics } from '../topic-pages.js';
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
pending.set(indexPath, withSocialMetadata(index, root));
// Each generated page supplies its own canonical URL.
const updated = index.match(/Website last updated: <time[^>]*>[^<]+<\/time>/)[0];
const homeCanonical = '<link rel="canonical" href="https://atlas-everyday.com/"/>';
if (!index.includes(homeCanonical)) throw new Error('Missing homepage canonical URL');
const pageTemplate = index.replace(homeCanonical, '');
// Build the calculator entry from the shared shell so navigation and asset versions stay in sync.
const salaryPath = resolve(root, 'tools/german-net-salary-calculator/index.html');
const salaryTitle = 'German Net Salary Calculator | AtlasEveryday';
const salaryDescription = 'Estimate monthly take-home pay in Germany using gross salary, tax class, federal state and insurance contributions.';
const salaryIndex = pageTemplate
  .replace(CSP_META, CSP_META + '<base href="../../"/><link rel="canonical" href="https://atlas-everyday.com/tools/german-net-salary-calculator/"/>')
  .replace(/<title>.*?<\/title>/, '<title>' + salaryTitle + '</title>')
  .replace(/(<meta name="description" content=")[^"]*/, '$1' + salaryDescription)
  .replace('<body>', '<body data-page="salary">')
  .replace('id="content" tabindex="-1"></div>', 'id="content" tabindex="-1"><h1>German net salary calculator</h1><p>' + salaryDescription + '</p><noscript>Enable JavaScript to calculate your estimate.</noscript></div>');
pending.set(salaryPath, withSocialMetadata(salaryIndex, root));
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
const pages = [...topics, ...stories.map(s => ['news/'+s.id,'news/'+s.id,s.title,s.summary,
  renderNews(stories, undefined, s.id)])];
const urls = ['','tools/german-net-salary-calculator/'];
for(const [path,route,title,description,body] of pages){
  const url='https://atlas-everyday.com/'+path+'/';
  let content=body || '<h1>'+escape(title)+'</h1><p>'+escape(description)+'</p>';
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
    content = '<h1>Germany Expat Updates</h1>' + renderNewsReview(undefined, stories.filter(isCurrentNews)) + '<p class="news-site-updated">' + updated + '</p>' + '<p>' + escape(description) + '</p><ul>' + headlines + '</ul>' + editorialNote();
  }
  const pageHTML = pageTemplate.replace(CSP_META,CSP_META+'<base href="'+ '../'.repeat(path.split('/').length)+'"/><link rel="canonical" href="'+url+'"/>').replace(/<title>.*?<\/title>/,()=>'<title>'+escape(title)+' | AtlasEveryday</title>').replace(/(<meta name="description" content=")[^"]*/,(_,prefix)=>prefix+escape(description)).replace('<body>','<body data-page="'+route+'">').replace('id="content" tabindex="-1"></div>',()=>'id="content" tabindex="-1">'+content+'</div>');
  const story = stories.find(s => path === 'news/'+s.id);
  const shared = withSocialMetadata(pageHTML, root, story);
  pending.set(resolve(root,path,'index.html'),story ? withNewsSchema(shared, story) : shared);
  urls.push(path+'/');
}
pending.set(resolve(root,'llms.txt'),makeLlmsTxt(topics, salaryTitle, salaryDescription));
pending.set(resolve(root,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(path=>'  <url><loc>https://atlas-everyday.com/'+path+'</loc></url>').join('\n')+'\n</urlset>\n');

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
