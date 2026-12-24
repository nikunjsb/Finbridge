import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';
import { siteOrigin } from './social-metadata.mjs';
import { validateState, validPath } from './sitemap.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const stateFile = 'tools/sitemap-state.json';
const read = file => readFileSync(resolve(root,file),'utf8');
const git = (...args) => execFileSync('git', args, {cwd:root,encoding:'utf8'});

export function changedUrls(previous, current) {
  validateState(previous);
  validateState(current);
  const paths = new Set([...Object.keys(previous), ...Object.keys(current)]);
  return [...paths].filter(path => previous[path]?.digest !== current[path]?.digest)
    .map(path => siteOrigin + path).sort();
}

export function previousState(base, current) {
  if (!/^[a-f0-9]{40}$/.test(base)) throw Error('Expected a full base commit SHA');
  git('merge-base','--is-ancestor',base,'HEAD');
  if (git('ls-tree','--name-only',base,'--',stateFile).trim() === stateFile)
    return JSON.parse(git('show',base + ':' + stateFile));
  // First installation: existing pages have no historical fingerprints.
  // Never label the whole archive as freshly edited just to start tracking.
  const xml = git('show',base + ':sitemap.xml');
  const previous = {};
  for (const [,url] of xml.matchAll(/<loc>(.*?)<\/loc>/g)) {
    const path = url.slice(siteOrigin.length);
    if (!url.startsWith(siteOrigin) || !validPath(path)) throw Error('Invalid baseline sitemap URL');
    previous[path] = current[path] ?? {digest:'0'.repeat(32),lastmod:'1970-01-01'};
  }
  validateState(previous);
  return previous;
}

export function publicKey() {
  const keys = readdirSync(root).filter(name => /^[a-f0-9]{32}\.txt$/.test(name));
  if (keys.length !== 1 || read(keys[0]).trim() !== keys[0].slice(0,-4))
    throw Error('Expected one matching public IndexNow key file');
  return keys[0].slice(0,-4);
}

export async function verifyLive(key, sitemap, request = fetch) {
  const get = async path => {
    const response = await request(siteOrigin + path, {
      redirect:'error', signal:AbortSignal.timeout(15000), headers:{'Cache-Control':'no-cache'}
    });
    if (!response.ok) throw Error(path + ' returned HTTP ' + response.status);
    return response.text();
  };
  if ((await get('/' + key + '.txt')).trim() !== key) throw Error('Public key has not propagated');
  if ((await get('/sitemap.xml')).trim() !== sitemap.trim()) throw Error('Published sitemap differs from this release');
}

export async function submit(urls, key, request = fetch) {
  const unique = [...new Set(urls)];
  if (!/^[a-f0-9]{32}$/.test(key) ||
      unique.some(url => !url.startsWith(siteOrigin) || !validPath(url.slice(siteOrigin.length))))
    throw Error('Refusing invalid IndexNow submission');
  for (let i=0; i<unique.length; i+=10000) {
    const urlList = unique.slice(i, i+10000);
    const response = await request('https://api.indexnow.org/indexnow', {
      method:'POST', redirect:'error', signal:AbortSignal.timeout(30000),
      headers:{'Content-Type':'application/json; charset=utf-8'},
      body: JSON.stringify({host:new URL(siteOrigin).host,key,keyLocation:siteOrigin+'/'+key+'.txt',urlList})
    });
    if (response.status !== 200 && response.status !== 202)
      throw Error('IndexNow returned HTTP ' + response.status + '. Check the key and service limits before rerunning.');
    console.log('IndexNow: HTTP ' + response.status + ' for ' + urlList.length + ' URLs' +
      (response.status === 202 ? ' (key validation pending)' : ' (received)'));
  }
}

async function main() {
  const current = JSON.parse(read(stateFile));
  const urls = changedUrls(previousState(process.argv[2],current),current);
  const key = publicKey();
  console.log('Changed public URLs: ' + urls.length);
  for (const url of urls) console.log(url);
  if (!process.argv.includes('--send')) return;
  if (process.env.GITHUB_ACTIONS !== 'true' || process.env.GITHUB_REF !== 'refs/heads/main'
      || process.env.GITHUB_REPOSITORY !== 'nikunjsb/Finbridge' ||
      process.env.GITHUB_SHA !== git('rev-parse','HEAD').trim())
    throw Error('Live submission is restricted to the production workflow');
  const sitemap = read('sitemap.xml');
  for (let attempt=1; ; attempt++) {
    try { await verifyLive(key,sitemap); break; }
    catch (error) {
      if (attempt === 12) throw error;
      console.log(error.message + '. Waiting for Pages.');
      await sleep(15000);
    }
  }
  console.log('Verified the live key and sitemap.');
  if (urls.length) await submit(urls,key);
  else console.log('No submissions needed.');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
