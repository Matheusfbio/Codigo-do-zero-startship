const fs = require("fs");
const path = require("path");

const PRODUTOS_VALIDOS = ["Curso Básico", "Curso Avançado", "Mentoria"];

function normalizarEmail(email) {
  return email.trim().toLowerCase();
}

function normalizarValor(valor) {
  const limpo = valor.replace("R$", "").replace(/\./g, "").replace(",", ".").trim();
  const numero = parseFloat(limpo);
  return isNaN(numero) ? null : numero;
}

function processarLancamentos(lancamentos) {
  const chavesDuplicatas = {};

  return lancamentos.map((registro, indice) => {
    const problemas = [];

    // E-mail
    const email = normalizarEmail(registro.email);
    if (!email) problemas.push("E-mail ausente");

    // Valor
    const valor = normalizarValor(registro.valor);
    if (valor === null) problemas.push(`Valor inválido: "${registro.valor}"`);

    return {
      nome: registro.nome.trim(),
      email: email || null,
      problemas,
    };
  });
}

const entrada = JSON.parse(
  fs.readFileSync(path.join(__dirname, "../data/lancamentos.json"), "utf-8")
);

const resultado = processarLancamentos(entrada);

fs.writeFileSync(
  path.join(__dirname, "../output/lancamentos_tratados.json"),
  JSON.stringify(resultado, null, 2),
  "utf-8"
);

const comProblemas = resultado.filter((r) => r.problemas.length > 0);
console.log(`Registros com problemas: ${comProblemas.length}`);
comProblemas.forEach((r, i) => {
  console.log(`\n[${r.nome}]`);
  r.problemas.forEach((p) => console.log(`  - ${p}`));
});
