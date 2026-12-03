# Prompts utilizados

## Prompts de la comparativa ChatGPT y Claude

### Prueba A: explicación de conceptos

> Explícame qué es LocalStorage en JavaScript, para qué sirve y por qué hay que usar JSON.stringify al guardar datos. Soy estudiante de desarrollo web.

### Prueba B: detección de errores

> Este código de JavaScript debería devolver cuántas tareas están completadas, pero no funciona. Encuentra los errores y explícalos:

```js
function contarCompletadas(tareas) {
    let contador = 0;
    for (const tarea of tareas) {
        if (tarea.completada = true) {
            contador++;
        }
        return contador;
    }
}
const total = contarCompletadas(tareas).lenght;
```

### Prueba C: generación de funciones

> Escribe una función en JavaScript llamada buscarTareas que reciba un array de tareas (objetos con id, texto y completada) y un texto de búsqueda, y devuelva solo las tareas cuyo texto contenga ese texto, sin distinguir mayúsculas y minúsculas.

## Prompts de refactorización y documentación

**Refactorización (modo Ask de Cursor):**

> @app.js Analiza este código y propón refactorizaciones para eliminar código repetido y mejorar su legibilidad, sin cambiar su funcionamiento. No modifiques el archivo, solo explícame las propuestas.

**JSDoc, primer intento (demasiado ambiguo):**

> @app.js Añade comentarios JSDoc en español a todas las funciones de este archivo. Solo añade los comentarios, no cambies nada del código.

Documentó también las funciones anónimas y empeoró la lectura.

**JSDoc, segundo intento (preciso):**

> @app.js Añade comentarios JSDoc en español solo a las funciones declaradas con nombre (function nombre()). No documentes las funciones anónimas de los addEventListener ni de los filter. No cambies nada del código.

Resultado correcto: 5 comentarios y el código intacto.

## Definición de roles

Empecé los prompts indicando a la IA qué papel tenía que adoptar:

> Actúa como un desarrollador frontend que ayuda a un estudiante de DAW. Mi proyecto usa HTML, Tailwind y JavaScript sin frameworks.

Así las respuestas se adaptan a mi nivel y a las tecnologías del proyecto, sin proponer frameworks ni librerías externas.

## Técnica few-shot

Después del rol, di ejemplos de mi propio código para que la IA siguiera mi estilo:

> Este es el estilo con el que escribo mis funciones. Sigue exactamente este estilo, con function y sin funciones flecha:

```js
function guardarTareas() {
    try {
        localStorage.setItem("tareas", JSON.stringify(tareas));
    } catch (error) {
        console.error("No se pudieron guardar las tareas:", error);
    }
}

botonTodas.addEventListener("click", function () {
    filtroActual = "todas";
    renderizarTareas();
});
```

**Resultado:** todo el código generado usó `function` y ninguna función flecha. En la comparativa, sin ejemplos, ChatGPT sí usó funciones flecha.

## Resolución de problemas con IA y sin IA

| | Sin IA | Con IA |
|---|---|---|
| Mejora | Botón "Eliminar completadas" (sencilla) | Edición de tareas (compleja) |
| Tiempo | 17 minutos | Unos 8 minutos |
| Errores | Un `=` de más, que encontré yo | La edición no era accesible con teclado; lo detecté al revisar |
| Comprensión | Entiendo todo el código | Usa conceptos que aún no domino |

Sin IA tardo más, pero aprendo más y entiendo todo lo que escribo. Con IA hago cosas más complejas en menos tiempo, pero necesito revisar el resultado con conocimiento para detectar fallos. Sin IA solo usé el autocompletado de IntelliSense, que no genera código nuevo.

## Ampliación de TaskFlow (filtros, búsqueda y edición)

**Búsqueda (con IA, rol y few-shot):** usando el rol y los ejemplos anteriores, pedí:

> Añade a TaskFlow un campo de búsqueda debajo de los filtros, con las mismas clases de Tailwind que el input del formulario y su label, que filtre la lista mientras se escribe, sin distinguir mayúsculas y minúsculas, y que funcione junto con los filtros Todas, Pendientes y Completadas.

Resultado: un `input type="search"` con su `label` y una búsqueda que se combina con los filtros.

**Eliminar completadas (sin IA):** un botón rojo, porque es una acción destructiva, que se queda solo con las tareas pendientes usando `filter` y guarda los cambios.

**Edición de tareas (con IA, rol y few-shot):**

> Añade a TaskFlow la edición de tareas: al hacer doble clic sobre el texto de una tarea, el texto se convierte en un input para editarlo. Al pulsar Enter se guarda el cambio (sin permitir texto vacío y usando trim), y al pulsar Escape se cancela. Usa la función guardarYRenderizar que ya existe. El input debe ser accesible y tener las mismas clases de Tailwind que el input del formulario.

La edición solo funcionaba con ratón, así que pedí la corrección:

> La edición solo funciona con doble clic y no es accesible con teclado. Haz que el texto de la tarea se pueda enfocar con Tab y que al pulsar Enter sobre él se active también la edición. Mantén el mismo estilo con function.

Resultado: el texto se puede enfocar con Tab y la edición se activa con Enter o Espacio.
