const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { PORT, CORS_ORIGINS } = require('./config');
const authMiddleware = require('./middleware');
const tasksRouter = require('./routes/tasks');
const goalsRouter = require('./routes/goals');
const connectDB = require('./db');

const app = express();

// Conectar a MongoDB
connectDB();

// Cabeceras de seguridad HTTP y se oculta "X-Powered-By: Express"
app.use(helmet());

// CORS: solo los origenes de la lista blanca pueden llamar a la API desde un navegador
app.use(cors({
  origin: (origin, callback) => {
    // Peticiones sin origen (curl, Postman, servidor a servidor) no pasan por CORS
    if (!origin || CORS_ORIGINS.includes(origin)) return callback(null, true);
    return callback(null, false);
  },
  methods: ['GET', 'POST', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Limite de peticiones por IP: frena fuerza bruta sobre la API key y abuso del servidor
app.use(rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  limit: 100,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Demasiadas peticiones. Intenta de nuevo en 15 minutos.' },
}));

// Cuerpo JSON de maximo 10 KB
app.use(express.json({ limit: '10kb' }));

app.use(authMiddleware);
app.use(tasksRouter);
app.use(goalsRouter);

// Manejador de errores: responde un mensaje generico sin mostrar el stack trace
app.use((err, req, res, _next) => {
  const status = err.status || err.statusCode || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ error: status >= 500 ? 'Error interno del servidor' : 'Peticion invalida' });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
