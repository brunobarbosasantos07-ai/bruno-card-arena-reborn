# Testes V0.20.0

- `node --check app.js`: passou.
- `node tests/test_security.js`: passou (isolamento das contas, checkpoints, integridade/exportação).
- `node tests/test_v0200_migration.js`: passou (migração, elenco 76 heróis + 16 chefes, 736 artes, 24 pausados; conservação de progresso, save antigo intacto; troca mensal preserva títulos e arquiva pontos; sinergia e contrajogo).
- Simulação exploratória: 60 duelos completos entre duas formações diferentes de cinco funções, NV55, lados alternados, IA adaptativa. Uma execução deu 34 vitórias ao lado jogador em 60, média de 17 no contador final de rodadas (limite de 16 rodadas efetivas). Nenhum travamento ou alteração de progresso no treino. Resultado aleatório, não prova balanceamento universal.
- `python tests/test_v0200_browser.py`: passou em Chromium headless 390 px, interface, 20 cartas, dois bans por lado, picks, timeout, combate de treino real, quatro copas e progressão de títulos (vitórias forçadas para validar fluxo), quatro chefes e prêmios (vitórias forçadas), prevenção de prêmio duplicado, persistência em armazenamento simulado, sem erro JS ou overflow no painel e verificação de caminhos de imagens.
- Testes históricos das versões antigas continuam arquivados, mas alguns possuem expectativas de versão/chave antigas. Use os testes V0200 para esta versão.
- Não foi possível abrir o servidor HTTP local no Chromium do ambiente (ERR_BLOCKED_BY_ADMINISTRATOR). Não foi testado Windows, Safari, carregamento HTTP de imagens, persistência nativa ou service worker. A validação de todos os confrontos reais e da economia de longo prazo ainda depende de jogar.
