# Relatório de testes V0.23.30

- node --check app.js/service-worker.js: OK.
- test_v02330.js: 17 chefes, resgate, fontes bloqueadas, migração, recompensa mensal, Kame, potencial. OK.
- test_v02330_full.js: 128 personagens, 1.024 referências de arte distintas e existentes, 50 sorteios iniciais, 7 boxes, 6 resgates Torre, exclusividade, fragmentos incrementais, sinergias, migração, 5 colocações Guerra, reinício quinzenal e cinco duelos com turnos reais. OK.
- test_v02330_circuit.js: La-Liga e circuito completo com níveis de guilda configurados para testar requisitos; 8 Cups × 5 colocações, 4 campeonatos avançados × 5 colocações, premiação e recarga de save; resultados de batalha controlados. OK.
- test_v02325_browser.py: La-Liga, Blast, draft, 8 Cups, sem erros JS. OK.
- test_v02330_browser.py: Guerra, chefe Master, Box Elite, resgate da Torre, viewport 390px, sem erros JS. OK.
- 1949 assets anteriores comparados byte a byte e preservados, 1 novo SVG.

Limites: os testes de colocação usam resultados controlados, não representam win rate real. Cinco duelos reais são apenas amostra inicial. Chromium com armazenamento simulado e service worker bloqueado, sem validar o Windows/Safari reais, cache ou multiplayer. Os testes antigos que pressupõem pools vazios ou chefes não recrutáveis foram substituídos por casos atualizados.
