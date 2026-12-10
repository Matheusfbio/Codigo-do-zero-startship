# Referências — index.js

## Módulos Node.js

- [fs](https://nodejs.org/api/fs.html) — leitura e escrita de arquivos (`readFileSync`, `writeFileSync`)
- [path](https://nodejs.org/api/path.html) — manipulação de caminhos (`path.join`, `__dirname`)

## String

- [trim](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/String/trim) — remove espaços nas extremidades
- [toLowerCase](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/String/toLowerCase) — converte para minúsculas
- [normalize](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/String/normalize) — normaliza unicode, usado com `NFD` para remover acentos
- [replace](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/String/replace) — substitui trechos com string ou regex
- [split](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/String/split) — divide string em array por separador

## Array

- [find](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/find) — retorna o primeiro elemento que satisfaz a condição
- [map](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/map) — transforma cada elemento e retorna novo array
- [filter](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/filter) — retorna novo array com elementos que passam na condição
- [forEach](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach) — itera sobre cada elemento sem retornar valor
- [push](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/push) — adiciona elementos ao final do array

## Números e validação

- [parseFloat](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/parseFloat) — converte string para número decimal
- [isNaN](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/isNaN) — verifica se o valor não é um número
- [Math.min](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Math/min) — retorna o menor valor entre os argumentos

## Data

- [Date](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Date) — criação e manipulação de datas (`new Date()`, `.getTime()`)

## JSON

- [JSON.parse](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse) — converte string JSON em objeto
- [JSON.stringify](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify) — converte objeto em string JSON

## Sintaxe moderna (ES6+)

- [Destructuring](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment) — extrai valores de arrays e objetos (`const [a, b] = arr`, `const { x } = obj`)
- [Spread syntax](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Operators/Spread_syntax) — expande iteráveis (`...array`, `...objeto`)
- [Template literals](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Template_literals) — strings com interpolação `` `${variavel}` ``
- [for...of](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Statements/for...of) — itera sobre valores de um iterável
- [Logical AND &&](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Operators/Logical_AND) — usado para spread condicional `...(cond && { chave: valor })`
