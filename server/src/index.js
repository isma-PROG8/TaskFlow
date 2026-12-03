const express = require("express");
const { PORT } = require("./config/env");
const taskRoutes = require("./routes/task.routes");

const app = express();


app.use(express.json());
app.use("/api/v1/tasks", taskRoutes);

app.get("/", function (req, res) {
    res.json({ mensaje: "Servidor de TaskFlow funcionando" });
});

app.listen(PORT, function () {
    console.log("Servidor escuchando en http://localhost:" + PORT);
});