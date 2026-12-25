import test from 'node:test';
import assert from 'node:assert/strict';
import { validateForm } from '../src/validate.js';
test('半角なら申し込める', () => {
  assert.deepEqual(validateForm({ name: '山田', phone: '090-1234-5678', zip: '123-4567', count: '2' }), {});
});
