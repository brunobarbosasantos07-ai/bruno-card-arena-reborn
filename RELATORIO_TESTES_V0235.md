# Testes V0.23.5

- node --check app.js: passou.
- test_v0235_profile_dungeons.py: Chromium com arquivos e armazenamento simulados em memória; Top 10 por poder, brasão, XP, upload/reload/remove, rejeição de URL inválida, 7 imagens decodificadas, desktop e celular 390 px sem overflow: passou.
- test_v0232_profile_browser.py: galeria, contadores, inventário sem troféus: passou.
- test_v0235_regression.js: 40 campanhas temáticas, resgates por universo, limites, migração, 13 campeonatos e 14 troféus, preservação da arte oficial: passou.

Limites: Windows/Safari e execução via servidor local/service worker não foram testados em dispositivo real. Capturas usam dados fictícios para demonstrar o perfil.
