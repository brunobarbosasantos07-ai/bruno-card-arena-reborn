# V0.23.33 — Jornada Acelerada

## Ajustes
- XP de heróis: Comum 1×, Elite 1,25×, Master 1,6×, Paladino 2×, Adamantite 2,8×, Legend 4,5×, Chaos 5×, Nêmesis 3×. XP de perfil, curva de níveis, potencial original, materiais de evolução, custos e boxes preservados.
- Um treino individual gratuito por conta/dia UTC, em Heróis, 3.000 XP base com bônus da classe. Não excede o teto da classe, não concede PCG e não consome treino quando inelegível. Mantém registro após save. Contas antigas não perdem XP/nível.
- Escalas-base IA Beat 0,86; Seletiva 0,90; Major 0,87. Torre: escala 0,76 + 0,012 por passo, após 90: 0,88 + 0,02 por andar adicional. Fadiga simétrica a partir da rodada 15: ataque cresce até 2,5×, cura decresce até 35%, escudo limitado a 30% do HP máximo ao encerrar rodadas a partir da 15. Tempo limite e critério de HP proporcional preservados.
- Mestre Kame: treinamento, bônus de XP, materiais e Arena da Ascensão. Valores de premiações anteriores de XP são valores-base, antes do bônus individual.

## Jornada de 20 dias
Relógio virtual, duas contas novas, 200 Gold, seeds 456 e 789; motor de combate original com ajustes da nova versão. Mesma estratégia de V0.23.32 acrescida de treino diário. Sem resultados de combate forçados nas jornadas. Estratégia automatizada, 23,7/24,2 partidas por dia em média; não equivale a 20 dias casuais reais. Não foram testados todos os modos durante a jornada (Cups temáticas e chefes, por exemplo).

| Métrica | Conta 456 | Conta 789 |
|---|---:|---:|
| Partidas | 473 | 484 |
| Vitórias | 364 | 368 |
| Perfil | 86 | 88 |
| Gold | 15305 | 15765 |
| Cartas | 52 | 55 |
| Torre | 95 | 95 |
| PCG | 19798 | 17682 |
| Primeira Legend | dia 3 | dia 4 |
| Primeiro Major | dia 3 | dia 4 |
| Primeira Chaos | dia 10 | dia 10 |
| Primeira Nêmesis | dia 13 | dia 13 |
| Títulos Major | 14 | 11 |
| Nêmesis | 4 | 4 |
| Nêmesis NV200 | 1 | 1 |
| Tempo limite | 0 | 1 |

Distribuição Comum/Elite/Master/Paladino/Adamantite/Legend/Chaos/Nêmesis: 11/15/2/7/3/10/0/4 e 13/13/6/5/4/10/0/4. As Chaos já evoluíram. Nêmesis da conta 456: Yuno 198, Liebe 181, Hashirama 192, Kenpachi 200. Conta 789: Uryū 196, Sesshomaru 186, Beru 187, Maito Gai 200. Relíquias em estoque: 5 em cada conta. Meta de cinco Nêmesis NV200 não atingida. Perfil e aquisição de cartas continuam inferiores ao teste anterior de 50 dias, mas evolução de classe e Major superaram os resultados anteriores.

## Testes técnicos
- Sintaxe Node app.js e service-worker.js; teste de XP, treinamento diário, teto, save/migração e PCG; potencial original preservado (Kiba Nêmesis NV200 supera Chaos NV180).
- Arena: cinco colocações, draft, limites, troca, Torre, Major, Kame e inventário; 13 campeonatos anteriores: colocações, pagamentos, títulos e reload com cenários controlados.
- Chromium: botões Eventos, draft, premiação controlada, troca, Kame, evolução, treinamento e viewport móvel de 390px. Windows/iPhone reais e service worker em dispositivos não testados. Ambiente offline com relógio do dispositivo.
- Comparação de assets com ZIP V0.23.32: 1.950 preservados byte a byte. Nenhum personagem novo.
