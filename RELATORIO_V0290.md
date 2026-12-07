# V0.29.0 — Era dos Multiversos

Versão candidata: usa banners e retratos já existentes, ícones SVG próprios, 110 missões normais e modos Difícil/Pesadelo, álbum permanente a partir de evidências do save, rotação diária de cinco cartas, limites de inscrições e premiação temática. Não remove saldos ou troféus. Painel administrativo somente agregados locais; sem acesso administrativo à base Cloudflare. Testes de navegador real e economia de longo prazo pendentes.

Calibração após simulação do motor: Major 100% fase inicial, 104% final, com ajuste suave conforme PO médio. Correção da confirmação MD1 da Jujutsu Cup, histórico mensal, fragmentos limitados a cinco por universo por dia e Boss Rush diário. Tokyo Ghoul tem quatro cartas ativas; quinto adversário convidado. Banners aproveitam artes existentes; Jujutsu usa retrato. Estatísticas locais não substituem telemetria de servidor.

## Revisão V0.29.1

Preserva os campos da V0.29.0, a marca de economia, os limites de inscrição e as campanhas em andamento. Ajuste de dificuldade pelo poder dos atributos reais, preservando o benefício do Deck do Momento, e objetivos táticos por universo. Cache e metadados renovados.

## Revisão V0.29.2

Treinamento: multiplicador de nível 0,027 (anterior 0,023), classe preservada, PO 0,90 + 0,002 × PO. Índice de poder e atributos usam a mesma progressão; velocidade mantém sua fórmula com efeito reduzido de PO. Sorteios aleatórios de Boxes, vouchers, pódios e desejos aplicam pesos 100/55/25/10/4/2, sem zerar elegibilidade. Garantias, classes e quantidades da V0.29.1 preservadas. Testes isolados extraídos das funções reais: 155 verificações aprovadas, além da compilação sintática dos JS alterados. Sem simulação integral de combate ou validação no iPhone/Cloudflare nesta etapa.

## Revisão V0.29.3

Evoluções Legend → Chaos e Chaos → Nêmesis exigem NV 200 e 230 da própria carta, respectivamente. Heróis e Jornada da Primeira Nêmesis validam os níveis antes de consumir materiais. Custos existentes preservados (4 Núcleos do Caos, 5 Relíquias Nêmesis; essências na evolução normal). Aquisição direta de cartas de classe superior permanece distinta da evolução, sem alteração das Boxes existentes. Não rebaixa cartas já conquistadas. 29 verificações isoladas dos caminhos reais de evolução e compilação sintática dos scripts alterados. Teste de navegador e publicação em produção não verificados.

## Revisão V0.29.4

43 POs alterados; os demais 145 permanecem iguais. Box Inicial: 36 cartas ativas, PO ≤65, cinco distintas, uma por função, Comum NV5, com pesos 100/55/25 nas faixas aplicáveis. Exclusivos até PO65 elegíveis somente nessa nova abertura, sem modificar suas outras origens. Saves e sorteios anteriores preservados. Mercado continua com sua elegibilidade e pesos, inclusive Julius PO100. Simulação de 100.000 aberturas (500.000 cartas) com semente fixa, código real de sorteio e catálogo real: nenhuma carta acima de PO65, nenhum time inválido, todos os elegíveis apareceram. 197 verificações isoladas aprovadas. Sem teste integral no navegador ou confirmação Cloudflare.

