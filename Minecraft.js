const axios = require("axios");

setInterval(() => {
    const data = {
        player: "Steve",
        x: Math.floor(Math.random() * 100),
        y: 64,
        z: Math.floor(Math.random() * 100)
    };

    axios.post("http://192.168.5.13:3000/update", data)
        .then(() => console.log("Enviado:", data))
        .catch(err => console.log("Error:", err.message));

}, 1000);