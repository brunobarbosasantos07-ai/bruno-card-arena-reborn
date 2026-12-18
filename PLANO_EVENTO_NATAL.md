# Natal 2026 — especificação de design
Não publicar antes de finalizar artes e testes; produção permanece V0.31.2. Duração proposta 21 dias a partir do lançamento, datas ainda abertas. Overlord é o próximo evento.

## Chaves e missões
Chave de Evento universal, saldo não expira; 1 giro custa 10, 10 giros custam 90. Cada giro tem as mesmas chances. Sem venda por dinheiro, Gold ou diamantes; sem chaves automáticas por vitória. Ícone e saldo ao lado dos diamantes na barra superior, acesso direto a Eventos. Eventos inclui roleta, missões, passe já existente e próximas edições; não criar novo passe. Adicionar 5/10/10/10/15 chaves aos marcos 10/20/30/40/50 da trilha gratuita existente, resgate único inclusive marcos já atingidos, sem substituir prêmios.
Missões semanais, cada uma resgatável uma vez: título La-Liga 15; título Cup temática indicada 20; título Cologne Major 25; 5 vitórias Ranked consecutivas 15; derrotar deck com personagem indicado 15 (alvo acessível no elenco IA, sem exigir posse); Dungeon 3/3 10; cinco novas etapas Aventura 10 (alternativa equivalente para quem já concluiu); título Blast ou Beat indicado 10. Total 120/semana, 360 em três semanas + 50 passe = 410 novas chaves, máximo 45 giros (4 lotes e 5 simples), sem saldo anterior. Contabilizar somente resultados válidos salvos dentro da janela, resgates idempotentes, derrota/empate interrompe sequência Ranked; nenhuma recompensa por repetição de missão concluída. 180–270 chaves permitem 20–30 giros (cenário ilustrativo).

## Roleta
Probabilidades por giro: 29% Gold 30.000; 20% essências universais 20; 15% material evolução 2 unidades; 12% 50 tokens extras; 10% 20 diamantes; 8% Box Especial de Natal; 4,8% carta de evento regular; 1% carta convidada de fragmentos; 0,2% Saitama. Soma 100%. Cada giro também dá 10 tokens. Convidados sugeridos Liebe e Fada Lily PO97 (pesos 45/45), Mago do Caos PO99 (peso 10); exceção temporária de obtenção por roleta, sem selo EVENTO, não são novos personagens. Garantia: depois de 39 giros consecutivos sem carta nova de evento direta (incluindo duplicata), 40º garante uma carta de evento regular, não Saitama; contador reinicia ao sair carta de evento direta; box e convidados não contam. Contador por edição, sem garantia de Saitama ou coleção completa. Lote processa 10 resultados sequenciais, garantia por giro. Salvar atomicamente antes de animação. Duplicatas preservadas.

## Elenco e preços de troca
| Carta | Universo | Função | PO | Tokens | Peso entre 9 regulares |
|---|---|---|---:|---:|---:|
| Violet Evergarden | Violet Evergarden | Atacante | 75 | 500 | 20% |
| Emilia | Re:Zero | Suporte | 75 | 500 | 20% |
| Esdeath | Akame ga Kill! | Tanque | 80 | 650 | 16% |
| Maomao | The Apothecary Diaries | Healer | 85 | 800 | 12% |
| Ken Takakura (Okarun) | Dandadan | Atacante | 85 | 800 | 12% |
| Killua Zoldyck | Hunter × Hunter | Assassino | 87 | 1.000 | 7% |
| Yato | Noragami | Assassino | 87 | 1.000 | 7% |
| Tōshirō Hitsugaya — versão EVENTO | Bleach | Atacante | 90 | 1.200 | 5% |
| Alucard | Hellsing | Atacante | 97 | 1.800 | 1% |
| Saitama — destaque natalino | One Punch Man | Tanque | 100 | 3.000 | separado |
Todos selo EVENTO e catálogo com universo real, filtro de evento, oito artes/classes e ID próprio. Tōshirō já existe (bl-toshiro, Tanque PO76): criar variante de evento nova, não substituir original. Saitama PO100 recebe bônus +25% já existente. Ainz, Albedo, Frieren, Hitori Gotoh excluídos. Novas cartas somente roleta, box da edição ou troca por tokens; bloquear recrutamento, fragmentos, Major, caixas normais, Cups, passe, Aventura, Torre e mercado. Troca Comum NV5, uma vez por personagem por edição; seção abaixo da roleta com arte, PO, função, origem, selo, preço, saldo e botão de troca. Tokens de Evento persistentes, difíceis, loja desta edição encerra com o evento, sem promessa de retorno.

## Classes
Para cartas sorteadas em roleta/box: Comum 48%, Elite 25%, Master 13%, Paladino 7%, Adamantite 4%, Legend 2%, Chaos 0,9%, Nêmesis 0,1%; soma 100%. Independente de PO, nível inicial da classe, sem garantia Nêmesis.

## Box Especial de Natal
1 prêmio: 40% materiais evolução (3 de um tipo); 20% 30 essências universais; 15% 40 tokens; 10% carta evento; 10% 50.000 Gold; 5% 30 diamantes. Dentro dos 10% de carta: 1% Saitama, 99% demais conforme pesos acima. Classe conforme tabela de roleta. Sete materiais com pesos 25/22/18/14/10/7/4%, ordem de evolução. Box guardável e abrível após evento com elenco original. 

## Projeção teórica
45 giros: 2,61 cartas esperadas incluindo boxes abertas antes da garantia, não necessariamente distintas. P(Saitama pelo menos uma vez) = 1-(1-0,002-0,08*0,10*0,01)^45 = 8,94% aproximadamente, sem troca. Tokens esperados 741,6 antes do efeito da garantia. Saitama 3.000 tokens exige poupança de mais de uma edição, não alcançável com ganho esperado de um único evento. Sem promessa de retorno da carta. Testar antes de lançar.

## XP de carta (lançar junto)
Fórmula atual 150+47*NV+2*NV², manter até NV250 inclusive. Multiplicador do custo do próximo nível: 251–275 ×1,20; 276–300 ×1,40; 301–350 ×1,70; 351+ ×2,00; arredondar para cima. Preservar níveis, XP acumulado e XP de perfil. Verificar fontes, treino por hora, reservas e cópias. 
## Implementação futura
Interface responsiva conforme mockup, chave ao lado dos diamantes, seção tokens abaixo da roleta, passe atual em Eventos, catálogo universos. Preparar 8 evoluções de cada um dos 10 personagens. Testar motor, saves, sorteios, migração, resgates, limites, inventário, iPhone, manifesto/cache e publicação. Este arquivo é planejamento, não implementação.
