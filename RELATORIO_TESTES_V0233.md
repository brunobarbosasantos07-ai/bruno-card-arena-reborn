# Testes V0.23.3

- `node --check app.js` e `node --check service-worker.js`: OK.
- `node tests/test_v0233.js`: OK. 40 campanhas temáticas simuladas, todas as posições; resgates, migração V0.23.2, permanência de troféus e regras dos 13 campeonatos; 13 caminhos de artes distintos.
- `python tests/test_v0232_profile_browser.py`: OK.
- `python tests/test_v0233_browser.py`: OK. Perfil em 390 × 844, 14 tipos de troféu, Major em destaque, vice com filtro prateado, oito imagens de Cups e inventário sem aba de troféus. Decodificação das 13 imagens PNG originais em memória no Chromium.
- Verificação dos 13 PNGs: RGBA 1254 × 1254, SHA-256 idêntico aos arquivos aprovados; nenhuma alteração nos pixels.

Limitações: não foi realizado teste em Windows/Safari reais nem verificada a instalação real do service worker. Nenhuma alteração de economia ou dos pools de boxes.
