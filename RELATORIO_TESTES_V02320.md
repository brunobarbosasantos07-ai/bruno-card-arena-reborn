# Testes V0.23.20
- node --check app.js: aprovado.
- node tests/test_v02320.js: aprovado, inclui regressões anteriores, migração da Torre com recorde 90 e saldo diário, contagem por classe, 500 elencos fixos de cinco adversários sem chefes, bloqueio de pools vazios, resgate/upgrade/essência com pool sintético e restauração do pool vazio, derrota e nova tentativa com mesmos rivais, histórico e pagamento único.
- python tests/test_v02320_browser.py: aprovado. Chromium com armazenamento simulado e service worker bloqueado; inclui La-Liga, draft, PvP, mapa de quinze andares, cinco rivais iguais à batalha, botões de resgate bloqueados, retorno à luta, ranking, logout e largura de 390px sem overflow horizontal.
- Partidas encerradas por HP forçado nos testes. Não comprova balanceamento em partidas completas. Não validado em Windows/iPhone real nem cache offline.
