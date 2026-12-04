const formulario = document.getElementById("formulario-tarea");
const inputTarea = document.getElementById("add-tarea");
const listaTareas = document.getElementById("lista-tareas");
const plantilla = document.getElementById("plantilla-tarea");
const botonTodas = document.getElementById("filtrar-todas");
const botonCompletadas = document.getElementById("filtrar-completadas");
const botonPendientes = document.getElementById("filtrar-pendientes");
const inputBusqueda = document.getElementById("buscar-tarea");
const totalTareas = document.getElementById("total-tareas");
const pendientesTareas = document.getElementById("pendientes-tareas");
const completadasTareas = document.getElementById("completadas-tareas");
const progresoTareas = document.getElementById("progreso-tareas");
const botonBorrarCompletadas = document.getElementById("borrar-completadas");
const estadoRed = document.getElementById("estado-red");

let tareas = [];
let filtroActual = "todas";

formulario.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (inputTarea.value.trim() === "") {
        return;
    }
    try {
        const tarea = await crearTarea(inputTarea.value.trim());
        tareas.push(tarea);
        mostrarEstado("", false);
        renderizarTareas();
        inputTarea.value = "";
    } catch (error) {
        mostrarEstado("No se pudo crear la tarea: " + error.message, true);
    }
});

botonTodas.addEventListener("click", function () {
    filtroActual = "todas";
    renderizarTareas();
});
botonCompletadas.addEventListener("click", function () {
    filtroActual = "completadas";
    renderizarTareas();
});
botonPendientes.addEventListener("click", function () {
    filtroActual = "pendientes";
    renderizarTareas();
});
inputBusqueda.addEventListener("input", function () {
    renderizarTareas();
});
botonBorrarCompletadas.addEventListener("click", async function () {
    const completadas = tareas.filter(function (tarea) {
        return tarea.completada === true;
    });
    try {
        for (const tarea of completadas) {
            await eliminarTarea(tarea.id);
            tareas = tareas.filter(function (t) {
                return t.id !== tarea.id;
            });
        }
        mostrarEstado("", false);
    } catch (error) {
        mostrarEstado("No se pudieron eliminar todas las completadas: " + error.message, true);
    }
    renderizarTareas();
});

/**
 * Pinta en la lista las tareas que coinciden con el filtro activo.
 * También actualiza las estadísticas y el botón de filtro seleccionado.
 * @returns {void}
 */
function renderizarTareas() {
    listaTareas.innerHTML = "";

    const tareasFiltradas = tareas.filter(function (tarea) {
        const coincideBusqueda = tarea.texto.toLowerCase().includes(inputBusqueda.value.toLowerCase());
        if (!coincideBusqueda) {
            return false;
        }
        if (filtroActual === "pendientes") {
            return tarea.completada === false;
        }
        if (filtroActual === "completadas") {
            return tarea.completada === true;
        }
        return true;
    });

    for (const tarea of tareasFiltradas) {
        const clon = plantilla.content.cloneNode(true);
        const textoTarea = clon.querySelector(".texto-tarea");
        textoTarea.textContent = tarea.texto;
        textoTarea.setAttribute("tabindex", "0");
        textoTarea.setAttribute("role", "button");
        textoTarea.setAttribute("aria-label", "Editar tarea: " + tarea.texto);
        textoTarea.addEventListener("dblclick", function () {
            iniciarEdicionTarea(textoTarea, tarea);
        });
        textoTarea.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                iniciarEdicionTarea(textoTarea, tarea);
            }
        });
        const botonEliminar = clon.querySelector(".eliminar-tarea");
        botonEliminar.setAttribute("aria-label", "Eliminar tarea: " + tarea.texto);
        botonEliminar.addEventListener("click", async function () {
            try {
                await eliminarTarea(tarea.id);
                tareas = tareas.filter(function (t) {
                    return t.id !== tarea.id;
                });
                mostrarEstado("", false);
                renderizarTareas();
            } catch (error) {
                mostrarEstado("No se pudo eliminar la tarea: " + error.message, true);
            }
        });

        const check = clon.querySelector(".completar-tarea");
        check.setAttribute("aria-label", "Marcar como completada: " + tarea.texto);
        check.checked = tarea.completada;
        check.addEventListener("change", async function () {
            try {
                const tareaActualizada = await actualizarTarea(tarea.id, { completada: check.checked });
                tarea.completada = tareaActualizada.completada;
                mostrarEstado("", false);
            } catch (error) {
                mostrarEstado("No se pudo actualizar la tarea: " + error.message, true);
            }
            renderizarTareas();
        });
        listaTareas.appendChild(clon);
    }
    actualizarEstadisticas();
    marcarFiltroActivo();
}

