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

module.exports = { obtenerTodas, crearTarea, eliminarTarea };