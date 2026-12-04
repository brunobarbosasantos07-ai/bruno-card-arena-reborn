# Testes V0.23.25

- Regressão de lógica da V0.23.24 aprovada (versão esperada atualizada), incluindo migração, Torre, PvP, medalhas, Mestre Kame, artes e regras anteriores.
- Circuito La-Liga → Blast (bronze) → Beat (vice) → Seletiva (campeã) → Major (vice): entradas, drafts, avanço, recompensas e recarga do save. Níveis de guilda configurados nos limiares para testar a classificação, não obtidos em uma campanha real integral.
- Oito Cups temáticas: cinco colocações por Cup, 40 cenários com pagamento, itens, troféu, recarga, bloqueio de segunda inscrição e proteção de pagamento duplo.
- Quatro campeonatos de draft: cinco colocações por campeonato, XP de guilda, Gold, títulos e vice do Major. Testes executados em etapas.
- Cup ativa com troca de reserva: retomada sem consumo de inscrição adicional.
- Chromium com armazenamento simulado, service worker bloqueado: cliques reais de inscrição e batalha La-Liga, completar elenco, diagnóstico e draft Blast, inscrição e início das oito Cups, avanço para semifinal. Sem erros JS.
- Resultados de batalhas controlados via HP, não são testes de equilíbrio por partidas naturais. Não validado Windows/iPhone reais, cache real ou save específico do jogador. Retomada de fase, não de HP/cronômetro.
