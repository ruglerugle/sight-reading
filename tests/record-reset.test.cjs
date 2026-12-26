// 「苦手な音の記録を消す」が、会員の同期で元に戻らないことのテスト（record-sync.js を模擬の通信で動かす）
// 使い方: node --test tests/record-reset.test.cjs
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const KEY = 'sightReading_v1';

const makeApp = ({ local, reply, duringFetch, page = 'practice' }) => {
  const data = new Map([[KEY, JSON.stringify(local)]]);
  const storage = { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) };
  const applied = [];
  const ctx = vm.createContext({
    localStorage: storage, sessionStorage: storage, console, setTimeout: () => 0, clearTimeout() {}, location: { reload() {} },
    document: { addEventListener() {} }, ...(page === 'practice' ? { applyNoteReset: (v) => applied.push(v) } : {}),
    fetch: async () => { duringFetch?.(storage); return { ok: true, status: 200, json: async () => ({ changed: true, value: reply }) }; },
  });
  vm.runInContext(fs.readFileSync(path.join(root, 'record-sync.js'), 'utf8'), ctx);
  return { sync: () => vm.runInContext('syncRecord()', ctx), saved: () => JSON.parse(data.get(KEY)), applied };
};
const old = { mtime: 100, noteStats: { 'treble|30|0': { n: 9, miss: 3, time: 1 } } };
const cleared = { mtime: 200, noteStats: {}, noteResetAt: 200, noteSince: 200 };

test('返事を待つ間に消したら、消す前の記録で上書きしない', async () => {
  const app = makeApp({ local: old, reply: { ...old, progress: { cleared: 2 } }, duringFetch: (s) => s.setItem(KEY, JSON.stringify(cleared)) });
  await app.sync();
  assert.deepEqual(app.saved(), cleared);
  assert.equal(app.applied.length, 0);
});
test('ほかの端末で消していたら、開いている画面の苦手な音も空にする', async () => {
  const app = makeApp({ local: old, reply: cleared });
  await app.sync();
  assert.deepEqual(app.saved(), cleared);
  assert.equal(app.applied.length, 1);
});
test('消していないときの同期は今までどおり', async () => {
  const reply = { ...old, progress: { cleared: 2 } };
  const app = makeApp({ local: old, reply });
  await app.sync();
  assert.deepEqual(app.saved(), reply);
  assert.equal(app.applied.length, 0);
});
test('マイページ（練習画面の関数がない）でも、記録を合わせられる', async () => {
  const app = makeApp({ local: old, reply: cleared, page: 'mypage' });
  await app.sync();
  assert.deepEqual(app.saved(), cleared);
});
