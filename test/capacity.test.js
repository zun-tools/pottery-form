import test from 'node:test';
import assert from 'node:assert/strict';
import { checkCapacity } from '../src/capacity.js';
test('合計がちょうど12人までは申し込める', () => {
  assert.deepEqual(checkCapacity([], 6), {});
  assert.deepEqual(checkCapacity([{ count: 6 }, { count: 4 }], 2), {});
});
test('12人を超える申し込みは残り人数を伝えて断る', () => {
  assert.match(checkCapacity([{ count: 6 }, { count: 4 }], 3).count, /残り2人/);
});
test('満席なら受付終了と伝える', () => {
  assert.match(checkCapacity([{ count: 6 }, { count: 6 }], 1).count, /受付を終了/);
});
