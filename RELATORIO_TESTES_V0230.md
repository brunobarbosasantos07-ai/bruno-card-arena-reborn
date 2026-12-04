# Testes V0.23.0
- `node tests/test_v0230.js`: PASS. Migração V0.22.0 sem sobrescrita da chave anterior; 30 campanhas simuladas (cinco colocações em seis Cups), oito confrontos por chave, adversários do universo correto, sorteios e limites, proteção contra prêmio repetido, resgates Gold/Legend/essência de cada universo, recusa de essência de outro universo, XP, fragmentos, limite diário, migração de semifinal antiga e renderização.
- `python tests/test_v0230_browser.py`: PASS. Chromium headless com código e CSS em memória e armazenamento simulado, viewport 390×844. Inventário agrupado, dungeons, três vitórias da Shenlong, chave, requisitos da Akatsuki, resgate e largura da tela; sem erros JS.
- `node --check app.js`: PASS.
- Artes anteriores preservadas; 35 novos SVGs. Integridade dos arquivos verificada contra o ZIP anterior.
- Não testado em Windows/Safari reais; teste do servidor local/service worker e carregamento nativo das imagens no dispositivo pendente. As campanhas usam resultados forçados de combate nos testes de lógica, não uma análise de balanceamento real.
