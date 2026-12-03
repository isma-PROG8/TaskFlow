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