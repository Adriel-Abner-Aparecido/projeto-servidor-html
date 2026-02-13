const htmlResponse = (nome, numero, cor, cort) => {
  return `<!DOCTYPE html>
<html lang="pt-br">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Meu app</title></head>
<body>
  <h1 style="color: ${cor}; width: 100%; min-height: 100vh; display: flex; justify-content: center; align-items: center;">Olá ${nome}, você escolheu o número ${numero} e a cor ${cort}</h1>
</body>
</html>`;
};

const express = require("express");
const app = express();
app.use(express.json());
app.get(
  "/",
  (req, res, next) => {
    const queryKeys = Object.keys(req.query);
    const requiredKeys = ["nome", "numero", "cor"];
    const hasAllRequiredKeys = requiredKeys.every((key) =>
      queryKeys.includes(key),
    );
    if (!hasAllRequiredKeys) {
      return res.status(400).send("Faltam parâmetros obrigatórios");
    }
    next();
  },
  (req, res, next) => {
    const { cor } = req.query;
    const coresValidas = ["red", "green", "blue", "yellow", "purple"];
    if (!coresValidas.includes(cor)) {
      return res
        .status(400)
        .send(
          "Cor inválida. As cores válidas são: red, green, blue, yellow, purple",
        );
    }
    next();
  },
  (req, res, next) => {
    const { nome } = req.query;
    if (nome.length < 3) {
      return res.status(400).send("O nome deve conter pelo menos 3 caracteres");
    }
    next();
  },
  (req, res, next) => {
    const { numero } = req.query;
    if (isNaN(Number(numero))) {
      return res.status(400).send("O número deve ser do tipo numérico");
    }
    next();
  },
  (req, res) => {
    const { nome, numero, cor } = req.query;
    let cort;

    switch (cor) {
      case "red":
        cort = "vermelho";
        break;
      case "green":
        cort = "verde";
        break;
      case "blue":
        cort = "azul";
        break;
      case "yellow":
        cort = "amarelo";
        break;
      case "purple":
        cort = "roxo";
        break;
      default:
        cort = "cor desconhecida";
    }

    const response = htmlResponse(nome, numero, cor, cort);
    res.send(response);
  },
);
app.listen(3000, () => console.log("Servidor rodando na porta 3000"));
