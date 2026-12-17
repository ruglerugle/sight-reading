'use strict';
// 装飾音・3連符・スタッカート／アクセントの新しい書き方：読み取り・拍・判定・お手本・スウィングとの組み合わせ
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const W = require('../piano.js');

const src = fs.readFileSync(require.resolve('../song-mode.js'), 'utf8');
const head = src.slice(0, src.indexOf('// ---- 記録 ----'));
const LETTER_PC = [0, 2, 4, 5, 7, 9, 11];
const stepToMidi = (step, acc) => (Math.floor(step / 7) + 1) * 12 + LETTER_PC[step % 7] + acc;
const ctx = vm.createContext({ LETTERS: ['c', 'd', 'e', 'f', 'g', 'a', 'b'], stepToMidi });
vm.runInContext(head + '\nthis.api = { parseToken, compileSong, buildEvents, evBeat, playBeat, ornamentSeq, isPaceDeco, isTempoDeco };', ctx);
const A = ctx.api;
let seq = 0;
const mk = (rh, lh, extra = {}) => ({ id: `t${seq++}`, title: 't', key: 'C', time: '4/4', tempo: 100, rh, lh, phrases: [[0, rh.length]], ...extra });
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} != ${b}`);
const midiOf = (k) => stepToMidi(k.step, k.acc);
const handOf = (song) => A.compileSong(song).rh.map((n) => ({
  ...n,
  midis: n.keys.map(midiOf),
  graceMidis: n.graces.map(midiOf),
  ornSeq: (A.ornamentSeq(n, song.key) || []).map((o) => ({ midi: midiOf(o.key), at: o.at, dur: o.dur })),
}));

test('前打音・3連符・記号を読み取る', () => {
  const g = A.parseToken('{b4 d5}c5/q!st!ac');
  assert.equal(g.graces.length, 2);
  assert.equal(g.beats, 1);
  assert.ok(g.staccato && g.accent);
  const t = A.parseToken('c5/8t');
  near(t.beats, 1 / 3);
  assert.ok(t.tuplet);
  near(A.parseToken('c5/qt').beats, 2 / 3);
  assert.equal(A.parseToken('c5/h!tr').orn, 'tr');
  assert.equal(A.parseToken('{d5}(c4 e4)/h').keys.length, 2);
  // 今までの書き方は変わらない
  const old = A.parseToken('c5/q.~');
  assert.equal(old.beats, 1.5);
  assert.ok(old.tie && !old.tuplet && old.graces.length === 0 && !old.orn);
});

test('不正な書き方は、はっきりしたエラーにする', () => {
  const bad = ['c5/8.t', '{}c5/q', '{d5 e5 f5 g5}c5/q', 'c5/q!xx', 'c5/q!st!st', 'c5/q!tr!mor', 'r/q!st', '{d5}r/q', '(c4 e4)/h!tr', '{x9}c5/q', 'c5/qtt', 'c5/q!', 'c5/q!!st'];
  bad.forEach((tok) => assert.throws(() => A.parseToken(tok), (e) => /書き方|付点|前打音|記号|休符|和音|1つ|重な/.test(e.message), tok));
});

test('3連符は同じ長さ3つで1組、前打音は拍に数えない', () => {
  const c = A.compileSong(mk(['c5/q c5/8t d5/8t e5/8t c5/h', '{d5}c5/qt d5/qt e5/qt g5/h'], ['c3/w', 'c3/w']));
  near(c.lens[0], 4);
  near(c.lens[1], 4);
  near(c.rh[2].t, 1 + 1 / 3); // 8t の2つ目
  assert.equal(c.rh[1].tupGroup.length, 3);
  const grace = c.rh.find((n) => n.graces.length);
  near(grace.t, 4);
  near(grace.beats, 2 / 3);
  assert.throws(() => A.compileSong(mk(['c5/8t d5/8t c5/q c5/h c5/q'], ['c3/w'])), /3連符/);
  assert.throws(() => A.compileSong(mk(['c5/8t d5/8t e5/qt c5/h'], ['c3/w'])), /3連符/);
});

test('判定：飾りの音は判定に入らない（本体の音だけ）', () => {
  const plain = A.compileSong(mk(['c5/q d5/q e5/q f5/q'], ['c3/w']));
  const deco = A.compileSong(mk(['{b4 d5}c5/q!st d5/q!tr e5/q!mor f5/q!turn!ac'], ['c3/w']));
  const sig = (c) => A.buildEvents(c, 'rh', [0, 1]).map((e) => `${e.t}:${e.keys.map((k) => k.midi)}`).join('|');
  assert.equal(sig(deco), sig(plain));
  const tri = A.compileSong(mk(['c5/8t d5/8t e5/8t r/q r/h'], ['c3/w']));
  assert.equal(sig(tri), '0:72|0.3333333333333333:74|0.6666666666666666:76');
});

test('スウィングでも3連符ははねない・ふつうの8分は今までどおりはねる', () => {
  const song = mk(['c5/q c5/8t d5/8t e5/8t c5/8 d5/8 c5/q'], ['c3/w'], { swing: true });
  const evs = A.buildEvents(A.compileSong(song), 'rh', [0, 1]);
  const beatOf = (i) => A.evBeat(song, evs[i]);
  near(beatOf(1), 1);
  near(beatOf(2), 1 + 1 / 3);
  near(beatOf(3), 1 + 2 / 3);
  near(beatOf(4), 2);
  near(beatOf(5), 2 + 2 / 3); // ふつうの8分の裏は 2/3 へ
  // 拍の裏（0.5）に当たる3連符でも、はねない
  const odd = mk(['c5/8 c5/8t d5/8t e5/8t c5/8 c5/h'], ['c3/w'], { swing: true });
  const e2 = A.buildEvents(A.compileSong(odd), 'rh', [0, 1]);
  near(A.evBeat(odd, e2[1]), 0.5);
});

test('飾りの音の並び：トリルは本体で終わる、モルデント・ターンは隣の音', () => {
  const c = A.compileSong(mk(['c5/h!tr c5/q!mor c5/q!turn'], ['c3/w']));
  const base = c.rh[0].keys[0].step;
  const tr = A.ornamentSeq(c.rh[0], 'C');
  assert.ok(tr.length % 2 === 1 && tr.length >= 3);
  assert.ok(tr.every((o, i) => o.key.step === base + (i % 2)));
  near(tr.reduce((a, o) => a + o.dur, 0), 2);
  const mor = A.ornamentSeq(c.rh[1], 'C');
  assert.deepEqual(Array.from(mor, (o) => o.key.step - base), [0, -1, 0]);
  const turn = A.ornamentSeq(c.rh[2], 'C');
  assert.deepEqual(Array.from(turn, (o) => o.key.step - base), [1, 0, -1, 0]);
  near(turn.reduce((a, o) => a + o.dur, 0), 1);
  // へ長調：ラの上の隣はシ♭
  const f = A.compileSong(mk(['a4/h!tr r/h'], ['c3/w'], { key: 'F' }));
  assert.equal(A.ornamentSeq(f.rh[0], 'F')[1].key.acc, -1);
});

test('お手本：前打音は直前に短く、スタッカートは短く、アクセントは強く', () => {
  const sec = (b) => b * 0.5;
  const plain = W.plan([handOf(mk(['c5/q d5/q r/h'], ['c3/w']))], 0, 4, sec);
  const deco = W.plan([handOf(mk(['{b4}c5/q!st d5/q!ac r/h'], ['c3/w']))], 0, 4, sec);
  const grace = deco.find((n) => n.midi === 71);
  const main = deco.find((n) => n.midi === 72);
  assert.ok(grace && grace.time < main.time && main.time - grace.time < 0.2, '前打音は本体の直前');
  assert.ok(main.duration < plain.find((n) => n.midi === 72).duration, 'スタッカートは短く');
  assert.ok(deco.find((n) => n.midi === 74).velocity > plain.find((n) => n.midi === 74).velocity, 'アクセントは強く');
  assert.equal(plain.length, 2); // 今までの曲は音の数も変わらない
  const tr = W.plan([handOf(mk(['c5/h!tr r/h'], ['c3/w']))], 0, 4, sec);
  assert.ok(tr.length >= 3 && tr.every((n) => n.midi === 72 || n.midi === 74));
  assert.equal(tr[tr.length - 1].midi, 72);
  // 先頭の音の前打音も、0 秒より前にはみ出さない
  const first = W.plan([handOf(mk(['{d5}c5/q r/q r/h'], ['c3/w']))], 0, 4, sec);
  assert.ok(first.length === 2 && first.every((n) => n.time >= 0));
});

test('お手本：3連符はその位置で鳴らす（スウィングの曲でも）', () => {
  const song = mk(['c5/8t d5/8t e5/8t r/q r/h'], ['c3/w'], { swing: true });
  const notes = W.plan([handOf(song)], 0, 4, (b, n) => A.playBeat(song, b, !!(n && n.tuplet)) * 0.5);
  near(notes[1].time, 0.5 / 3);
  near(notes[2].time, 1 / 3);
});

test('簡易の左手（lhs）の音も前打音の配列を持ち、お手本の準備で落ちない', () => {
  const song = mk(['c5/q d5/q e5/h'], ['c3/q e3/q g3/h']);
  const c = A.compileSong(song);
  assert.ok(c.lhs.length > 0);
  c.lhs.forEach((n) => { assert.ok(Array.isArray(n.graces) && n.graces.length === 0); assert.equal(A.ornamentSeq(n, song.key), null); });
  const lhsHand = c.lhs.map((n) => ({ ...n, midis: n.keys.map(midiOf), graceMidis: n.graces.map(midiOf), ornSeq: [] }));
  const notes = W.plan([lhsHand], 0, 4, (b) => b * 0.6);
  assert.equal(notes.length, 1);
  near(notes[0].duration, 4 * 0.6);
});

test('お手本：タイでつながったトリルは、最後の本体の音をタイの終わりまでのばす', () => {
  const sec = (b) => b * 0.6;
  const notes = W.plan([handOf(mk(['c5/h~!tr c5/h'], ['c3/w']))], 0, 4, sec);
  const last = notes[notes.length - 1];
  assert.equal(last.midi, 72);
  near(last.time + last.duration, 4 * 0.6);
  // タイなしなら今までどおり2拍で終わる
  const plain = W.plan([handOf(mk(['c5/h!tr r/h'], ['c3/w']))], 0, 4, sec);
  const pl = plain[plain.length - 1];
  near(pl.time + pl.duration, 2 * 0.6);
});

test('roomy の曲だけ、小節を広げて描く', () => {
  vm.runInContext(src.slice(src.indexOf('const FLOW_MEASURE_PAD'), src.indexOf('const renderSong = ')) + '; this.flowLayout = flowLayout;', ctx);
  const w = (extra) => ctx.flowLayout(A.compileSong(mk(['c5/w'], ['c3/w'], extra)))[1];
  assert.equal(w({}), 34 + 4 * 38);
  assert.equal(w({ roomy: true }), 34 + 4 * 70);
});

const same = (midi, k) => midi === midiOf(k);

test('自分のペース：楽譜どおりに弾いた飾りの音はミスにせず、関係のない音はミスのまま', () => {
  const song = mk(['{d5}c5/q e5/q!tr g5/q a5/q', 'c5/w!tr', 'c5/q r/q r/h'], ['c3/w', 'c3/q e3/q g3/q e3/q', 'c3/w']);
  const evs = A.buildEvents(A.compileSong(song), 'both', [0, 3]);
  const deco = (pos, midi) => A.isPaceDeco(evs, pos, midi, 'C', same);
  assert.equal(deco(0, 74), true); // 前打音のレ
  assert.equal(deco(1, 74), false); // 本体のあとのレは、ちがう音
  assert.equal(deco(2, 77), true); // ミのトリルの上の隣（ファ）
  assert.equal(deco(2, 76), true); // トリルでもう一度弾く本体
  assert.equal(deco(0, 66), false);
  assert.equal(deco(2, 66), false);
  // 左手が動く間も、次の小節の頭までも、長いトリルは続けてよい
  const next = evs.findIndex((e) => e.t === 8);
  assert.equal(deco(next - 1, 74), true);
  assert.equal(deco(next, 74), true);
});

test('テンポ：前打音は直前だけ、飾りは本体が伸びている間だけ', () => {
  const song = mk(['r/q {d5}c5/q r/q e5/q!tr', 'r/w'], ['r/w', 'r/w']);
  const evs = A.buildEvents(A.compileSong(song), 'rh', [0, 2]);
  const deco = (beat, midi) => A.isTempoDeco(evs, beat, midi, 'C', same, (e) => e.t, 0.2);
  assert.equal(deco(0.9, 74), true);
  assert.equal(deco(0.2, 74), false); // 早すぎる前打音
  assert.equal(deco(1.5, 74), false); // 本体のあと
  assert.equal(deco(3.5, 77), true);
  assert.equal(deco(4.5, 77), false); // トリルが終わったあと
  assert.equal(deco(3.5, 66), false);
});

test('3連符が続いても拍の誤差がたまらず、お手本に前の区切りの音が入り込まない', () => {
  const bar = 'c5/8t d5/8t e5/8t c5/8t d5/8t e5/8t c5/8t d5/8t e5/8t c5/8t d5/8t e5/8t';
  const c = A.compileSong(mk(Array(40).fill(bar), Array(40).fill('c3/w')));
  c.starts.forEach((t, i) => assert.equal(t, i * 4));
  c.rh.filter((n) => Math.abs(n.t - Math.round(n.t)) < 1e-6).forEach((n) => assert.equal(n.t, Math.round(n.t)));
  const hand = c.rh.map((n) => ({ ...n, midis: n.keys.map(midiOf) }));
  for (let m = 1; m < 40; m++) assert.equal(W.plan([hand], m * 4, m * 4 + 4, (b) => b).length, 12);
});
