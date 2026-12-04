# Testes V0.21.0

- `node --check app.js`: aprovado.
- `node tests/test_security.js`: aprovado.
- `node tests/test_v0210_migration.js`: aprovado; migração V0.20.0 e V0.16.1, preservação de títulos e pontos, chave anterior intacta, 60 simulações de treino, curva e teto, posições, limite diário, proteção de boxes, fragmentos, repetidas e requisitos.
- `python tests/test_v0210_browser.py`: aprovado em Chromium com viewport 390 px e armazenamento simulado; draft, combate, fluxo de quatro copas e quatro eventos (resultados forçados), prêmios, boxes bloqueadas, resgate e imagens.
- Windows e Safari não testados em dispositivo real; sem garantia de balanceamento econômico a longo prazo.
