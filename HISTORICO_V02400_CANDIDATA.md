# Bruno Card Arena Reborn — V0.24.00 candidata para teste local

Base: V0.23.43, chave de save e autenticação local preservadas. Não publicar no endereço de produção ainda; use uma cópia e backup externo.

## Implementado
- Loja com recrutamento de cinco classes, seleção pseudoaleatória estável em janelas de 30 minutos, custo por potencial e classe, limite por oferta e gates de progresso.
- Box Comum: 750 Gold, três cartas distintas, duplicatas preservadas + essência. Lista provisória de dez fundadores até decisão do proprietário; nenhuma carta de fragmento.
- Essência universal: 15 por 250 Gold, custos de evolução 30/60/90/150/240/360/500 além dos requisitos anteriores. Saldos vinculados antigos continuam resgatáveis ou convertíveis voluntariamente. Premiação em PvP local (5/10, cinco partidas premiadas por dia) e colocações de campeonatos/cups/ascensão/guerra (5/10/25/30/50).
- Inventário com cópias independentes, comparação, troca de principal fora da equipe/guilda, fusão com confirmação, venda NPC, anúncios locais e cancelamento. As ofertas NPC incluem essência, carta, material inicial e XP. Não há mercado compartilhado.
- Banners: 30 composições horizontais usando as artes existentes; não são 30 ilustrações inéditas. 19 duelos, quatro campanhas, três PvP e quatro áreas da Loja. Cache offline atualizado, 2.119 arquivos.
- Mestre Kame: resposta atualizada para essência e orientação de recrutamento.

## Testes
`node tests/test_v02400.js` e `node tests/test_v02400_worker.js`. O teste visual do navegador foi impedido por ERR_BLOCKED_BY_ADMINISTRATOR no ambiente. Teste de iPhone físico e saves reais pendentes. Os testes das versões históricas refletem regras antigas que foram alteradas; não se afirma que todos passam.

## Bloqueadores para lançamento final
- Lista oficial da Box Comum não fornecida. Não usar o elenco provisório como aprovação final.
- Servidor/autenticação compartilhados e validação de inventário, economia, ranking, PvP por convite e Trade online. O save local é editável pelo usuário, portanto não é fonte confiável para competição online. Não existe integração/autorização da conta Cloudflare nesta sessão. Não foi publicada nenhuma mudança.
- Revisão visual e econômica real com os cinco jogadores. Buffs exclusivos ainda não implementados.

A candidata deve ser testada em ambiente separado com `ABRIR_JOGO_WINDOWS.bat`; exporte backup antes de abrir/atualizar. Não use PUBLICAR_IPHONE.bat para produção enquanto não concluir os itens acima.
