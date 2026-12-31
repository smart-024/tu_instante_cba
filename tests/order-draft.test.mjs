import test from 'node:test';
import assert from 'node:assert/strict';
import { parseOrderDraft, deserializeOrderDraft } from '../src/data/polaroid-options.ts';

const draft = { size: 'mini', border: 'corazones', quantity: 24, text: 'Un día en Córdoba' };

test('preserves an order selection and caption across serialization', () => {
  assert.deepEqual(deserializeOrderDraft(JSON.stringify(draft)), draft);
});

test('optional empty text and a 50-character emoji caption are valid', () => {
  assert.deepEqual(parseOrderDraft({ ...draft, text: '' }), { ...draft, text: '' });
  const text = '📷'.repeat(50);
  assert.equal(parseOrderDraft({ ...draft, text }).text, text);
  assert.equal(parseOrderDraft({ ...draft, text: text + 'a' }), null);
});

test('missing and corrupted saved drafts do not create an order', () => {
  for (const value of [null, '', '{broken', '{}', 'null', '[]', '"a string"']) {
    assert.equal(deserializeOrderDraft(value), null);
  }
});

test('unsupported choices and malformed fields are rejected', () => {
  for (const invalid of [
    { ...draft, size: 'grande' },
    { ...draft, border: 'rayas' },
    { ...draft, quantity: 1 },
    { ...draft, quantity: '24' },
    { ...draft, text: null },
    { size: 'mini' },
  ]) assert.equal(parseOrderDraft(invalid), null);
});

test('caption markup stays plain data for textContent rendering', () => {
  const text = '<img src=x onerror=alert(1)>';
  assert.equal(deserializeOrderDraft(JSON.stringify({ ...draft, text })).text, text);
});
