let tasks = [];

function obtenerTodas() {
    return tasks;
}

function crearTarea(data) {
    const tarea = {
        id: Date.now(),
        texto: data.texto,
        completada: false
    };
    tasks.push(tarea);
    return tarea;
}

function eliminarTarea(id) {
    const totalTareas = tasks.length;
    tasks = tasks.filter(function (tarea) {
        return tarea.id !== id;
    });
    if (totalTareas === tasks.length) {
        throw new Error("NOT_FOUND");
    }
}

function actualizarTarea(id, cambios) {
    const tarea = tasks.find(function (t) {
        return t.id === id;
    });
    if (!tarea) {
        throw new Error("NOT_FOUND");
    }
    if (cambios.texto !== undefined) {
        tarea.texto = cambios.texto;
    }
    if (cambios.completada !== undefined) {
        tarea.completada = cambios.completada;
    }
    return tarea;
}

module.exports = { eliminarTarea, obtenerTodas, crearTarea, actualizarTarea };