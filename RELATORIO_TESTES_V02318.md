# Testes V0.23.18
- node --check app.js: passou.
- node tests/test_v02318.js: passou. Regressões de Cups, troféus, Jornada, elenco, save; novos casos de La-Liga com 5 membros NV 0/1, 9 decisões de draft, rodada 17, relógio de 300 segundos, 4x, pausa, menu e logout.
- python tests/test_v02318_browser.py: passou no Chromium com armazenamento simulado e service worker bloqueado. Inscrição com 5 cartas, início de luta, 4x, nove decisões, logout sem erro JavaScript.
- Sem validação em Windows real ou de cache offline no dispositivo do jogador; os testes de cronômetro simularam passagem de tempo.
