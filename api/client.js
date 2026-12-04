const API_URL = "http://localhost:3000/api/v1/tasks";

async function obtenerTareas(){
    const respuesta = await fetch(API_URL);
    const datos = await respuesta.json();
    return datos;
}