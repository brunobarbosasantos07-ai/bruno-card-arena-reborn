# PROPOSTA DE GAME DESIGN — BRUNO REBORN V0.10

## Filosofia
**Todos os heróis devem ter uma função útil, não um preço de vitória.** Raridade aumenta identidade visual e abre novas técnicas, mas compra de personagem com Gold não pode garantir uma vantagem irrespondível. Não há dinheiro real neste protótipo.

## Recrutamento após escolher cinco de dez

| Acesso | Exigência | Objetivo |
|---|---|---|
| Pavilhão VIP Bronze | Nível de jogador 8 e 420 Gold | Escolha estratégica por economia |
| Missão | Concluir segunda fase | Recompensa narrativa |
| Arena | Ganhar 3 duelos automáticos | Recompensa de atividade |
| Pavilhão VIP Ouro | Nível de jogador 12 e 620 Gold | Recompensa de progressão |
| Missão | Concluir quinta fase | Recompensa narrativa |

A atribuição é dinâmica, aplicada aos cinco heróis que ficaram de fora da seleção inicial. Os novos heróis entram no inventário no nível 5; a troca de elenco fica na aba Esquadrão.

**Torneios (futuro):** heróis novos podem estrear como premiação exclusiva temporária, mas precisam de alternativa posterior por missão ou Gold para evitar pay-to-win e exclusividade irreversível. Troféus, bordas, skins e títulos podem ser exclusivos permanentemente.

## Progressão e economia

- Jogador inicia NV 5, 200 Gold; cinco heróis no NV 5.
- Cada herói para no limite da classe e precisa promover para continuar subindo de nível. Promoção de Comum NV 20 para Elite NV 21; Adamantite permite promoção antecipada ao chegar a Paladino NV 76.
- Legend, Chaos e Nêmesis exigirão itens especiais, cujos meios de obtenção serão desenhados junto com os eventos.
- Vitória em arena: primeiras cinco vitórias por dia local pagam 85 Gold e XP proporcional ao nível do jogador; após isso 20 Gold, sem cortar a XP.
- Primeira conclusão de fase paga XP e Gold integrais. Repetições antigas pagam Gold reduzido e XP progressivamente menor, impedindo farm fácil infinito no primeiro capítulo.
- Fase iniciante tem dificuldade inicial suave e crescente; precisamos calibrar conforme testes reais e depois em uma simulação de centenas de duelos de cada formação.

## Papéis e ultimates

| Herói | Ultimate | Contrajogo |
|---|---|---|
| Kael | Golpe concentrado com execução e queimadura | Proteção do alvo |
| Nyra | Golpe veloz que atravessa escudo | Dano de área e interrupções |
| Elya | Até 3 inimigos com dano e lentidão | Equipe com defesa |
| Mira | Cura dois aliados e dá barreira | Burst coordenado |
| Brakk | Provocação e barreira do time | Quebra-escudo e dano sustentado |
| Zahra | Explosão de fogo em área e queimadura | Cura e mitigação |
| Amina | Barreira geral e reflexão, proteção passiva | Dano mágico/focado (futuro) |
| Dante | Execução e golpe adicional após abate | Defesa e controle |
| Iuri | Raio em múltiplos alvos e marca de vulnerabilidade | Cobertura e interrupção |
| Nilo | Cura coletiva e ressuscitação uma vez por batalha | Pressão no healer |

## Critérios para não desequilibrar

1. **Taxa de vitória**: monitorar 45–55% entre equipes de mesmo poder ao longo de muitas partidas de teste, sem pretender que toda combinação tenha vantagem sobre toda outra.
2. **Tempo do duelo**: alvo de 1–3 minutos a 1×, com opção de acelerar.
3. **Diversidade**: time ofensivo, defensivo e misto precisam de caminhos para vencer, cada um vulnerável a algum contra-ataque.
4. **Progressão**: primeiros 20 níveis acessíveis; depois curvas mais lentas e modos variados, não uma maratona da mesma fase.
5. **Economia**: Gold vem do jogo; nenhum personagem recrutável pode ser uma compra obrigatória para continuar.

## Escolha de co-design que precisa de atenção

O elenco atual de dez heróis tem apenas dois representantes de cada função. Então, **ainda não é possível formar cinco atacantes idênticos de função** apesar de o sistema de esquadrão permitir cinco espaços livres. Para permitir cinco personagens diferentes por função, teremos de chegar a pelo menos 25 heróis, ou introduzir heróis híbridos que mudam função. Melhor fazer isso por temporadas em vez de criar 15 heróis correndo, sem personalidade.

O login continua **local e experimental**; conta online real, trocas entre usuários e anti-fraude de Gold/XP exigem autenticação e banco no servidor. Backup JSON protege melhor o projeto enquanto isso não existe.
