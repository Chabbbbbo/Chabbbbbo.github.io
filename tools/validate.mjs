import { readFile, access } from 'node:fs/promises';
import { resolve, dirname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
const site = fileURLToPath(new URL('../site/', import.meta.url));
const html = await readFile(resolve(site, 'index.html'), 'utf8');
assert(html.startsWith('<!doctype html>'), 'HTML doctype is missing');
assert(!/127\.0\.0\.1|localhost|DESIGN PREVIEW/.test(html), 'Preview content remains');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
assert.equal(new Set(ids).size, ids.length, 'Duplicate IDs');
for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
  const url = match[1];
  if (url.startsWith('#')) {
    assert(ids.includes(url.slice(1)), `Missing section: ${url}`);
  } else if (!/^(?:https?:|mailto:|tel:|data:)/.test(url)) {
    const file = resolve(site, url.split(/[?#]/)[0]);
    assert(file.startsWith(site), `Asset outside site: ${url}`);
    await access(file);
  }
}
const career = html.slice(html.indexOf('id="career"'), html.indexOf('id="portfolio"'));
assert.equal([...career.matchAll(/<li>/g)].length, 24, 'Expected all 24 resume bullets');
assert.equal([...html.matchAll(/<article class="case"/g)].length, 4, 'Expected four portfolio cases');
const css = await readFile(resolve(site, 'assets/styles.css'), 'utf8');
assert(css.includes('color-scheme:light'), 'Light appearance must remain fixed');
assert(css.includes('background:#fff'), 'White background must remain fixed');
console.log('Passed: local assets, section anchors, unique IDs, 24 career bullets, four portfolio cases, white appearance.');
