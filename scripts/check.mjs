import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pages = ['index.html', 'scholars-road.html', 'kotonoha.html'];
const documents = new Map(await Promise.all(pages.map(async file => [file, await fs.readFile(path.join(root, file), 'utf8')])));
const problems = [];
const check = (condition, message) => { if (!condition) problems.push(message); };
const attr = (tag, name) => new RegExp(`\\b${name}="([^"]*)"`).exec(tag)?.[1];
let references = 0;
let images = 0;
for (const [file, html] of documents) {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  check(new Set(ids).size === ids.length, `${file}: duplicate IDs`);
  check((html.match(/<h1\b/g) || []).length === 1, `${file}: expected one h1`);
  check(html.includes('<html lang="en">'), `${file}: missing page language`);
  check(html.includes('name="viewport"'), `${file}: missing responsive viewport`);
  check(html.includes('name="description"') && html.includes('property="og:title"') && html.includes('rel="canonical"'), `${file}: missing search/social metadata`);
  check(!/workbook_|Fictional Narrative|California Grade 5|curriculum|mailto:|kotoba-notebook|\/releases\b/i.test(html), `${file}: removed content or private destination present`);
  check(!/<script\b|javascript:|\bon\w+=/i.test(html), `${file}: unexpected active script`);
  for (const match of html.matchAll(/<(?:a|link|img)\b[^>]*>/g)) {
    const tag = match[0];
    const ref = attr(tag, 'href') ?? attr(tag, 'src');
    if (!ref) continue;
    references++;
    if (/^https:/.test(ref)) {
      const url = new URL(ref.replaceAll('&amp;', '&'));
      check(['van-francisco.github.io', 'github.com'].includes(url.hostname), `${file}: unexpected external host ${url.hostname}`);
      if (url.hostname === 'github.com') check(url.pathname === '/van-francisco', `${file}: unexpected GitHub destination`);
    } else {
      const [relative, fragment] = ref.split('#');
      const target = relative || file;
      const absolute = path.resolve(root, target);
      check(absolute.startsWith(root + path.sep), `${file}: path leaves site root`);
      try { await fs.access(absolute); } catch { problems.push(`${file}: missing file ${target}`); }
      if (fragment && documents.has(target)) check(new RegExp(`\\bid="${fragment}"`).test(documents.get(target)), `${file}: missing anchor ${ref}`);
    }
    if (attr(tag, 'target') === '_blank') check((attr(tag, 'rel') || '').includes('noopener'), `${file}: new tab lacks noopener`);
    if (tag.startsWith('<img')) {
      images++;
      check(Boolean(attr(tag, 'alt')), `${file}: image missing alt text`);
      check(Number(attr(tag, 'width')) > 0 && Number(attr(tag, 'height')) > 0, `${file}: image missing intrinsic dimensions`);
    }
  }
}
const home = documents.get('index.html');
check((home.match(/class="project-card /g) || []).length === 2, 'Home must feature exactly two projects');
check(home.includes('Educational App Creator'), 'Home is missing the professional identity');
const kotonoha = documents.get('kotonoha.html');
check(!/Anki|advanced statistics|matching activities|reading exercises|listening exercises/i.test(kotonoha), 'Kotonoha includes unverified future features');
const requiredCaptures = ['notebook', 'details', 'editor', 'review-question', 'review-answer'];
for (const view of requiredCaptures) {
  const src = `assets/kotonoha-${view}.jpg`;
  check(kotonoha.includes(`src="${src}"`) && kotonoha.includes(`href="${src}"`), `Kotonoha: missing image or full-size link for ${view}`);
}
check(home.includes('src="assets/kotonoha-notebook.jpg"'), 'Home: missing Kotonoha application preview');
check(kotonoha.includes('property="og:image" content="https://van-francisco.github.io/assets/kotonoha-notebook.jpg"'), 'Kotonoha: social preview does not use its application image');
check((await fs.readdir(path.join(root, 'assets'))).every(file => !file.startsWith('workbook_')), 'Unused curriculum assets remain');
await fs.access(path.join(root, '.nojekyll'));
console.log(JSON.stringify({pages: pages.length, referencesChecked: references, imageElements: images, featuredProjects: 2, problems}, null, 2));
process.exitCode = problems.length ? 1 : 0;
