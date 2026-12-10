# Problemas Identificados na Função `buscar_avaliacoes`

## 1. Envio dos Filtros
- **Problema:** A requisição utiliza `data=json.dumps(filtro)` em uma chamada GET.
- **Solução:** Substituir por `params=filtro`, permitindo enviar os filtros como parâmetros de consulta na URL.

## 2. Ausência de Timeout
- **Problema:** A requisição não possui limite de espera.
- **Solução:** Adicionar `timeout=10` para evitar que o programa fique aguardando indefinidamente uma resposta.

## 3. Ausência de Verificação do Status HTTP
- **Problema:** O código converte diretamente a resposta para JSON, sem verificar se a requisição foi bem-sucedida.
- **Solução:** Adicionar `resposta.raise_for_status()` antes de `resposta.json()` para identificar respostas HTTP de erro.

## 4. Exposição de Credenciais
- **Problema:** A constante `API_TOKEN` contém uma credencial diretamente no código-fonte. Isso representa um risco de segurança, pois o token pode ser exposto caso o projeto seja compartilhado ou enviado para um repositório público.
- **Solução:** Utilizar variáveis de ambiente, por meio de um arquivo `.env`, e adicionar esse arquivo ao `.gitignore` para evitar o versionamento de informações sensíveis.

## 5. Uso de HTTP em vez de HTTPS
- **Problema:** A constante `API_URL` utiliza o protocolo HTTP, que não criptografa a comunicação entre o cliente e o servidor. Como a requisição envia um token de autenticação, existe o risco de exposição dessa credencial durante a transmissão.
- **Solução:** Alterar a URL para HTTPS, garantindo uma comunicação criptografada por TLS.

---

## Cálculo da Média Ponderada

### Pergunta
Com os dados de exemplo, qual resultado você considera correto? Mostre a conta e as decisões que tomou para chegar a ele.

### Metodologia
Para calcular a média ponderada, considerei a quantidade de respostas de cada turma como peso, utilizando a fórmula:
Média ponderada = Soma (nota × respostas) / Soma das respostas
Primeiramente, analisei os dados e identifiquei duas inconsistências:
### Análise dos Dados
Avançado B: apresenta nota 87, embora a escala permitida seja de 0 a 10. Como não há informação suficiente para afirmar que o valor correto seria 8,7, optei por desconsiderar esse registro temporariamente e recomendar a validação do dado.
Mentoria: apresenta zero respostas. Por esse motivo, não deve influenciar o cálculo da média ponderada.
Com os registros válidos, temos:

1. **Avançado B:** Apresenta nota 87, embora a escala permitida seja de 0 a 10. Como não há informação suficiente para afirmar que o valor correto seria 8,7, optei por desconsiderar esse registro temporariamente e recomendar a validação do dado.

2. **Mentoria:** Apresenta zero respostas. Por esse motivo, não deve influenciar o cálculo da média ponderada.

### Cálculo
Básico A: 9,0 × 40 = 360
Básico B: 8,5 × 10 = 85
Avançado A: 7,0 × 25 = 175
Soma ponderada: 360 + 85 + 175 = 620
Soma das respostas: 40 + 10 + 25 = 75
Resultado: 620 / 75 = 8,27
Portanto, considerando apenas os registros válidos, a média ponderada do curso é 8,27.
O resultado é provisório, pois depende da validação da nota da turma Avançado B.
### Análise dos

| Turma | Nota | Respostas | Nota × Respostas |
|-------|------|-----------|------------------|
| Básico A | 9,0 | 40 | 360 |
| Básico B | 8,5 | 10 | 85 |
| Avançado A | 7,0 | 25 | 175 |
| **Total** | - | **75** | **620** |

**Resultado:**
620 / 75 = 8,27
### Conclusão
Portanto, considerando apenas os registros válidos, a **média ponderada do curso é 8,27**.

> ⚠️ **Observação:** O resultado é provisório, pois depende da validação da nota da turma Avançado B.
