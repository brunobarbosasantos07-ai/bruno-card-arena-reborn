# V0.15.1 — La-Liga Cup (desenvolvimento local)

- Base preservada: V0.15.0, copiada sem modificar o original.
- Navegação: novo item La-Liga Cup, no menu, na lateral e no lobby.
- Grupo A: jogador + três times de IA; Grupo B: times de IA representados conceitualmente. A simulação completa das outras sete equipes **ainda não existe**.
- Primeira competição 5x5 contra IA: três partidas de grupo, necessidade de duas vitórias para a semifinal, semifinal e final. Sem picks/bans.
- Os jogadores NV 5 a 30 podem se inscrever; ADM pode testar. Se o jogador ultrapassar 30 durante a copa, termina a inscrição, mas não pode reiniciar.
- Os personagens são normalizados para no máximo NV30 / Elite no combate, sem alterar o inventário.
- Perda não consome personagens; novas inscrições são gratuitas. XP de consolação sem Gold em derrotas; troféu de campeão no save.
- Recompensas principais por vitória são únicas por etapa para impedir farm ilimitado. Repetições pagam apenas 100 XP de treino por vitória e 65 XP por derrota, 0 Gold.
- Saves locais usam chave própria v0151, com cópia de leitura da v0150.
- Blast, Beat, Seletiva e Cologne Major seguem planejados, não são apresentados como disponíveis.
- Sem novas ilustrações: emblema temporário em CSS e cenário já aprovado do lobby.
- Não foi publicado no GitHub/Vercel e não substitui o usuário atual.

## Limites

O grupo B, tabela simulada dos demais clubes, a classificação por pontos/critério de desempate, torneios online e picks/bans não estão implementados. É uma progressão PvE inicial integrada ao combate que já existia.
