import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateOrderPrice, formatArs } from '../src/data/pricing.ts';

const mini = { size: 'mini', border: 'blanco', quantity: 12, text: '' };

test('12 white photos without text pay the full base price for each size', () => {
  assert.equal(calculateOrderPrice(mini).total, 12000);
  assert.equal(calculateOrderPrice({ ...mini, size: 'clasica' }).total, 18000);
  assert.equal(calculateOrderPrice(mini).discount, 0);
});

test('each patterned border adds 300 pesos to every photo', () => {
  for (const border of ['margaritas', 'corazones']) {
    const price = calculateOrderPrice({ ...mini, border });
    assert.equal(price.borderPerPhoto, 300);
    assert.equal(price.total, 15600);
  }
});

test('personalized text adds 300 per photo, while blank text has no charge', () => {
  assert.equal(calculateOrderPrice({ ...mini, text: 'Córdoba' }).total, 15600);
  assert.equal(calculateOrderPrice({ ...mini, text: '  \n ' }).total, 12000);
});

test('24 photos pay 90 percent of the entire subtotal including both extras', () => {
  const price = calculateOrderPrice({ ...mini, border: 'corazones', text: 'Ese día', quantity: 24 });
  assert.equal(price.pricePerPhoto, 1600);
  assert.equal(price.subtotal, 38400);
  assert.equal(price.discount, 3840);
  assert.equal(price.total, 34560);
});

test('36 classic photos with both extras pay 80 percent of the subtotal', () => {
  const price = calculateOrderPrice({ size: 'clasica', border: 'margaritas', text: 'Ese día', quantity: 36 });
  assert.equal(price.subtotal, 75600);
  assert.equal(price.discountPercent, 20);
  assert.equal(price.discount, 15120);
  assert.equal(price.total, 60480);
});

test('peso amounts use $, Argentine separators, and two decimal places', () => {
  assert.equal(formatArs(34560), '$34.560,00');
  assert.equal(formatArs(0), '$0,00');
  assert.equal(formatArs(1000.5), '$1.000,50');
});
