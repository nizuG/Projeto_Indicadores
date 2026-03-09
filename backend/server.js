const express = require("express");

const app = express();
app.use(express.json());

// rota de teste
app.get("/", (req, res) => {
  res.send("Hello World!!");
});

// inicia servidor
app.listen(5000, () => {
  console.log("Servidor rodando em http://localhost:5000");
});