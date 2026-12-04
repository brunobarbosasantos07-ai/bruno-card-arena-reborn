# Testes V0.23.23

- 56 imagens distintas; 840 evoluções ativas com arquivos existentes.
- Os 1.669 recursos anteriores permanecem idênticos byte a byte.
- Catálogo JSON e JS consistentes; 56 URLs verificadas no código do jogo.
- Regressão de lógica e Mestre Kame passou (tests/test_v02323.js).
- Chromium: 56 retratos do catálogo carregados e proporção natural preservada; 40 retratos dos cinco heróis jogáveis conferidos em Meus Heróis; Minato e Madara permanecem chefes. Layout móvel sem overflow.
- Cache offline atualizado no código, mas service worker e Windows real ainda não validados.
- Recortes mantêm resolução e cores nativas; podem ter margens em quadros de proporção diferente.
