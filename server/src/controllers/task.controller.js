const taskService = require("../services/task.service");

function obtenerTodas(req, res) {
    const tareas = taskService.obtenerTodas();
    res.status(200).json(tareas);
}

function crearTarea(req, res) {
    const { texto } = req.body;
    if (typeof texto !== "string" || texto.trim() === "") {
        return res.status(400).json({ error: "El texto de la tarea es obligatorio" });
    }

    const nuevaTarea = taskService.crearTarea({ texto: texto.trim() });
    res.status(201).json(nuevaTarea);
}

function eliminarTarea(req, res) {
    const id = Number(req.params.id);
    taskService.eliminarTarea(id);
    res.status(204).send();
}

function actualizarTarea(req, res) {
    const id = Number(req.params.id);
    const { texto, completada } = req.body;

    if (texto === undefined && completada === undefined) {
        return res.status(400).json({ error: "No se ha enviado ningún cambio" });
    }

    const cambios = {};

    if (texto !== undefined) {
        if (typeof texto !== "string" || texto.trim() === "") {
            return res.status(400).json({ error: "El texto de la tarea no puede estar vacío" });
        }
        cambios.texto = texto.trim();
    }

    if (completada !== undefined) {
        if (typeof completada !== "boolean") {
            return res.status(400).json({ error: "El campo completada debe ser true o false" });
        }
        cambios.completada = completada;
    }

    const tareaActualizada = taskService.actualizarTarea(id, cambios);
    res.status(200).json(tareaActualizada);
}

module.exports = { obtenerTodas, crearTarea, eliminarTarea, actualizarTarea };