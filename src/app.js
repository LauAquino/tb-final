const cfg = require('./config');
const { calcularEquipaje } = require('./tarifas');

console.log(`TravelBooker | ambiente=${cfg.entorno} | tarifa=${cfg.tarifaEquipaje} USD`);
console.log(`Reserva con 3 maletas: ${calcularEquipaje(3, cfg.tarifaEquipaje)} USD`);
console.log(`Pasarela de pago: ${cfg.apiKeyPasarela ? 'configurada (' + cfg.apiKeyPasarela.slice(0, 3) + '***)' : 'NO configurada'}`);
