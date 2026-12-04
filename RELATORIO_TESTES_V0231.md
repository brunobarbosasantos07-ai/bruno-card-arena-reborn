# Testes V0.23.1
- `node --check app.js`: PASS.
- `node tests/test_v0231.js`: PASS — 40 campanhas simuladas (cinco colocações em oito Cups), oito confrontos por chave, adversários de cada universo, sorteio e proteção de premiação, Legend e essência restritas ao universo, resgates, limite diário e migração da V0.23.0 preservando coleções e chave anterior. Novas coleções iniciam zeradas.
- `python tests/test_v0231_browser.py`: PASS — Chromium headless 390×844 com armazenamento simulado, oito grupos no inventário, navegação, inscrição e três vitórias em cada nova Cup, dungeons, resgate e ausência de erros JS.
- Integridade do ZIP e preservação de todos os assets anteriores verificadas. 14 SVGs novos.
- Não representa teste de balanceamento real; Windows, Safari, HTTP local e service worker em dispositivo não validados nesta rodada.
