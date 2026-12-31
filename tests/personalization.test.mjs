import test from 'node:test';
import assert from 'node:assert/strict';
import { getPersonalization } from '../src/data/polaroid-options.ts';

test('personalization is optional and keeps spaces and punctuation as entered', () => {
  assert.deepEqual(getPersonalization(''), { text: '', count: 0, truncated: false });
  const text = '  Un día en Córdoba.  ';
  assert.equal(getPersonalization(text).text, text);
});

test('allows exactly 50 characters and trims a longer paste to 50', () => {
  const boundary = 'a'.repeat(50);
  assert.deepEqual(getPersonalization(boundary), { text: boundary, count: 50, truncated: false });
  assert.deepEqual(getPersonalization(boundary + 'más texto'), { text: boundary, count: 50, truncated: true });
});

test('accented Spanish text is counted without altering its content', () => {
  assert.deepEqual(getPersonalization('Córdoba, qué día'), {
    text: 'Córdoba, qué día', count: 16, truncated: false,
  });
});

test('combining accents and joined emoji each count as one visible character', () => {
  for (const character of ['e\u0301', '❤️', '👨‍👩‍👧‍👦', '📷']) {
    const boundary = character.repeat(50);
    assert.deepEqual(getPersonalization(boundary + 'x'), {
      text: boundary, count: 50, truncated: true,
    });
  }
});

test('does not split emoji at the character limit', () => {
  const text = 'a'.repeat(49) + '📷';
  assert.deepEqual(getPersonalization(text + 'x'), { text, count: 50, truncated: true });
});