function iniciarEdicionTarea(textoTarea, tarea) {
    const inputEdicion = document.createElement("input");
    inputEdicion.type = "text";
    inputEdicion.maxLength = 100;
    inputEdicion.value = tarea.texto;
    inputEdicion.setAttribute("aria-label", "Editar tarea: " + tarea.texto);
    inputEdicion.className = "bg-white text-black px-2 py-1 rounded focus:outline-2 focus:outline-sky-500";
    textoTarea.replaceWith(inputEdicion);
    inputEdicion.focus();
    inputEdicion.select();

    inputEdicion.addEventListener("input", function () {
        inputEdicion.setCustomValidity("");
        inputEdicion.removeAttribute("aria-invalid");
    });
    inputEdicion.addEventListener("keydown", async function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            const textoEditado = inputEdicion.value.trim();
            if (textoEditado === "") {
                inputEdicion.setCustomValidity("El texto de la tarea no puede estar vacío.");
                inputEdicion.setAttribute("aria-invalid", "true");
                inputEdicion.reportValidity();
                return;
            }
            try {
                const tareaActualizada = await actualizarTarea(tarea.id, { texto: textoEditado });
                tarea.texto = tareaActualizada.texto;
                mostrarEstado("", false);
                renderizarTareas();
            } catch (error) {
                mostrarEstado("No se pudo editar la tarea: " + error.message, true);
            }
        }
        if (event.key === "Escape") {
            renderizarTareas();
        }
    });
}

/**
 * Calcula totales, pendientes, completadas y porcentaje de progreso, y los muestra en pantalla.
 * @returns {void}
 */
function actualizarEstadisticas() {
    const total = tareas.length;
    const completadas = tareas.filter(function (tarea) {
        return tarea.completada === true;
    }).length;
    const pendientes = total - completadas;
    let progreso = 0;
    if (total > 0) {
        progreso = Math.round((completadas / total) * 100);
    }
    totalTareas.textContent = total;
    completadasTareas.textContent = completadas;
    pendientesTareas.textContent = pendientes;
    progresoTareas.textContent = progreso;
}
/**
 * Resalta el botón del filtro activo y deja el resto en el estilo por defecto.
 * @returns {void}
 */
function marcarFiltroActivo() {
    const botones = [botonTodas, botonPendientes, botonCompletadas];

    for (const boton of botones) {
        boton.classList.remove("bg-yellow-400");
        boton.classList.add("bg-sky-500");
        boton.setAttribute("aria-pressed", "false");
    }

    let botonActivo = botonTodas;
    if (filtroActual === "pendientes") {
        botonActivo = botonPendientes;
    }
    if (filtroActual === "completadas") {
        botonActivo = botonCompletadas;
    }

    botonActivo.classList.remove("bg-sky-500");
    botonActivo.classList.add("bg-yellow-400");
    botonActivo.setAttribute("aria-pressed", "true");
}

function mostrarEstado(mensaje, esError) {
    estadoRed.textContent = mensaje;
    if (esError) {
        estadoRed.classList.add("text-red-400");
    } else {
        estadoRed.classList.remove("text-red-400");
    }
}

async function cargarTareas() {
    mostrarEstado("Cargando tareas...", false);
    try {
        tareas = await obtenerTareas();
        mostrarEstado("", false);
        renderizarTareas();
    } catch (error) {
        mostrarEstado("No se han podido cargar las tareas, Comprueba que el servidor esta encendido", true);
    }
}
cargarTareas();
