# Testes V0.23.8

- `node --check app.js` e `node --check box-matrix.js`: OK.
- `node tests/test_v0238_naruto.js`: OK. 84 combatentes, 16 chefes, 100 fichas ativas, 15 pausadas, 64 imagens novas distintas, oito heróis incluídos na Akatsuki Cup; Kaguya pausada, Kyuubi removido; preservação de estágio, nível e XP, regressão de oito Cups, troféus, Jornada e guilda NV 0.
- `python tests/test_v0238_browser.py`: OK. HTML oficial das 64 cartas, oito imagens Naruto decodificadas no Chromium e renderizadas sem deformação; prévia de teste. Teste em memória, sem validar o servidor Windows ou Safari.
