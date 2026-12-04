# Bruno Card Arena Reborn V0.23.19

Atualização completa sobre 0.23.18. Preserve a pasta antiga e exporte um backup JSON antes de abrir esta versão. Feche o servidor antigo, extraia o ZIP e execute ABRIR_JOGO_WINDOWS.bat como de costume. A chave do save não foi alterada.

## Bloco 2 — Arena PvP e circuito
- Arena PvP substitui o antigo duelo livre. Requer guilda com dez recrutados, pois há quatro bans e cinco picks por lado. As guildas de IA têm elencos definidos e a força dos combatentes é ajustada à mediana da equipe, com variação fácil/média/difícil. Desafio a amigo: usa elenco de outra conta local controlado pela IA, sem multiplayer online e sem modificar o save do rival.
- Vitória PvP: 500 XP por titular, 350 XP perfil, 50 XP guilda (até cinco vitórias diárias premiadas com XP guilda); derrota: 200 XP titular, 100 XP perfil. Zero Gold e pontos competitivos em ambos os casos. Vitórias contam para recrutamentos antigos por Arena.
- Blast exige título La-Liga como antes. Beat exige top 3 Blast e guilda NV20; Seletiva exige top 2 Beat e guilda NV30. Major continua exigindo título Seletiva e NV40. Novas inscrições avançadas têm chave de oito guildas, disputa de bronze e colocação real. Inscrições antigas mantêm seu formato; títulos/vice antigos são aceitos quando comprovam o requisito. Antiga semifinal não comprova bronze. Quarto lugar no novo formato recebe 30 fragmentos e XP de guilda da faixa inferior; terceiro recebe uma box e XP da faixa semifinalista. Prêmios de batalha continuam únicos por etapa/temporada.
- Ranking local inclui resultados de IA simulados nas chaves; dados por perfil e temporada. La-Liga continua com cinco integrantes NV0+, e seus adversários são ajustados dentro do teto NV30. Suporte substitui Arqueiro, preservando habilidades originais e acrescentando lentidão/escudos. Premiações ficam acessíveis nos campeonatos; as Cups mostram o prêmio de coleção antes da conclusão dos seis itens.

## Bloco 3 — Torre da Ascensão (jogável)
- Acesse Campanha > Torre da Ascensão. Cinco titulares, sem necessidade de guilda. Andares 1–15 Comum, 16–30 Elite, 31–45 Master, 46–60 Paladino, 61–75 Adamantite, 76+ Legend. Após 90, a força dos oponentes Legend continua subindo. Derrota não reinicia a torre e não dá prêmio; vitória avança um andar e paga uma vez.
- Gold por vitória: 25/40/60/80/100/120, limitado a 1.200 Gold da Torre por dia UTC; XP por titular: 250/450/650/850/1100/1400, perfil 70%. XP não tem limite diário, sujeito ao teto de nível das cartas.
- A cada 10 andares vencidos, o jogo registra um resgate da classe daquele andar, calculado pelo recorde salvo. As cartas não são entregues nesta versão porque as listas oficiais de boxes e exclusivas ainda não foram definidas. Nenhuma exclusiva é liberada.

## Pendências
- Definir pools e ativar resgate dos prêmios de carta da Torre; validar balanceamento em partidas reais.
- Blocos 4 (medalhas/destaques) e 5 (Mestre Kame) ainda não implementados.
- Multiplayer real requer infraestrutura online; ranking atual é local, não global.
