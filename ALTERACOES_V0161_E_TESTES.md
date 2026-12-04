# V0.16.1 — Guilda em todos os torneios + carta da evolução atual

## Mudanças solicitadas
- La-Liga Cup agora requer Guilda fundada, nível 1 ou superior, **10 heróis diferentes inscritos** e os 5 titulares inscritos na Guilda. A regra vale também ao prosseguir uma temporada da La-Liga que já estava salva. Um progresso antigo não é apagado: basta completar a Guilda para retomar.
- Blast Champion: Guilda NV 1; Beat: NV 3; Seletiva: NV 5; Cologne Major: NV 7; Eventos Especiais: NV 9 (proposta para o futuro, ainda não jogáveis). Todos exigem 10 heróis inscritos.
- Tela Heróis mostra **Meus Heróis** com a evolução atualmente conquistada; catálogo de evoluções (8 formas) preservado com arte de cada classe, usando moldura simples do Catálogo dos Universos, sem a moldura antiga sobreposta.
- Esquadrão, Guilda e Lobby seguem a mesma moldura simples, mas carregam a arte correspondente ao nível de evolução salvo de cada personagem. A arte de origem permanece no Catálogo dos Universos.
- Salva em `bruno_reborn_v0161_evolucoes_guilda_save`; lê saves antigos em modo de migração, sem apagar os anteriores. **Faça backup pela Central de Segurança antes de testar.**

## Como testar no PC
1. Extraia o ZIP em pasta nova. Não apague a versão antiga.
2. Execute `ABRIR_JOGO_WINDOWS.bat`, com Python 3 instalado.
3. Abra a aba **Heróis** e confirme uma classe superior conquistada (Master, Nêmesis etc.) com sua arte correspondente e sem moldura antiga.
4. Abra **Catálogo > Catálogo dos Universos** e confirme que ali fica a arte de origem.
5. Abra **Esquadrão** e **Guilda**: as mesmas evoluções devem aparecer, inclusive nos cards menores.
6. Abra **La-Liga Cup**: sem Guilda elegível a inscrição/batalha ficam bloqueadas. Fundar custa 500 Gold, e é preciso registrar dez heróis conquistados, incluindo os cinco titulares.

## Conhecidos
- Picks & Bans e os campeonatos avançados ainda não estão jogáveis.
- La-Liga continua indicada para jogadores NV 5–30, com limite de poder por carta durante a partida.
- Credenciais ADM são só para teste local; não publicar em internet pública.
