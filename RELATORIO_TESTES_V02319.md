# Testes V0.23.19
- node --check app.js: passou.
- node tests/test_v02319.js: passou, regressões e testes novos (PvP sem Gold, XP, limite diário de guilda, bronze Blast, vice Beat, ranking IA, Torre andares 10/91, derrota, limite de Gold, Suporte, premiações).
- python tests/test_v02319_browser.py: passou no Chromium com armazenamento simulado, service worker bloqueado; inscrição La-Liga 5, velocidade 4x, nove decisões de draft, resultado PvP, retorno à Arena, navegação Torre, vitória e próximo andar, ranking e premiações, largura 390px sem rolagem horizontal na Torre, logout.
- Partidas de teste concluídas forçando HP a zero; não constituem simulação completa do balanceamento. Não validado no Windows/iPhone real, cache offline ou multiplayer.
