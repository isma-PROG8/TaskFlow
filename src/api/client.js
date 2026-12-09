let API_URL = "https://task-flow-api-seven.vercel.app/api/v1/tasks";

if (window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost") {
    API_URL = "http://localhost:3000/api/v1/tasks";
}

async function obtenerTareas() {
    const respuesta = await fetch(API_URL);
    const datos = await respuesta.json();
    if (!respuesta.ok) {
        throw new Error(datos.error);
    }
    return datos;
}

async function crearTarea(texto) {
    const respuesta = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ texto: texto })
    });
    const datos = await respuesta.json();
    if (!respuesta.ok) {
        throw new Error(datos.error);
    }
    return datos;
}

async function eliminarTarea(id) {
    const respuesta = await fetch(API_URL + "/" + id, {
        method: "DELETE"
    });
    if (!respuesta.ok) {
        throw new Error("No se pudo eliminar la tarea");
    }
}

async function actualizarTarea(id, cambios) {
    const respuesta = await fetch(API_URL + "/" + id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cambios)
    });
    const datos = await respuesta.json();
    if (!respuesta.ok) {
        throw new Error(datos.error);
    }
    return datos;
}