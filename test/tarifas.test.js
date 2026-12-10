const test = require('node:test');
const assert = require('node:assert');
const { calcularEquipaje } = require('../src/tarifas');

test('2 maletas a 25 USD cuestan 50 USD', () => {
  assert.strictEqual(calcularEquipaje(2, 25), 50);
});
