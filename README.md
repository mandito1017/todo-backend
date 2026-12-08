#  Todo List - Backend

Backend desarrollado con Node.js y Express para gestionar tareas y metas personales.

##  Tecnologías utilizadas

- Node.js (LTS)
- Express
- MongoDB + Mongoose
- Seguridad: dotenv, helmet, express-rate-limit, CORS con lista blanca

##  Estructura del proyecto

todo-backend/
├── index.js              ← Servidor principal (helmet, CORS, rate limit, manejo de errores)
├── config.js             ← Lee y valida las variables de entorno
├── middleware.js         ← Autenticación con API Key (comparación en tiempo constante)
├── middlewares/validar.js← Validación de entradas e ids
├── db.js                 ← Conexión a MongoDB
├── routes/               ← Endpoints de tareas y metas
├── models/               ← Esquemas de Mongoose
├── .env.example          ← Plantilla de configuración (sin secretos)
└── README.md

##  Cómo ejecutar el proyecto

1. Clona el repositorio:
git clone https://github.com/mandito1017/todo-backend.git

2. Entra a la carpeta:

cd todo-backend

3. Instala las dependencias:
npm install

4. Crea tu archivo de configuración copiando la plantilla:

cp .env.example .env        (en Windows: copy .env.example .env)

5. Genera una API key nueva y pégala en `API_KEY` dentro de `.env`:

node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

6. Crea un usuario de MongoDB solo para la aplicación (en `mongosh`) y pon la contraseña en `MONGODB_URI`:

use todo-list
db.createUser({ user: "todo_app", pwd: "UNA_CONTRASENA_SEGURA", roles: [{ role: "readWrite", db: "todo-list" }] })

Luego activa la autenticación de MongoDB (en `mongod.cfg`: `security: authorization: enabled`) y reinicia el servicio.

7. Inicia el servidor:
node index.js

8. El servidor correrá en:
http://localhost:3001

##  Autenticación

Todos los endpoints requieren el header `Authorization` con el valor de `API_KEY` de tu archivo `.env`.
La llave nunca se escribe en el código ni en este README.

##  Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | /getTasks | Obtener todas las tareas |
| GET | /getGoals | Obtener todas las metas |
| POST | /addTask | Agregar una tarea |
| POST | /addGoal | Agregar una meta |
| DELETE | /removeTask/:id | Eliminar una tarea |
| DELETE | /removeGoal/:id | Eliminar una meta |

`name` (1-100 caracteres), `description` (1-500 caracteres) y `dueDate` (formato dd/mm/aaaa) son obligatorios.

##  Ejemplos de uso

### Obtener tareas
curl -H "Authorization: TU_API_KEY" http://localhost:3001/getTasks

### Agregar tarea
curl -X POST -H "Authorization: TU_API_KEY" -H "Content-Type: application/json" -d "{\"name\":\"Nueva tarea\",\"description\":\"Descripción\",\"dueDate\":\"31/05/2024\"}" http://localhost:3001/addTask

### Eliminar tarea
curl -X DELETE -H "Authorization: TU_API_KEY" http://localhost:3001/removeTask/ID_DE_LA_TAREA

##  Seguridad

- Los secretos (API key y cadena de conexión) se leen de `.env`, que está en `.gitignore`.
- La API key anterior quedó publicada en el historial de Git, por eso se reemplazó y no debe volver a usarse.
- Solo los orígenes en `CORS_ORIGINS` pueden llamar a la API desde un navegador.
- Máximo 100 peticiones por IP cada 15 minutos.
- Se validan tipos, largo y formato de los datos y de los ids antes de usar la base de datos.
