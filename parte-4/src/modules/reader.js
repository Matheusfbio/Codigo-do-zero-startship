import fs from "node:fs";
import { parse }  from "csv-parse/sync"

export function readCsv(filePath) {
  // 1. Verificar se o arquivo existe
  if (!fs.existsSync(filePath)) {
    throw new Error(`Arquivo não encontrado: ${filePath}`);
  }

  if (!fs.statSync(filePath).isFile()) {
    throw new Error("O caminho informado não é um arquivo.");
  }
  // 2. Ler o conteúdo
  const file = fs.readFileSync(
    filePath,
    "utf-8"
  )

  if (!file.trim()) {
    throw new Error("O arquivo está vazio.");
  }
  // 3. Converter CSV em objetos
  const record = parse(file, {
    delimiter: ";",
    columns: true,
    skip_empty_lines: true,
    bom: true
  })
  // 4. Retornar os registros
  return record
  
}

