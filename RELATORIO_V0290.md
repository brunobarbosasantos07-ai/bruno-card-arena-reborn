# V0.29.0 — Era dos Multiversos

Versão candidata: usa banners e retratos já existentes, ícones SVG próprios, 110 missões normais e modos Difícil/Pesadelo, álbum permanente a partir de evidências do save, rotação diária de cinco cartas, limites de inscrições e premiação temática. Não remove saldos ou troféus. Painel administrativo somente agregados locais; sem acesso administrativo à base Cloudflare. Testes de navegador real e economia de longo prazo pendentes.

Calibração após simulação do motor: Major 100% fase inicial, 104% final, com ajuste suave conforme PO médio. Correção da confirmação MD1 da Jujutsu Cup, histórico mensal, fragmentos limitados a cinco por universo por dia e Boss Rush diário. Tokyo Ghoul tem quatro cartas ativas; quinto adversário convidado. Banners aproveitam artes existentes; Jujutsu usa retrato. Estatísticas locais não substituem telemetria de servidor.

## Revisão V0.29.1

Preserva os campos da V0.29.0, a marca de economia, os limites de inscrição e as campanhas em andamento. Ajuste de dificuldade pelo poder dos atributos reais, preservando o benefício do Deck do Momento, e objetivos táticos por universo. Cache e metadados renovados.

## Revisão V0.29.2

Treinamento: multiplicador de nível 0,027 (anterior 0,023), classe preservada, PO 0,90 + 0,002 × PO. Índice de poder e atributos usam a mesma progressão; velocidade mantém sua fórmula com efeito reduzido de PO. Sorteios aleatórios de Boxes, vouchers, pódios e desejos aplicam pesos 100/55/25/10/4/2, sem zerar elegibilidade. Garantias, classes e quantidades da V0.29.1 preservadas. Testes isolados extraídos das funções reais: 155 verificações aprovadas, além da compilação sintática dos JS alterados. Sem simulação integral de combate ou validação no iPhone/Cloudflare nesta etapa.

## Revisão V0.29.3

Evoluções Legend → Chaos e Chaos → Nêmesis exigem NV 200 e 230 da própria carta, respectivamente. Heróis e Jornada da Primeira Nêmesis validam os níveis antes de consumir materiais. Custos existentes preservados (4 Núcleos do Caos, 5 Relíquias Nêmesis; essências na evolução normal). Aquisição direta de cartas de classe superior permanece distinta da evolução, sem alteração das Boxes existentes. Não rebaixa cartas já conquistadas. 29 verificações isoladas dos caminhos reais de evolução e compilação sintática dos scripts alterados. Teste de navegador e publicação em produção não verificados.
