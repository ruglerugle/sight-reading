const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const T = 'https://piano-trainer.habatakijuku.com';
const slugs = fs.readdirSync(path.join(root, 'guide'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
const pages = ['/guide/', ...slugs.map((s) => `/guide/${s}/`)];

test('練習ガイド：全ページが sitemap にあり、canonical が自分の URL', () => {
  assert.ok(slugs.length >= 4);
  const map = read('sitemap.xml');
  for (const u of pages) {
    assert.ok(map.includes(`<loc>${T}${u}</loc>`), u);
    assert.ok(read(`${u}index.html`).includes(`<link rel="canonical" href="${T}${u}">`), u);
  }
});

test('練習ガイド：構造化データが読め、質問と答えが本文にも同じ文で出ている', () => {
  for (const u of pages) {
    const html = read(`${u}index.html`);
    const ld = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
    const faq = ld['@graph'].find((x) => x['@type'] === 'FAQPage');
    for (const q of faq.mainEntity) assert.ok(html.includes(`<dt>${q.name}</dt><dd>${q.acceptedAnswer.text}</dd>`), q.name);
  }
});

test('練習ガイド：サイト内リンクの先がある', () => {
  for (const u of pages) {
    for (const m of read(`${u}index.html`).matchAll(/href="(\/[^"?#]*)/g)) {
      const f = path.join(root, m[1], m[1].endsWith('/') ? 'index.html' : '');
      assert.ok(fs.existsSync(f), `${u}: ${m[1]}`);
    }
  }
  assert.ok(read('index.html').includes('href="/guide/"'));
});

test('練習ガイド：バイエル61番の説明が曲データと合う', () => {
  const song = new Function(`${read('songs.js')}; return SONGS;`)().find((s) => s.id === 'beyer-op101-no61');
  const third = song.lh.map((b, i) => [i + 1, b.split(' ')[2]]);
  assert.deepEqual(third.filter(([, n]) => n.startsWith('c4')).map(([i]) => i), [3, 7, 9, 11, 15]);
  const rh = song.rh.slice(0, 15).join(' ').split(' ').map((n) => n.split('/')[0]);
  assert.deepEqual([...new Set(rh)].sort(), ['a5', 'b5', 'c6', 'd6', 'g5']);
  assert.ok(![...song.rh, ...song.lh].join(' ').match(/(^| )f/));
  assert.equal(song.rh[8], song.rh[10]);
  assert.equal(song.locked, undefined);
});
