# Testes V0.21.1
- node --check app.js: PASS.
- tests/test_v0211_migration.js: PASS (migração V0.21.0 sem sobrescrever origem, saldos de materiais, boxes e fragmentos; elenco e matriz; 60 simulações de combate; regras de guilda e prêmios).
- tests/test_v0211_browser.py: PASS (Chromium 390px; navegação, filtros, saldos, troca de fragmentos, resgate de essência, abertura bloqueada, evolução Legend com consumo de item, regressão de campeonatos com resultados forçados e caminhos de imagens; sem erros JS).
- Windows/Safari e service worker não testados em dispositivo real. O ambiente usa DOM real com código em memória e armazenamento simulado.
