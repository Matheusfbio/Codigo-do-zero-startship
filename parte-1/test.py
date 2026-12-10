from unittest.mock import MagicMock, patch

import requests
from dotenv import load_dotenv

load_dotenv()

API_URL = "https://api.exemplo.com.br/v1/avaliacoes"
API_TOKEN = "tk_live_a1b2c3d4e5f6"
NOTA_MAXIMA = 10
TOTAL_TURMAS = 4

def buscar_avaliacoes(curso_id):
    headers = {"Authorization": "Bearer " + API_TOKEN}
    filtro = {"curso_id": curso_id, "periodo": "2026-10"}
    resposta = requests.get(API_URL, headers=headers,

    #Troquei data=json.dumps(filtro) por params=filtro para enviar os parâmetros na URL e Timeout de 10 segundos para evitar que a requisição fique pendente por muito tempo.
    params=filtro, timeout=10)
    return resposta.json()

def media_ponderada(avaliacoes):
    soma_ponderada = 0
    total_respostas = 0
    for turma in avaliacoes:
        try:
            # Verifica se a nota da turma é maior que a nota máxima permitida.
            if turma["nota"] > NOTA_MAXIMA:
                print(f"Nota inválida encontrada na turma: {turma}")
                continue

            soma_ponderada += turma["nota"] * turma["respostas"]
            total_respostas += turma["respostas"]

            # Printa os dados que estão sendo executados pelo for loop.
            print(f"Turma: {turma['turma']}, Nota: {turma['nota']}, Respostas: {turma['respostas']}")
            print(f"Soma ponderada: {soma_ponderada}")
            print(f"Total de respostas: {total_respostas}\n")
            # Printa a nota e o número de respostas da turma atual.
        except KeyError:
            print("Erro: chave 'nota' ou 'respostas' não encontrada na turma:", turma)
            continue
    return soma_ponderada / total_respostas

with patch("requests.get") as mock_get:
    mock_get.return_value = MagicMock()
    mock_get.return_value.json.return_value = [
        {"turma": "Básico A", "nota": 9.0, "respostas": 40},
        {"turma": "Básico B", "nota": 8.5, "respostas": 10},
        {"turma": "Avançado A", "nota": 7.0, "respostas": 25},
        {"turma": "Avançado B", "nota": 87, "respostas": 2},
        {"turma": "Mentoria", "nota": 9.5, "respostas": 0}
    ]
    avaliacoes = buscar_avaliacoes(12)
    media = media_ponderada(avaliacoes)
    print("Média ponderada do curso:", media)