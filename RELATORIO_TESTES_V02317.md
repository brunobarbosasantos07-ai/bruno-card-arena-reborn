# V0.23.17 — validação

- 840 hashes de evoluções ativas conferidos; 29 alterações de caminhos e hashes. Todos os demais registros de evolução e arquivos originais preservados.
- Node: regressão de salvamento, guildas, Cups, troféus, Jornada e recrutamento passou.
- Chromium em ambiente simulado: 64 imagens decodificadas, todas as 29 URLs novas verificadas tanto no catálogo quanto em Meus Heróis; proporção 3:4 nas novas artes, sem deformação, sem overflow no celular, sem erros JS.
- Service worker: sintaxe e existência dos 413 caminhos de pré-carga verificados; cache por versão e requisições de instalação com reload. Servidor local envia Cache-Control: no-cache, must-revalidate.
- Não testado em Windows/Safari reais nem a transição do service worker em um aparelho com cache antigo. O cache antigo ou servidor antigo são causas possíveis, não comprovadas, da exibição anterior.
