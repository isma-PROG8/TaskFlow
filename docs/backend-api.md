# Herramientas para el desarrollo de APIs

Información sobre cuatro herramientas habituales al trabajar con APIs REST: qué son, para qué se usan y cómo encajarían en TaskFlow.

## Axios

**Qué es:** una librería de JavaScript para hacer peticiones HTTP, tanto en el navegador como en Node.js. Es una alternativa a la función nativa `fetch`.

**Por qué se usa:**
- Convierte automáticamente las respuestas JSON en objetos de JavaScript, sin necesidad de llamar a `respuesta.json()`.
- Lanza un error automáticamente cuando el servidor responde con un código de error (4xx o 5xx). Con `fetch`, en cambio, hay que comprobarlo a mano con `respuesta.ok`.
- Permite configurar una URL base y cabeceras comunes una sola vez para todas las peticiones.
- Permite añadir interceptores: funciones que se ejecutan antes de cada petición o después de cada respuesta, por ejemplo para añadir un token de autenticación.

**En TaskFlow:** el archivo `api/client.js` usa `fetch`. Con Axios no harían falta el `respuesta.json()` ni las comprobaciones `if (!respuesta.ok)` de cada función.

## Postman

**Qué es:** una aplicación para probar APIs sin necesidad de tener un frontend. Permite construir peticiones HTTP eligiendo el método, la URL, las cabeceras y el cuerpo, y ver la respuesta completa con su código de estado.

**Por qué se usa:**
- Probar cada ruta del backend mientras se desarrolla.
- Forzar errores a propósito para comprobar las validaciones y el manejo de errores.
- Guardar las peticiones en colecciones, que se pueden exportar y compartir con el equipo.
- Automatizar pruebas sobre las respuestas.

**En TaskFlow:** la colección `docs/TaskFlow-API-Isma_Garcia.postman_collection.json` contiene las pruebas de la API, tanto las correctas (`200`, `201`, `204`) como los errores forzados (`400` y `404`).

## Sentry

**Qué es:** una plataforma de monitorización de errores para aplicaciones en producción.

**Por qué se usa:**
- Cuando una aplicación ya está publicada, el desarrollador no está mirando la consola del servidor ni la del navegador de cada usuario. Sentry recoge automáticamente los errores que se producen.
- Avisa al equipo cuando aparece un error nuevo.
- Muestra información para solucionarlo: el mensaje, el archivo y la línea donde ocurrió, cuántos usuarios se han visto afectados y en qué navegador o entorno.
- Funciona tanto en el frontend como en el backend.

**En TaskFlow:** el middleware global de errores del backend muestra los errores no controlados con `console.error`. En producción, además, se enviarían a Sentry para enterarse de los fallos sin depender de revisar la terminal.

## Swagger

**Qué es:** un conjunto de herramientas para documentar APIs REST siguiendo la especificación **OpenAPI**, un formato estándar para describir una API: sus rutas, los métodos, los datos que recibe cada una y las respuestas posibles.

**Por qué se usa:**
- A partir de esa descripción, Swagger UI genera una página web interactiva con toda la documentación de la API.
- Desde esa página se pueden probar las rutas directamente en el navegador.
- Sirve como contrato entre el equipo de backend y el de frontend: todos saben qué envía y qué devuelve cada ruta.
- La documentación se mantiene ordenada y en un formato estándar que entienden muchas herramientas.

**En TaskFlow:** la tabla de rutas del README cumple esa función de forma manual. Con Swagger, esa documentación sería interactiva y se podrían probar las rutas sin usar Postman.

## Resumen

| Herramienta | Para qué sirve | Cuándo se usa |
|---|---|---|
| Axios | Hacer peticiones HTTP desde el código | Al programar el cliente |
| Postman | Probar la API | Durante el desarrollo |
| Swagger | Documentar la API de forma interactiva | Para que otros sepan usarla |
| Sentry | Detectar y avisar de errores | Con la aplicación en producción |

## Fuentes

- [Documentación de Axios](https://axios-http.com)
- [Documentación de Postman](https://learning.postman.com)
- [Documentación de Sentry](https://docs.sentry.io)
- [Documentación de Swagger](https://swagger.io/docs)