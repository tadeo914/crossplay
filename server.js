const express = require("express");
const app = express();

app.use(express.json());

let playerData = {
    player: "nadie",
    x: 0,
    y: 0,
    z: 0
};

app.post("/update", (req, res) => {
    playerData = req.body;
    console.log("Datos recibidos:", playerData);
    res.send("OK");
});

app.get("/data", (req, res) => {
    res.json(playerData);
});

app.listen(3000, () => {
    console.log("Servidor activo en http://localhost:3000");
});