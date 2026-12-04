# V0.21.0 — Ascensão das Guildas

Base integral V0.20.0, com 76 heróis, 16 chefes e 736 artes exclusivas preservadas. A migração usa uma chave nova e lê a V0.20.0 sem sobrescrevê-la. Nível e XP existentes, títulos, inventário e progresso são preservados; não há compensação retroativa.

## Guilda
Teto 60. XP para próximo nível por interpolação linear arredondada a 10: NV 1=500, 10=1500, 20=3500, 30=6500, 40=10000, 50=15000, 59=20000. Desbloqueios: La-Liga 1, Blast 10, Beat 20, Seletiva 30, Major 40, Chaos 50, Nêmesis 60. Títulos anteriores necessários (Blast anterior preserva a elegibilidade sem exigir novo título La-Liga). La-Liga aberta a jogadores NV 5+, força ajustada ao nível 30.

## XP de guilda por colocação
| Copa | Inicial | Quartas | Semi | Vice | Campeão |
|---|---:|---:|---:|---:|---:|
| La-Liga | 50 | — | 200 | 350 | 500 |
| Blast | — | 200 | 400 | 700 | 1000 |
| Beat | — | 400 | 800 | 1400 | 2000 |
| Seletiva | — | 700 | 1400 | 2450 | 3500 |
| Major | — | 1000 | 2000 | 3500 | 5000 |

Prêmios por campanha concluída: campeão 3 boxes; vice 2; semifinalista 1; quartas 30 fragmentos; grupos 10 fragmentos. As fases inexistentes não são premiadas. Cinco campanhas premiadas por copa/dia UTC; novas inscrições permitidas após conclusão, inclusive título. Sem duplicar XP de guilda por vitória individual em copa. Arena/campanha mantêm 125 XP de guilda por vitória elegível (5/dia). Títulos são permanentes. Gold/XP de heróis/pontos e recrutamento direto da V0.20.0 continuam com as regras anteriores enquanto se define a distribuição.

## Boxes e fragmentos
Sete boxes competitivas (La-Liga, Blast, Beat, Seletiva, Major, Chaos, Nêmesis). Inventário persistente e fragmentos por categoria: 100 fragmentos = 1 box correspondente. As sete listas em `BOX_POOLS21` de `app.js` estão vazias por decisão do proprietário: boxes são acumuladas, mas não abertas nem consumidas até receber a lista. Quando configuradas, sorteiam igualmente entre heróis ainda não possuídos; depois de completar a lista, concedem 15 essências do sorteado. 30 essências de personagem possuído = 750 XP, sem ultrapassar teto da classe; bloqueado se estiver no teto. Inicial/Jornada permanecem com regras antigas. Chefes e suspensos não entram no pool.

## Eventos
Divisão provisória: primeiros 8 chefes do elenco para Chaos, últimos 8 para Nêmesis, cada vitória inédita na temporada concede item e box correspondente. Chefes não são recrutáveis.

## Limites
Balanceamento inicial; Windows/Safari reais e service worker não validados neste ambiente. Sem ranking online. Não foram atribuídos elencos novos nem alteradas artes.