{
  "checks": 197,
  "N": 100000,
  "max": 65,
  "mean": 52.81682,
  "band": [
    82486,
    280423,
    137091
  ],
  "roles": [
    [
      "atacante",
      5
    ],
    [
      "assassino",
      7
    ],
    [
      "arqueiro",
      13
    ],
    [
      "healer",
      5
    ],
    [
      "tanque",
      6
    ]
  ],
  "counts": [
    {
      "id": "n-kiba-inuzuka",
      "name": "Kiba Inuzuka",
      "po": 35,
      "role": "tanque",
      "count": 39226
    },
    {
      "id": "d-goten",
      "name": "Goten",
      "po": 46,
      "role": "atacante",
      "count": 29745
    },
    {
      "id": "n-rock-lee",
      "name": "Rock Lee",
      "po": 54,
      "role": "atacante",
      "count": 29536
    },
    {
      "id": "n-tenten",
      "name": "Tenten",
      "po": 35,
      "role": "assassino",
      "count": 26997
    },
    {
      "id": "hinata",
      "name": "Hinata Hyūga",
      "po": 59,
      "role": "healer",
      "count": 25751
    },
    {
      "id": "miroku",
      "name": "Miroku",
      "po": 53,
      "role": "healer",
      "count": 25577
    },
    {
      "id": "k-tamayo",
      "name": "Tamayo",
      "po": 57,
      "role": "healer",
      "count": 25554
    },
    {
      "id": "n-kakuzu",
      "name": "Kakuzu",
      "po": 58,
      "role": "tanque",
      "count": 21621
    },
    {
      "id": "n-ino-yamanaka",
      "name": "Ino Yamanaka",
      "po": 37,
      "role": "arqueiro",
      "count": 16263
    },
    {
      "id": "n-sasori",
      "name": "Sasori",
      "po": 59,
      "role": "assassino",
      "count": 14886
    },
    {
      "id": "neji",
      "name": "Neji Hyūga",
      "po": 40,
      "role": "assassino",
      "count": 14871
    },
    {
      "id": "bc-luck-voltia",
      "name": "Luck Voltia",
      "po": 55,
      "role": "assassino",
      "count": 14857
    },
    {
      "id": "op-brook",
      "name": "Brook",
      "po": 56,
      "role": "assassino",
      "count": 14835
    },
    {
      "id": "d-c18",
      "name": "C18",
      "po": 60,
      "role": "atacante",
      "count": 13617
    },
    {
      "id": "renji",
      "name": "Renji Abarai",
      "po": 61,
      "role": "atacante",
      "count": 13613
    },
    {
      "id": "op-portgas-d-ace",
      "name": "Portgas D. Ace",
      "po": 62,
      "role": "atacante",
      "count": 13489
    },
    {
      "id": "n-sakura-haruno",
      "name": "Sakura Haruno",
      "po": 62,
      "role": "healer",
      "count": 11608
    },
    {
      "id": "k-yushiro",
      "name": "Yushiro",
      "po": 62,
      "role": "healer",
      "count": 11510
    },
    {
      "id": "n-gaara",
      "name": "Gaara",
      "po": 65,
      "role": "tanque",
      "count": 9972
    },
    {
      "id": "bc-klaus-lunettes",
      "name": "Klaus Lunettes",
      "po": 65,
      "role": "tanque",
      "count": 9775
    },
    {
      "id": "k-giyu-tomioka",
      "name": "Giyu Tomioka",
      "po": 62,
      "role": "tanque",
      "count": 9764
    },
    {
      "id": "d-c17",
      "name": "C17",
      "po": 63,
      "role": "tanque",
      "count": 9642
    },
    {
      "id": "d-chiaotzu",
      "name": "Chaos (Chiaotzu)",
      "po": 45,
      "role": "arqueiro",
      "count": 9140
    },
    {
      "id": "d-mestre-kame",
      "name": "Mestre Kame",
      "po": 55,
      "role": "arqueiro",
      "count": 9106
    },
    {
      "id": "kagome",
      "name": "Kagome Higurashi",
      "po": 48,
      "role": "arqueiro",
      "count": 9101
    },
    {
      "id": "n-konan",
      "name": "Konan",
      "po": 57,
      "role": "arqueiro",
      "count": 9047
    },
    {
      "id": "k-hantengu",
      "name": "Hantengu",
      "po": 59,
      "role": "arqueiro",
      "count": 8963
    },
    {
      "id": "nami",
      "name": "Nami",
      "po": 45,
      "role": "arqueiro",
      "count": 8962
    },
    {
      "id": "n-shikamaru",
      "name": "Shikamaru",
      "po": 55,
      "role": "arqueiro",
      "count": 8871
    },
    {
      "id": "iy-koga",
      "name": "Koga",
      "po": 62,
      "role": "assassino",
      "count": 6834
    },
    {
      "id": "jjk-nobara",
      "name": "Nobara Kugisaki",
      "po": 63,
      "role": "assassino",
      "count": 6720
    },
    {
      "id": "kikyo",
      "name": "Kikyō",
      "po": 65,
      "role": "arqueiro",
      "count": 4169
    },
    {
      "id": "k-gyokko",
      "name": "Gyokko",
      "po": 61,
      "role": "arqueiro",
      "count": 4139
    },
    {
      "id": "n-deidara",
      "name": "Deidara",
      "po": 60,
      "role": "arqueiro",
      "count": 4135
    },
    {
      "id": "y-mago-tempo",
      "name": "Mago do Tempo",
      "po": 62,
      "role": "arqueiro",
      "count": 4131
    },
    {
      "id": "bc-finral-roulacase",
      "name": "Finral Roulacase",
      "po": 62,
      "role": "arqueiro",
      "count": 3973
    }
  ],
  "market100": [
    "Julius Novachrono"
  ]
}

## Revisão V0.29.5

Cosméticos Jujutsu: nome degradê animado com opção do sistema de movimento reduzido, moldura com coroa dourada e aura violeta, medalha SVG permanente com torii e energia amaldiçoada. Nome/moldura válidos até 01/01/2027 09h Brasília; medalha permanente selecionável nos três destaques. Compras anteriores reconhecidas no save e antes da rotação mensal, sem nova cobrança. SVGs embutidos funcionam offline sem alterar manifesto de artes. Cabeçalho e perfil local atualizados; ranking público remoto não alterado. 13 verificações isoladas e compilação sintática; sem teste visual em navegador/iPhone ou confirmação Cloudflare.

## Revisão V0.29.6

Medalha Jujutsu redesenhada em SVG vetorial (Santuário Amaldiçoado) e usada no novo escudo passe-jujutsu. 22 opções, preço único 10 diamantes, inclusive novo escudo; compra independente do passe, reequipamento grátis, escudos anteriores e saldos preservados. Arte embutida no shell e no renderizador do ranking, portanto sem alterar a lista de 21 arquivos WebP do cache. 34 verificações isoladas, incluindo compra de cada escudo, saldo insuficiente, cancelamento, rollback e reuso gratuito. Sintaxe JS aprovada. Não houve teste visual em iPhone ou confirmação de deploy Cloudflare.

## Revisão V0.29.7

Aventura Normal: etapa 5 Master 55%, Paladino 30%, Adamantite 15%; etapa 10 Adamantite 80%, Legend 20%. Seleção de personagem, progresso, Gold, XP, dificuldades, marcos já resgatados e regra de uma carta por marco preservados. 113 verificações isoladas, incluindo primeira vitória, repetição, derrota, dificuldade superior e resgate antigo em 11 universos. Simulação 100.000 sorteios por marco: {"checks":113,"sim5":[0,0,55086,29765,15149,0],"sim10":[0,0,0,0,80085,19915]}
Artes geradas e aprovadas usadas como WebP de 192px com transparência, em arquivos separados para escudo e medalha; hash SHA-256 e tamanhos registrados no cache. Sem teste integral no iPhone ou confirmação Cloudflare.
