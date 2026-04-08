const express = require("express");
const app = express();

app.use(express.json());

let data = { mensaje: "sin datos" };

// Minecraft envía datos
app.post("/minecraft", (req, res) => {
  data = req.body;
  console.log("Minecraft:", data);
  res.send("ok");
});

// Roblox recibe datos
app.get("/roblox", (req, res) => {
  res.json(data);
});

app.get("/", (req, res) => {
  res.send("Servidor activo 🚀");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Running on " + PORT));