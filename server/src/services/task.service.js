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

module.exports = { eliminarTarea, obtenerTodas, crearTarea };