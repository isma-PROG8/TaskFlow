# Reflexiones sobre el uso de IA

## Riesgos

- **Código que no se entiende:** la IA no escribe el código como lo escribiría yo. Usa términos o técnicas que no he visto o que solo sirven para situaciones concretas, y luego cuesta leerlo y entenderlo. En la edición de tareas usó `createElement`, `replaceWith` o `setCustomValidity`, que yo todavía no habría sabido escribir.
- **Hace lo que le pides, no lo que conviene:** puso el botón "Borrar completadas" en azul como los filtros, aunque es una acción destructiva, y la edición de tareas solo funcionaba con ratón, no con teclado. Tuve que detectarlo y pedir la corrección.
- **Prompts ambiguos, resultados excesivos:** al pedir JSDoc para "todas las funciones", documentó también las funciones anónimas y empeoró la lectura del código.
- **Errores con total seguridad:** en la comparativa, ChatGPT hizo una pregunta de test en la que ninguna opción era correcta.
- **Dependencia de herramientas con límites:** en Cursor alcancé el límite gratuito a mitad de la tarea y tuve que continuar con Copilot antes de tiempo.

Por eso hay que revisar todo lo que hace la IA, lo que añade, lo que elimina y lo que documenta: para que lo explique si tiene que ser así, o para que lo haga como lo haría una persona, de forma que el equipo lo entienda y uno mismo lo pueda explicar si hace falta.

## Beneficios

- **Aprendizaje:** desde el primer día de prácticas he aprendido cosas que no había usado. Por ejemplo, Tailwind: en mis proyectos frontend siempre había usado mi propia hoja CSS.
- **Velocidad:** la edición de tareas, más compleja, la hice con IA en unos 8 minutos; el botón de eliminar completadas, más sencillo, me llevó 17 minutos sin IA.
- **Contexto del proyecto:** Cursor y Copilot leen mis archivos y responden sobre mi propio código, sin copiar y pegar.
- **Revisión:** una consulta MCP me ayudó a detectar que la documentación no estaba en `docs/ai`.

## Cursor frente a GitHub Copilot

**Instalación:** Copilot me resultó más fácil porque viene integrado en VS Code: solo tuve que añadir una herramienta y ya funcionaba. Cursor tampoco fue difícil: se descarga desde su web oficial, se instala y se abre la carpeta del proyecto. El servidor MCP lo configuré en los dos con ayuda de Claude, porque era un tema nuevo para mí y quería aprender a hacerlo.

**Uso:** me he sentido más cómodo con Copilot, porque está integrado en el editor que uso siempre. Cursor es muy parecido, pero después de varias consultas me pidió pagar para seguir usando el Agent.

**Límites:** por el límite de Cursor no pude terminar la tarea con él y tuve que pasar a Copilot antes de lo previsto.

**Diferencias que he notado:** en Copilot, el modo **Ask** no usa herramientas; hay que cambiar a **Agent** para que use los servidores MCP. El formato de configuración MCP es casi igual en los dos, lo que demuestra que MCP es un estándar.

## Conclusión final

La IA es una herramienta muy útil para aprender, avanzar más rápido y entender el propio código, pero no sustituye saber programar. Lo que mejor me ha funcionado es escribir yo el código y usar la IA para dudas y revisiones, o, cuando genera código, revisarlo línea a línea antes de aceptarlo. Si no entiendo lo que ha escrito, no lo dejo en el proyecto.