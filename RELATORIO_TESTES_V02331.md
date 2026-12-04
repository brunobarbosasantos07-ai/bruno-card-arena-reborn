# Testes V0.23.31
- node --check app.js e service-worker.js.
- test_v02331.js: progressão sem guilda NV, cadeia de títulos, requisitos de classe de chefes/Dungeons, PCG, limite diário, rollover, migração, renderização em VM, potencial.
- test_v02331_circuit.js: cadeia completa dos cinco campeonatos com vitórias controladas; cinco colocações de cada uma das oito Cups e quatro torneios avançados; save/reload e premiações sem duplicação.
- Comparação das artes e arquivos de assets com o ZIP V0.23.30: preservados.
- Limites: sem nova jornada integral, sem teste de UI em navegador real, sem multiplayer; não se pode garantir ritmo de progressão antes de repetir simulação.

## Revisão das simulações antigas
Conta A: 93 cartas, titulares quatro Legend e um Adamantite, nível máximo 110. Conta B: 84 cartas, cinco titulares Legend, nível máximo 118. As simulações não salvaram o inventário completo por classe; entretanto os scripts e modos executados mostram nenhuma fonte de classe Chaos ou Nêmesis (sem chefes, sem Dungeons de Caos/Nêmesis, Torre e campeonatos entregam até Legend; nenhum material caos/nemesis ao final). Logo 0 Chaos e 0 Nêmesis em ambas por dedução das fontes de recompensa, não por inspeção direta do inventário completo.
