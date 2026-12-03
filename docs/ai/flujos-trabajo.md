# Flujo de trabajo con Cursor

## Instalación e interfaz de Cursor

Cursor es un editor de código basado en VS Code con un asistente de IA integrado. Se descarga desde cursor.com y, al instalarlo, permite importar la configuración de VS Code.

La interfaz es casi igual que la de VS Code: la manera de abrir un proyecto, explorador de archivos, terminal, Git. La principal diferencia es que en el lado derecho tienes un agente de IA disponible para tanto resolver dudas que te surjan o problemas mientras programas, como para decirle a través de tag @ o links lo que quieres que modifique de tu código y la manera de hacerlo.

La diferencia clave con un chat como ChatGPT o Claude es que la IA ve los archivos del proyecto y puede modificarlos directamente, sin copiar y pegar código.

## Chat contextual

Con **Ctrl + L** se abre el chat. Escribiendo `@` se adjunta un archivo para darle contexto.

**Prueba:** le pedí que me explicara la función `renderizarTareas` de `app.js`.

**Resultado:** explicó la función paso a paso, citando las líneas exactas de mi archivo y usando mis propios nombres de variables. También relacionó la función con otras partes del proyecto.

## Edición inline

Seleccionando código y pulsando **Ctrl + K** se puede pedir un cambio sobre ese fragmento.

**Prueba:** seleccioné `actualizarEstadisticas` y le pedí que añadiera comentarios explicando cada línea.

**Resultado:** mostró los cambios en verde y rojo, permitiendo aceptarlos o rechazarlos. Aprendí que, aunque se deshaga con Ctrl + Z, hay que guardar el archivo para que el cambio desaparezca de verdad; si no, se puede usar `git restore`.

## Cambios en varios archivos con Composer

En las versiones actuales, Composer se llama **Agent** (**Ctrl + I**). A diferencia del modo Ask, puede modificar varios archivos a la vez.

**Prueba:** le pedí un botón "Borrar completadas" con su lógica.

**Resultado:** modificó `index.html` y `app.js`, copió el estilo de mis botones y mi forma de programar, y arrancó un servidor para probar la app él solo. Sin embargo, puso el botón en azul como los filtros, aunque es una acción destructiva y debería distinguirse. La IA sigue la instrucción al pie de la letra, por lo que hay que revisar sus decisiones.

## Atajos de teclado

| Atajo | Función |
|---|---|
| Ctrl + L | Abrir el chat |
| `@archivo` | Añadir un archivo como contexto |
| Ctrl + K | Edición inline del código seleccionado |
| Ctrl + I | Abrir el modo Agent (antes Composer) |
| Ctrl + Z | Deshacer lo que ha cambiado de mi codigo |

## Mejoras de productividad

- Entender código propio o ajeno sin copiarlo a otra herramienta.
- Documentar o comentar funciones en segundos.
- Hacer cambios que afectan a varios archivos con una sola instrucción.
- Combinado con Git, se puede probar cualquier cambio y deshacerlo con `git restore` si no convence.

## Refactorización y validaciones con IA

**Refactorización:** usé el chat de Cursor en modo **Ask** (sin permiso para modificar archivos) para que analizara `app.js` y propusiera mejoras sin cambiar el funcionamiento. Detectó tres repeticiones y propuso tres cambios:

- Crear la función `guardarYRenderizar()`, que sustituye las tres parejas `guardarTareas()` + `renderizarTareas()`. **La apliqué.**
- Extraer la creación de cada tarea a una función `crearFila()`. **La descarté por ahora**: no aportaba lo suficiente para mi nivel y prefiero tener código que sepa explicar.
- Agrupar los filtros en un objeto `FILTROS` con funciones dentro. **La descarté**: es una solución elegante, pero usa conceptos que aún no domino.

Conclusión: la IA propone, pero la decisión de qué aplicar es del desarrollador.

**Validaciones:**
- `maxlength="100"` en el campo de texto, para que una tarea muy larga no rompa el diseño.
- `try/catch` al cargar y al guardar en LocalStorage. Lo comprobé en el navegador interno de Cursor, que bloquea LocalStorage: antes la aplicación dejaba de funcionar y ahora arranca vacía y muestra el error en consola.

**Documentación JSDoc:** le pedí a la IA que añadiera JSDoc a "todas las funciones" y documentó también las funciones anónimas de los `addEventListener` y los `filter`, partiendo líneas y empeorando la lectura. Deshice los cambios y repetí con un prompt más preciso ("solo a las funciones declaradas con nombre"). El resultado fueron 5 comentarios correctos y el código intacto.

## Servidores MCP

MCP (Model Context Protocol) es un estándar que permite conectar la IA con herramientas externas, como el sistema de archivos o GitHub.

**Configuración en Cursor:** añadí el servidor oficial de sistema de archivos (`@modelcontextprotocol/server-filesystem`) en el `mcp.json` de mi usuario, no del proyecto, para que no se suba al repositorio. Le di acceso solo a mi carpeta de prácticas. Cursor lo mostró conectado con 16 herramientas disponibles.

**Consulta en Cursor:** le pedí que listara mi carpeta de prácticas y describiera TaskFlow. Al mostrar la estructura, detecté que los archivos de documentación estaban en `docs/` en vez de en `docs/ai/`, como pide la tarea, y los moví con `git mv`.

**Problema:** tras esa consulta alcancé el límite de uso gratuito del Agent de Cursor y no pude seguir.

**Solución en VS Code con GitHub Copilot:**
- Copilot ya incluye un servidor MCP de GitHub (`github-mcp-server`).
- Añadí también el mismo servidor de sistema de archivos. VS Code usa casi el mismo formato JSON que Cursor, lo que demuestra que MCP es un estándar común.
- Al principio Copilot respondía que no tenía acceso a las herramientas: estaba en modo **Ask**, que no usa herramientas. Al cambiar a modo **Agent** funcionó.

**Consultas en VS Code:**
- Con `sistema-archivos`: localizó dónde se usa LocalStorage en TaskFlow y explicó para qué sirve cada uso.
- Con `github-mcp-server`: listó los 12 Pull Requests del repositorio, con su estado y sus ramas de origen y destino.