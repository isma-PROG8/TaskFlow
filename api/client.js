const API_URL = "http://localhost:3000/api/v1/tasks";

async function obtenerTareas(){
    const respuesta = await fetch(API_URL);
    const datos = await respuesta.json();
    return datos;
}

async function crearTarea(texto) {
    const respuesta = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body:JSON.stringify({ texto: texto })
    });
    const tareaCreada = await respuesta.json();
    return tareaCreada;
}

async function eliminarTarea(id) {
    await fetch(API_URL + "/" + id, {
        method: "DELETE"
    });
}

async function actualizarTarea(id, cambios) {
    const respuesta = await fetch(API_URL + "/" + id, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cambios)
    });
    const tareaActualizada = await respuesta.json();
    return tareaActualizada;
}