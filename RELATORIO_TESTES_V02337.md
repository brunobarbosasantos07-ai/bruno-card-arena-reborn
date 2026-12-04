# Relatório de testes — V0.23.37
Base: V0.23.36. Revisão de apresentação em sete blocos, sem mudança de balanceamento.

- Node test_v02337.js: PASS progressão, PCG, limites, migração, Potencial Original, treino individual/coletivo, sete etapas da Primeira Nêmesis.
- Node --check app.js e service-worker.js: PASS.
- Chromium test_v02337_navigation.py: PASS 320, 390, 768, 1440 px; 12 destinos do menu Mais, 6 atalhos principais, Jornada, Guilda e Kame.
- Chromium test_v02335_browser.py: PASS Arena da Ascensão, draft, três vitórias controladas, prêmio, limite horário, troca de fragmentos, evoluções, treinamentos e Kame.
- Chromium test_v02337_visual.py: PASS ícones, Goku, Kame, preferências de som e efeitos, box competitiva e Box da Jornada com revelação pós-save (sem segundo sorteio), relógio, draft, turnos reais do motor e seis telas mobile sem overflow horizontal. Não verificou reprodução audível em aparelho físico.
- Capturas reais do layout desktop e mobile em Chromium com dados demonstrativos; CSS e imagens incorporados para visualização.
- Comparação integral de recursos com ZIP V0.23.36: todos os arquivos anteriores em assets/ preservados byte a byte; um retrato derivado do Kame adicionado.
- Não repetidos os 14 campeonatos inteiros nem a jornada de sete dias. Testes de interface com HTML injetado e armazenamento simulado; Windows/iPhone reais, service worker ao vivo e som em hardware não testados.
