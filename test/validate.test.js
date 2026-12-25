import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeForm } from '../src/normalize.js';
import { validateForm } from '../src/validate.js';
test('半角なら申し込める', () => {
  assert.deepEqual(validateForm({ name: '山田', phone: '090-1234-5678', zip: '123-4567', count: '2' }), {});
});
test('全角の番号は半角にそろえて受け付ける', () => {
  const f = normalizeForm({ name: '山田', phone: '０９０－１２３４－５６７８', zip: '１２３－４５６７', count: '２' });
  assert.deepEqual(f, { name: '山田', phone: '090-1234-5678', zip: '123-4567', count: '2' });
  assert.deepEqual(validateForm(f), {});
});
test('長音やマイナス記号で区切った番号も受け付ける', () => {
  const f = normalizeForm({ name: '山田', phone: '０９０ー１２３４ー５６７８', zip: '１２３−４５６７', count: '6' });
  assert.deepEqual(validateForm(f), {});
});
test('お名前の長音は変えない', () => {
  assert.equal(normalizeForm({ name: 'マリー' }).name, 'マリー');
});
test('全角でも正しくない番号は断る', () => {
  const f = normalizeForm({ name: '山田', phone: '０９０', zip: '１２３', count: '７' });
  assert.deepEqual(Object.keys(validateForm(f)), ['phone', 'zip', 'count']);
});
test('番号が空なら断る', () => {
  assert.deepEqual(Object.keys(validateForm(normalizeForm({ name: '山田' }))), ['phone', 'zip', 'count']);
});
