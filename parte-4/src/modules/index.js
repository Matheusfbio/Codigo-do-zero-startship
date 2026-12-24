import { readCsv } from "./reader.js";

try {
  const records = readCsv("../../data/lancamentos.csv")

  console.log("Arquivo carregado!");
  console.log(`Total de registros: ${records.length}`);
} catch (error) {
   console.error("Erro:", error.message);
}