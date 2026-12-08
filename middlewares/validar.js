const mongoose = require('mongoose');

const FECHA_DD_MM_AAAA = /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;

// Valida tipo y largo de cada campo antes de que llegue a la base de datos
const validarItem = (req, res, next) => {
  const { name, description, dueDate } = req.body || {};

  const errores = [];
  if (typeof name !== 'string' || name.trim().length === 0 || name.length > 100) {
    errores.push('name debe ser texto de 1 a 100 caracteres');
  }
  if (typeof description !== 'string' || description.trim().length === 0 || description.length > 500) {
    errores.push('description debe ser texto de 1 a 500 caracteres');
  }
  if (typeof dueDate !== 'string' || !FECHA_DD_MM_AAAA.test(dueDate)) {
    errores.push('dueDate debe tener el formato dd/mm/aaaa');
  }

  if (errores.length > 0) {
    return res.status(400).json({ error: 'Parametros incorrectos.', detalles: errores });
  }

  // Solo se pasan los campos esperados (se ignora cualquier otro campo enviado)
  req.item = { name: name.trim(), description: description.trim(), dueDate };
  next();
};

// Rechaza ids que no son ObjectId validos de MongoDB
const validarId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'Parametros incorrectos. Se requiere un id valido.' });
  }
  next();
};

module.exports = { validarItem, validarId };
