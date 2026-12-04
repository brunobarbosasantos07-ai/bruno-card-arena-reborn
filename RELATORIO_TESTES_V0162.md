# V0.16.2 — Testes de regressão e integridade

## Conferido
- Matriz fonte histórica: 116 registros, 928 possibilidades; 92 personagens com exatamente 8 artes de imagem distintas.
- Em produção local ativa: 76 heróis jogáveis, 16 chefes de eventos, 736 arquivos de evolução válidos.
- SHA-256 recalculado para as **736 formas ativas**: todos conferem com a matriz, sem imagem duplicada dentro das oito evoluções de cada personagem.
- Catálogo e Matriz de Boxes renderizam apenas registros elegíveis, sem Naruto Uzumaki, Sasuke Uchiha ou outros personagens pausados.
- Migração simulada a partir de save V0.16.1: mantém nível de jogador, Gold, nível/XP da Guilda, vitórias e resultado da La-Liga.
- Antigos Naruto e Sasuke deixam o time e a lista ativa da Guilda. Seus registros de nível, evolução, essência e IDs da escalação antiga ficam preservados na conta.
- A chave V0.16.1 não é alterada quando a V0.16.2 cria seu próprio save.
- Sintaxe validada em `app.js`, `box-matrix.js`, `roster-balance.js`, `service-worker.js` e launcher Python.
- Teste automatizado `node tests/test_v0162_elenco_8.js`: PASS.

## Limitações conhecidas
- O navegador automatizado bloqueou a abertura de servidor local (`ERR_BLOCKED_BY_ADMINISTRATOR`). Não afirmar que o Windows/iPhone reais foram testados.
- Picks & Bans e campeonatos avançados não estão ativos.
- Conta anterior com menos de cinco heróis completos precisará completar a equipe para lutar; não recebe cartas novas gratuitamente.
