function calcularEquipaje(maletas, tarifa) {
  return Math.max(maletas - 1, 0) * tarifa;
}

module.exports = { calcularEquipaje };
