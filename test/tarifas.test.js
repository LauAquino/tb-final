const test = require('node:test');
const assert = require('node:assert');
const { calcularEquipaje } = require('../src/tarifas');

// CR-060: la primera maleta es gratis. T = 20 + último dígito del carnet.
const T = 28;

test('1 maleta no paga', () => {
  assert.strictEqual(calcularEquipaje(1, T), 0);
});

test('3 maletas pagan solo 2', () => {
  assert.strictEqual(calcularEquipaje(3, T), 2 * T);
});

test('0 maletas no pagan', () => {
  assert.strictEqual(calcularEquipaje(0, T), 0);
});
