# Auditoria da biblioteca V6.17

Arquivo-fonte: `BRUNO_CARD_ARENA_V6_17_0_NOVA_ERA_VISUAL_TESTE.zip`.

- Personagens identificados no cadastro `FIGHTERS`: **116**.
- Arquivos de imagem preservados: **1254**.
- Registros com 8 artes distintas mapeadas: **92**.
- Registros com 6 artes distintas mapeadas: **15**.
- Registros com 1 arte distinta mapeada: **7**.
- Registros sem uma arte válida diretamente mapeada: **2** (Kakashi Hatake e C18).
- Personagens reservados como Chefes/excluídos de boxes normais: **24**.
- Vinte personagens atuais estão identificados no cadastro antigo. Os outros noventa e seis permanecem apenas no catálogo.

`CATALOGO_V617.json` registra os nomes, universos, técnicas e quais imagens originais estão disponíveis por classe.
`v617-catalog.js` carrega o mesmo índice durante o jogo.
`assets/v617/` contém os **1.254 arquivos originais** do ZIP, inclusive imagens históricas não usadas nas classes finais.

A interface não inventa nem repete uma arte para preencher classes ausentes. Os retratos originais foram guardados sem aplicar alterações destrutivas; molduras do Reborn são desenhadas à parte nas visualizações do catálogo.
