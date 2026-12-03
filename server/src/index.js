const express = require("express");
const { PORT } = require("./config/env");

const app = express();

app.use(express.json());

app.get("/", function (req, res) {
    res.json({ mensaje: "Servidor de TaskFlow funcionando" });
});

app.listen(PORT, function () {
    console.log("Servidor escuchando en http://localhost:" + PORT);
});