const crypto = require('crypto');
const { API_KEY } = require('./config');

// Se comparan los hashes SHA-256 de ambas llaves con timingSafeEqual:
// asi la comparacion tarda lo mismo sin importar cuantos caracteres coincidan
// (evita ataques de tiempo) y ambos buffers siempre tienen la misma longitud.
const hashLlave = (valor) => crypto.createHash('sha256').update(String(valor)).digest();
const HASH_API_KEY = hashLlave(API_KEY);

const authMiddleware = (req, res, next) => {
  const apiKey = req.headers['authorization'];

  if (!apiKey || !crypto.timingSafeEqual(hashLlave(apiKey), HASH_API_KEY)) {
    return res.status(401).json({ error: 'No autorizado.' });
  }

  next();
};

module.exports = authMiddleware;
