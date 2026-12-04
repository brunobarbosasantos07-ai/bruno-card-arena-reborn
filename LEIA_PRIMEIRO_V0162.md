# Bruno Card Arena Reborn V0.16.2 — teste local no Windows

## O que mudou
- Exibição e seleção **somente de 92 personagens com oito artes próprias**: 76 heróis para jogar e 16 chefes de eventos.
- Os outros 24 foram temporariamente retirados do Catálogo, Meus Heróis, Esquadrão, Guilda, Matriz de Boxes e sorteios. Os registros originais continuam arquivados dentro do ZIP para futura recuperação.
- Todas as cartas mantêm a **arte da evolução conquistada e o contorno simples aprovado** na V0.16.1.
- La-Liga Cup e demais campeonatos seguem exigindo Guilda. Picks & Bans ainda não está ativo.
- Se um herói pausado pertencia à equipe ou Guilda, ele deixa a escalação **sem apagar o nível, a raridade, a essência ou os dados antigos**. Inscreva outro personagem completo para ocupar a vaga. Se não tiver cinco heróis, será necessário recrutar outros.

## Como abrir
1. **Não exclua a V0.16.1.** Guarde o ZIP anterior e faça backup JSON em Segurança antes de testar.
2. Extraia este ZIP em uma pasta nova no Windows.
3. Execute `ABRIR_JOGO_WINDOWS.bat`. Requer Python 3 e usa `http://127.0.0.1:8820/index.html?v=0.16.2`.
4. Feche o servidor da versão anterior antes de abrir, pois ambas usam a porta 8820.
5. Confira em Catálogo → Catálogo dos Universos (92 fichas) e Catálogo → Matriz 92 × 8; abra Meus Heróis e Guilda para conferir as evoluções e as cartas inscritas.

## Segurança
- Save novo: `bruno_reborn_v0162_elenco_8_evolucoes_save`.
- O jogo lê versões anteriores sem regravar a chave de salvamento da V0.16.1. O salvamento é local, por navegador e endereço; não há sincronização na nuvem.
- Personagens incompletos **não são destruídos** no registro da conta: ficam adormecidos para futuras versões.
- `PERSONAGENS_PAUSADOS_V0162.json`: lista dos 24. `MATRIZ_116x8_BOXES.json`: matriz histórica completa, de recuperação.
- Esta é uma versão de **teste local**. Não publique a conta ADM `adm/adm` na internet.
