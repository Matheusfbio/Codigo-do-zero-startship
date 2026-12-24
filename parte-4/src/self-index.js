const fs = require("fs");
const path = require("path");

const input = JSON.parse(
  fs.readFileSync(path.join(__dirname, "../data/lancamentos.json"), "utf-8")
);

const products_valide = ["Curso Básico", "Curso Avançado", "Mentoria"];

const email = "Breno.Tavares@example.com"

function normalizarEmail(email) {
  return email.trim().toLowerCase();
}

// console.log(normalizarEmail(email));
console.log(input);
