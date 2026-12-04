# Relatório V0.23.32 — Arena da Ascensão e jornada

## Metodologia
Duas contas recém-criadas, seeds 456/789, cinco fundadores NV5, 200 Gold; relógio virtual, motor real de combate, sem resultados forçados. A política automatizada monta times por função/poder, abre boxes e Torre, usa 3 Dungeons, até 3 inscrições premiadas na Arena, até 2 campanhas avançadas, treinos e Guerra quando elegível. Limite 50 dias virtuais; objetivo adicional cinco Nêmesis NV200 não atingido. Não representa tempo real de um jogador. A estratégia difere da V0.23.30; não isola causalidade de cada mudança.

| Métrica | Conta 456 | Conta 789 |
|---|---:|---:|
| Dias | 50 | 50 |
| Batalhas | 1106 | 977 |
| Vitórias | 673 | 528 |
| Derrotas | 433 | 449 |
| Perfil | 126 | 115 |
| Gold | 30395 | 24480 |
| Cartas | 67 | 57 |
| Andar Torre | 93 | 84 |
| PCG histórica | 16358 | 7686 |
| Primeira La-Liga | dia 1 | dia 1 |
| Primeira Legend | dia 4 | dia 3 |
| Perfil NV50 | dia 7 (151 partidas) | dia 7 (173 partidas) |
| Primeira Chaos | dia 39 (840 partidas) | dia 42 (803 partidas) |
| Primeira Nêmesis | não atingida | não atingida |
| Primeiro Major | não atingido | não atingido |
| Maior nível de carta | 160 | 158 |
| Núcleos do Caos restantes | 130 | 55 |
| Relíquias Nêmesis restantes | 5 | 5 |

## Coleção completa por classe
| Classe | Conta 456 | Conta 789 |
|---|---:|---:|
| Comum | 9 | 10 |
| Elite | 14 | 11 |
| Master | 16 | 19 |
| Paladino | 9 | 4 |
| Adamantite | 9 | 3 |
| Legend | 8 | 8 |
| Chaos | 2 | 2 |
| Nêmesis | 0 | 0 |

Chaos: Sesshomaru NV159 e Hashirama NV160; Uryū NV158 e Kaido NV152. Arena: 394 e 328 partidas, 15 e 22 títulos de Caos, 0 e 5 títulos Nêmesis. A conta 456 acumulou Relíquias por fragmentos e marco 90, sem título Nêmesis. 523 combates atingiram tempo limite (333/190); o Major teve 2 vitórias em 7 partidas em cada rota, nenhum título. Núcleos ficaram abundantes: principal gargalo agora é XP, dispersão por draft e repetição. Recomenda-se testar XP de cartas mais altas e tempo limite, sem mexer na evolução de fundadores ou no Potencial Original nesta versão.

## Validação técnica
- Node: sintaxe app.js/service-worker.js; base V0.23.31 adaptada à versão; 13 campeonatos anteriores com colocações e reload; cinco colocações Arena, limites diário/horário, treino sem recompensa, fragmentos, marco Torre, prêmio Major, Kame e inventário.
- Chromium: botões Eventos, draft 5×5, prêmio de campeão com resultado controlado, limite horário, troca, Kame, evolução real pelos botões Legend NV150 → Chaos e Chaos NV180 → Nêmesis, viewport 390 px.
- Evoluções controladas validam a mecânica; não significam obtenção natural das cartas. Simulação não cobriu todos os modos (por exemplo, não fez Cups temáticas ou chefes); os campeonatos anteriores foram testados separadamente. Windows/iPhone reais e service worker no aparelho não validados. Cliente offline usa relógio local.
- Todos os 1.950 arquivos de assets anteriores preservados byte a byte. Nenhum personagem ou arte adicionado.
