- **Parte 1 — Python:** consulta avaliações de um curso e calcula a média ponderada, usando o número de respostas como peso. A chamada à API é simulada com `unittest.mock`; o arquivo de documentação também discute validação dos dados e cuidados com a requisição. Veja `test.py` e `DOC.md`. Um ponto a revisar: o código carrega variáveis de ambiente, mas o token continua definido diretamente no arquivo Python.

## Pré-requisitos

Você precisa ter o Node.js instalado. Para verificar, abra o terminal e digite:

```bash
node -v
```

Se aparecer um número de versão (ex: `v20.0.0`), está pronto. Se não, baixe em [nodejs.org](https://nodejs.org).

## Passo a passo

**1. Abra o terminal**

No Windows: pressione `Win + R`, digite `cmd` e Enter.  
No Mac/Linux: procure por "Terminal" nos aplicativos.

**2. Navegue até a pasta do projeto**

```bash
cd caminho/para/parte-4
```

**3. Execute o script**

```bash
npm run processar
```

O script vai ler o arquivo `data/lancamentos.json`, processar os registros e salvar o resultado em `output/lancamentos_tratados.json`.

---

## Resultado da execução

```
Registros com problemas: 1

[Carla Dias Furtado]
  - E-mail ausente
```

### Resumo

| Métrica                      | Quantidade |
| ---------------------------- | ---------- |
| Linhas lidas                 | 18         |
| Linhas tratadas sem problema | 17         |
| Linhas marcadas com problema | 1          |

### Tabela gerada (`lancamentos_tratados.json`)

| Nome               | E-mail                          | Problemas         |
| ------------------ | ------------------------------- | ----------------- |
| Breno Tavares      | breno.tavares@example.com       |                   |
| Lorena Couto       | lorena.couto@example.com        |                   |
| Carla Dias Furtado | —                               | E-mail ausente    |
| Otávio Sampaio     | otavio.sampaio@example.com      |                   |
| Murilo Antunes     | murilo.antunes@example.com      |                   |
| Tomás Lacerda      | tomas.lacerda@example.com       |                   |
| Breno Tavares      | breno.tavares@example.com       |                   |
| Lorena Couto       | lorena.couto@example.com        |                   |
| Carla Dias Furtado | carla.furtado@example.com       |                   |
| Olívia Nunes       | olivia.nunes@example.com        |                   |
| Olívia Nunes       | olivia.nunes@example.com        |                   |
| Heitor Valadares   | heitor.valadares@example.com    |                   |
| Isadora Valadares  | isadora.valadares@example.com   |                   |
| Otávio Sampaio     | otavio.sampaio@example.com      |                   |
| Renan Bastos       | renan.bastos@example.com        |                   |
| Renan Bastos       | renan.bastos@example.com        |                   |
| Tomás Lacerda      | tomas.lacerda@example.com       |                   |
| Otávio Sampaio     | otavio.sampaio@example.com      |                   |
