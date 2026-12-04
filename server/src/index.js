const express = require("express");
const { PORT } = require("./config/env");
const taskRoutes = require("./routes/task.routes");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/v1/tasks", taskRoutes);

app.get("/", function (req, res) {
    res.json({ mensaje: "Servidor de TaskFlow funcionando" });
});
app.use(function (err, req, res, next) {
    if (err.message === "NOT_FOUND") {
        return res.status(404).json({ error: "Tarea no encontrada" });
    }

    console.error(err);
    res.status(500).json({ error: "Error interno del servidor" });
});

app.listen(PORT, function () {
    console.log("Servidor escuchando en http://localhost:" + PORT);
});