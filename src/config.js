const requeridas = ['APP_ENV', 'TARIFA_EQUIPAJE', 'API_KEY_PASARELA'];
const faltantes = requeridas.filter((k) => !process.env[k]);
if (faltantes.length) {
  console.error(`FALTA CONFIGURACION: ${faltantes.join(', ')}`);
  process.exit(78);
}
module.exports = {
  entorno: process.env.APP_ENV,
  tarifaEquipaje: Number(process.env.TARIFA_EQUIPAJE),
  apiKeyPasarela: process.env.API_KEY_PASARELA,
};
