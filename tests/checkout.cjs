const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const vm = require('node:vm');
const source = fs.readFileSync('lib/checkout.ts', 'utf8');
const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
const context = { exports: {} };
vm.runInNewContext(code, context);
const { totals } = context.exports;
const item = (price, quantity = 1, salePrice = 0) => ({ product: { price, salePrice }, quantity });

test('empty bag has no delivery cost, including express', () => {
  assert.equal(totals([]).total, 0);
  assert.equal(totals([], 'SPARKLE10', true).total, 0);
});
test('sale price and quantities determine subtotal', () => {
  const result = totals([item(2500, 2, 1990)]);
  assert.equal(result.subtotal, 3980);
  assert.equal(result.shipping, 0);
  assert.equal(result.total, 3980);
});
test('free shipping threshold is inclusive and based on subtotal before promo', () => {
  assert.equal(totals([item(3499)]).shipping, 149);
  assert.equal(totals([item(3500)]).shipping, 0);
  assert.equal(totals([item(3500)], 'SPARKLE10').total, 3150);
});
test('promo ignores case and surrounding spaces, unknown codes do not discount', () => {
  assert.equal(totals([item(2990)], ' sparkle10 ').discount, 299);
  assert.equal(totals([item(2990)], 'INVALID').discount, 0);
});
test('express delivery remains charged for qualifying free standard orders', () => {
  const result = totals([item(5000)], 'SPARKLE10', true);
  assert.equal(result.shipping, 249);
  assert.equal(result.total, 4749);
});
test('promo rounds to whole rupees without changing line item prices', () => {
  assert.equal(totals([item(1599)] , 'SPARKLE10').discount, 160);
});
