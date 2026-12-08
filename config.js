// Configuracion centralizada: los secretos se leen de variables de entorno (.env)
// y NUNCA se escriben en el codigo fuente.
require('dotenv').config();

const requeridas = ['API_KEY', 'MONGODB_URI', 'CORS_ORIGINS'];
const faltantes = requeridas.filter((nombre) => !process.env[nombre]);

if (faltantes.length > 0) {
  console.error(`Faltan variables de entorno: ${faltantes.join(', ')}. Revisa el archivo .env (usa .env.example como guia).`);
  process.exit(1);
}

if (process.env.API_KEY.length < 32) {
  console.error('API_KEY debe tener al menos 32 caracteres. Genera una con: node -e "console.log(require(\'crypto\').randomBytes(32).toString(\'hex\'))"');
  process.exit(1);
}

module.exports = {
  PORT: Number(process.env.PORT) || 3001,
  API_KEY: process.env.API_KEY,
  MONGODB_URI: process.env.MONGODB_URI,
  // Lista de origenes permitidos separada por comas, p. ej. http://localhost:3000,http://localhost:5173
  CORS_ORIGINS: process.env.CORS_ORIGINS.split(',').map((o) => o.trim()).filter(Boolean),
};
