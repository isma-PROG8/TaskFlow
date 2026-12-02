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

## Definición de roles

## Técnica few-shot

## Resolución de problemas con IA y sin IA

## Ampliación de TaskFlow (filtros, búsqueda y edición)
