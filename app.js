const formulario = document.getElementById("formulario-tarea");
const inputTarea = document.getElementById("add-tarea");
const listaTareas = document.getElementById("lista-tareas");
const plantilla = document.getElementById("plantilla-tarea");
let tareas = [];

formulario.addEventListener("submit", function (event) {
    event.preventDefault();
    const tarea = {
        id: Date.now(),
        texto: inputTarea.value,
        completada: false
    };
    tareas.push(tarea);
    renderizarTareas();
    inputTarea.value = "";
});

function renderizarTareas() {
    listaTareas.innerHTML = "";

    for (const tarea of tareas) {
        const clon = plantilla.content.cloneNode(true);
        clon.querySelector(".texto-tarea").textContent = tarea.texto;
        listaTareas.appendChild(clon);
    }
}
