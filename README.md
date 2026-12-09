# TaskFlow

Aplicación web de gestión de tareas con frontend en HTML, Tailwind y JavaScript, y un backend propio con una API REST desarrollada en Node.js y Express.

## Funcionalidades

- Crear, completar, editar y eliminar tareas
- Eliminar todas las tareas completadas a la vez
- Filtrar tareas: todas, pendientes o completadas
- Buscar tareas por texto
- Estadísticas en tiempo real
- Datos guardados en el servidor a través de una API REST
- Estados de carga, éxito y error en la interfaz
- Diseño responsive para móvil y escritorio
- Accesible con teclado y lectores de pantalla (atributos ARIA)

## Tecnologías

**Frontend**
- HTML5: estructura semántica
- Tailwind CSS: diseño y responsive (migrado desde CSS3)
- JavaScript: lógica de la interfaz y peticiones HTTP con `fetch`

**Backend**
- Node.js: entorno de ejecución de JavaScript en el servidor
- Express: framework para crear la API REST
- cors: permite que el frontend, desde otro origen, consuma la API
- dotenv: carga la configuración desde el archivo `.env`
- nodemon: reinicia el servidor automáticamente durante el desarrollo

**Herramientas**
- Postman: pruebas de la API
- Git y GitHub: control de versiones
- Vercel: despliegue del frontend

## Arquitectura de carpetas

```
TaskFlow/
├── index.html              Interfaz
├── app.js                  Lógica de la interfaz
├── src/
│   └── api/
│       └── client.js       Capa de red: todas las peticiones a la API
├── docs/                   Documentación, wireframe y colección de Postman
└── server/                 Backend
    ├── .env.example        Plantilla de variables de entorno
    ├── package.json
    └── src/
        ├── index.js        Punto de entrada: crea el servidor y registra los middlewares
        ├── config/
        │   └── env.js      Carga y valida las variables de entorno
        ├── routes/
        │   └── task.routes.js
        ├── controllers/
        │   └── task.controller.js
        └── services/
            └── task.service.js
```

### Arquitectura por capas

El backend sigue el principio de **separación de responsabilidades**. Cada petición recorre tres capas en un solo sentido:

```
Petición HTTP → routes → controllers → services
```

- **Rutas (`routes`):** asocian cada verbo HTTP y cada URL con una función del controlador. No contienen lógica.
- **Controladores (`controllers`):** extraen los datos de la petición (`req.params`, `req.body`), los validan, llaman al servicio y construyen la respuesta HTTP con el código de estado adecuado.
- **Servicios (`services`):** contienen la lógica de negocio. No conocen Express ni HTTP: son funciones de JavaScript que reciben datos y devuelven resultados o lanzan errores.

De momento, las tareas se guardan en un array en memoria dentro del servicio (persistencia simulada). Al reiniciar el servidor, los datos se pierden. Gracias a la arquitectura por capas, sustituirlo por una base de datos solo requerirá cambiar el servicio.

### Middlewares

En Express, una petición pasa por una cadena de middlewares: funciones que reciben la petición (`req`), la respuesta (`res`) y la función `next`, que cede el control al siguiente. Este proyecto usa, en este orden:

1. **`cors()`** (seguridad): añade las cabeceras de CORS a las respuestas, para que el navegador permita al frontend, servido desde otro origen, consumir la API.
2. **`express.json()`** (parseo): convierte el cuerpo JSON de la petición en un objeto de JavaScript disponible en `req.body`.
3. **Enrutador de tareas**, montado en el prefijo `/api/v1/tasks`.
4. **Middleware global de errores**: se reconoce por sus cuatro parámetros `(err, req, res, next)` y se registra al final, para capturar los errores lanzados en cualquier capa. Si el mensaje del error es `NOT_FOUND`, responde con un `404`. Cualquier otro error se registra en la consola con `console.error` y se responde con un `500` y un mensaje genérico, sin exponer detalles técnicos al cliente.

### Configuración

`src/config/env.js` carga el archivo `.env` con `dotenv` y comprueba que existe la variable `PORT`. Si no existe, lanza un error y el servidor no arranca. El archivo `.env` no se sube al repositorio; `server/.env.example` sirve de plantilla.

## API REST

URL base: `http://localhost:3000/api/v1/tasks`

| Método | Ruta | Descripción | Respuesta correcta |
|---|---|---|---|
| GET | `/api/v1/tasks` | Obtener todas las tareas | `200` con el array de tareas |
| POST | `/api/v1/tasks` | Crear una tarea | `201` con la tarea creada |
| PATCH | `/api/v1/tasks/:id` | Modificar el texto o el estado de una tarea | `200` con la tarea actualizada |
| DELETE | `/api/v1/tasks/:id` | Eliminar una tarea | `204` sin contenido |

