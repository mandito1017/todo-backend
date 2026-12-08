const mongoose = require('mongoose');
const { MONGODB_URI } = require('./config');

const connectDB = async () => {
  try {
    // La cadena de conexion (con usuario y contrasena) viene de .env
    await mongoose.connect(MONGODB_URI);
    console.log('Conectado a MongoDB correctamente');
  } catch (error) {
    // No se imprime el error completo para no exponer la cadena de conexion
    console.error('Error al conectar a MongoDB:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
