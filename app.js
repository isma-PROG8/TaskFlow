const formulario = document.getElementById("formulario-tarea");
const inputTarea = document.getElementById("add-tarea");
const listaTareas = document.getElementById("lista-tareas");
const plantilla = document.getElementById("plantilla-tarea");
const botonTodas = document.getElementById("filtrar-todas");
const botonCompletadas = document.getElementById("filtrar-completadas");
const botonPendientes = document.getElementById("filtrar-pendientes");

let tareas = [];
let filtroActual = "todas";


formulario.addEventListener("submit", function (event) {
    event.preventDefault();
    const tarea = {
        id: Date.now(),
        texto: inputTarea.value,
        completada: false
    };
    tareas.push(tarea);
    guardarTareas();
    renderizarTareas();
    inputTarea.value = "";
});
botonTodas.addEventListener("click", function(){
    filtroActual = "todas";
    renderizarTareas();
});
botonCompletadas.addEventListener("click", function(){
    filtroActual = "completadas";
    renderizarTareas();
});
botonPendientes.addEventListener("click", function(){
    filtroActual = "pendientes";
    renderizarTareas();
});

function renderizarTareas() {
    listaTareas.innerHTML = "";

    const tareasFiltradas = tareas.filter(function(tarea){
        if (filtroActual ==="pendientes") {
            return tarea.completada === false;  
        }
        if (filtroActual === "completadas"){
            return tarea.completada === true;
        }
        return true;
    });

    for (const tarea of tareasFiltradas) {
        const clon = plantilla.content.cloneNode(true);
        clon.querySelector(".texto-tarea").textContent = tarea.texto;
        const botonEliminar = clon.querySelector(".eliminar-tarea");
        botonEliminar.addEventListener("click", function () {
            tareas = tareas.filter(function (t) {
                return t.id !== tarea.id;
            });
            guardarTareas();
            renderizarTareas();
        });
        const check = clon.querySelector(".completar-tarea");
        check.checked = tarea.completada;
        check.addEventListener("change", function () {
            tarea.completada = check.checked;
            guardarTareas();
            renderizarTareas();
        });
        listaTareas.appendChild(clon);
    }
}
function guardarTareas() {
    localStorage.setItem("tareas", JSON.stringify(tareas));
}
const tareasGuardadas = localStorage.getItem("tareas");
if (tareasGuardadas !== null){
    tareas = JSON.parse(tareasGuardadas);
}
renderizarTareas();