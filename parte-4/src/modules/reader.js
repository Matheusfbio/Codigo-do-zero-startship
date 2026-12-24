import fs from "node:fs";
import { parse }  from "csv-parse/sync"

export function readCsv(filePath) {
  // 1. Verificar se o arquivo existe
  if (!fs.existsSync(filePath)) {
    throw new Error(`Arquivo não encontrado: ${filePath}`);
  }
  // 2. Ler o conteúdo
  const file = fs.readFileSync(
    filePath,
    "utf-8"
  )
  // 3. Converter CSV em objetos
  const record = parse(file, {
    delimiter: ";",
    columns: true,
    skip_empty_lines: true,
  })
  // 4. Retornar os registros
  return record
  
}