### Ejemplos

**Crear una tarea**
```
POST /api/v1/tasks
Content-Type: application/json

{ "texto": "Comprar pan" }
```
Respuesta `201`:
```json
{ "id": 1796371968395, "texto": "Comprar pan", "completada": false }
```

**Marcar una tarea como completada**
```
PATCH /api/v1/tasks/1796371968395
Content-Type: application/json

{ "completada": true }
```
Respuesta `200`:
```json
{ "id": 1796371968395, "texto": "Comprar pan", "completada": true }
```

**Eliminar una tarea**
```
DELETE /api/v1/tasks/1796371968395
```
Respuesta `204`, sin contenido.

**Desde JavaScript (`fetch`)**
```js
const respuesta = await fetch("http://localhost:3000/api/v1/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ texto: "Comprar pan" })
});
const tarea = await respuesta.json();
```

### Validaciones y errores

| Caso | Código | Respuesta |
|---|---|---|
| POST sin texto, vacío o que no es un texto | `400` | `{ "error": "El texto de la tarea es obligatorio" }` |
| PATCH sin ningún cambio | `400` | `{ "error": "No se ha enviado ningún cambio" }` |
| PATCH con texto vacío | `400` | `{ "error": "El texto de la tarea no puede estar vacío" }` |
| PATCH con `completada` que no es `true` ni `false` | `400` | `{ "error": "El campo completada debe ser true o false" }` |
| PATCH o DELETE de una tarea que no existe | `404` | `{ "error": "Tarea no encontrada" }` |
| Error no controlado del servidor | `500` | `{ "error": "Error interno del servidor" }` |

## Frontend

El frontend no guarda datos en el navegador: todas las operaciones pasan por la API.

- **`src/api/client.js`** agrupa las peticiones HTTP (`obtenerTareas`, `crearTarea`, `actualizarTarea` y `eliminarTarea`). Usa `fetch` con `async/await` y, si la respuesta no es correcta (`respuesta.ok` es `false`), lanza un error con el mensaje que envía el servidor.
- **`app.js`** gestiona la interfaz y muestra tres estados en cada operación:
  - **Carga:** "Cargando tareas..." mientras llega la respuesta
  - **Éxito:** se pintan las tareas y se borra cualquier mensaje anterior
  - **Error:** un mensaje en rojo si el servidor no responde o devuelve un `400`, `404` o `500`

## Cómo ejecutarlo

### Requisitos
- Node.js
- Un navegador
- Extensión Live Server de VS Code (recomendada)

### 1. Clonar el repositorio
```
git clone https://github.com/isma-PROG8/TaskFlow.git
cd TaskFlow
```

### 2. Arrancar el backend
```
cd server
npm install
```
Copia `server/.env.example` como `server/.env`. Después:
```
npm run dev
```
El servidor queda escuchando en `http://localhost:3000`.

### 3. Abrir el frontend
Abre `index.html` con Live Server. La app se conectará automáticamente a la API.

## Pruebas de la API

La colección de Postman está en `docs/TaskFlow-API-Isma_Garcia.postman_collection.json`. Se puede importar en Postman e incluye peticiones correctas y errores forzados: crear una tarea sin texto (`400`), actualizar con un dato inválido (`400`) y actualizar o eliminar una tarea que no existe (`404`).

## Demo

- **Frontend:** [taskflow-two-chi-75.vercel.app](https://taskflow-two-chi-75.vercel.app)
- **API:** [task-flow-api-seven.vercel.app/api/v1/tasks](https://task-flow-api-seven.vercel.app/api/v1/tasks)

El frontend y el backend están desplegados en Vercel como dos proyectos separados del mismo repositorio. El backend usa `server` como directorio raíz y la variable de entorno `PORT` configurada en Vercel.

`src/api/client.js` elige la URL de la API según dónde se abre la página: en local (`localhost` o `127.0.0.1`) usa `http://localhost:3000`, y en cualquier otro caso, la API de Vercel.

Como las tareas se guardan en un array en memoria, y en Vercel el servidor se ejecuta como una función que puede reiniciarse, las tareas pueden borrarse pasado un tiempo. Para que se conserven haría falta una base de datos.

## Documentación

- [Wireframe](docs/wireframe.jpg)
- [Documentación del uso de IA](docs/ai)
- [Herramientas de backend: Axios, Postman, Sentry y Swagger](docs/backend-api.md)

## Wireframe

![Esquema a mano de TaskFlow](docs/wireframe.jpg)

## Autor

Ismael García Navarro