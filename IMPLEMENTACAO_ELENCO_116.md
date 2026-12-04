# BRUNO CARD ARENA REBORN — V0.15.0 (implementação do elenco de anime)

## Status verificado

- 116 personagens históricos classificados, todos com papel, especial, elemento e tier relativo de poder.
- 93 fichas jogáveis preparadas (20 já existentes + 73 da V6.17), equipáveis quando desbloqueadas.
- 23 chefes exclusivos convertidos em perfis de NPC para futuros eventos, **não** sorteáveis nas boxes comuns.
- O Itachi aparece como marcado boss-only na V6.17, mas já é o herói especial jogável aprovado; continua jogável. Dessa exceção decorrem 23 chefes reservados, não 24.
- Comum, Elite, Master, Paladino, Adamantite, Legend, Chaos e Nêmesis continuam em 8 estágios do NV 5 ao NV 200.
- As artes originais da V6.17 foram preservadas. Personagens sem arte registrada (Kakashi Hatake, C18) usam o ícone temporário, **não** uma imagem inventada.
- Algumas etapas superiores do material original compartilham a mesma arte: o Atlas sinaliza "Arte em revisão" nesses casos.
- Não houve novo sorteio nem desbloqueio automático dos 73 novos; catálogo já lista função e técnica e permite inspecionar a ficha. O ADM local pode testar os 93 combatentes.
- Preservamos os saves V0.14.1 e anteriores por leitura/copiar, usando uma nova chave de armazenamento na V0.15.0.
- A V0.15.0 não foi publicada no Vercel nem vinculada ao GitHub; aguardamos finalização e revisão visual real.

## Critério de poder e equilíbrio

Escolhemos uma força narrativa relativa de **2 a 5** no acervo atual (escala disponível 1 a 5). Esta classificação é apenas uma referência tática entre franquias; não é uma hierarquia canônica oficial.

**Nível e classe dominam.** O tier do anime ajusta os atributos em `0.96` (tier 2), `1.00` (tier 3), `1.04` (tier 4) e `1.08` (tier 5); um herói mais famoso não vence automaticamente outro com evolução superior.

Atribuímos especialidades mecânicas diferentes: controle, explosão, cura, escudo, regeneração, veneno, perfuração, área, antimagia, contra-ataque, drenagem e execução. Cada personagem usa a habilidade registrada no acervo para identificar seu golpe.

**Observação:** As técnicas e efeitos são adaptações de jogo. Apenas o nome/personagem/elemento e a técnica de referência são provenientes dos dados da V6.17.

## Distribuição dos 93 combatentes

| Função | Quantidade |
|---|---:|
| Atacante | 30 |
| Assassino | 22 |
| Arqueiro | 17 |
| Healer | 7 |
| Tanque | 17 |

## Escolhas discutíveis para avaliação

- **Hinata:** Healer/Suporte no jogo por equilíbrio da Box Inicial. No anime não é uma curandeira médica; a identidade é Byakugan, proteção e Punho Gentil.
- **Miroku:** Healer/Suporte no jogo, mas sua referência é purificação espiritual e Buraco do Vento; pode migrar para Suporte/Controle sem alterar a formação.
- **Sango:** Assassino no elenco original, embora o Hiraikotsu seja um grande bumerangue — também faria sentido como personagem de distância.
- **Asta:** tanque no elenco inicial por sua capacidade de anular magia; no anime é mais ofensivo. Podemos reclassificar para Atacante quando revisarmos a Box Inicial.
- **C17 e Jugram:** classificados como Tanques pela barreira e defesa/contra-ataque, apesar de poderem atacar à distância.

## Cadastro completo para revisão

| # | Anime | Personagem | Função | Poder anime | Estilo | Classe de acesso |
|---:|---|---|---|---:|---|---|
| 1 | Naruto Clássico | Naruto Uzumaki | Atacante | 5/5 | area | Futura box/torneio |
| 2 | Naruto Clássico | Sasuke Uchiha | Assassino | 5/5 | perfuracao | Futura box/torneio |
| 3 | Naruto Clássico | Sakura Haruno | Healer | 3/5 | cura | Futura box/torneio |
| 4 | Naruto Clássico | Gaara | Tanque | 4/5 | escudo | Futura box/torneio |
| 5 | Naruto Clássico | Jiraiya | Atacante | 4/5 | area | Futura box/torneio |
| 6 | Naruto Clássico | Tsunade | Healer | 4/5 | cura | Futura box/torneio |
| 7 | Naruto Clássico | Orochimaru | Assassino | 4/5 | veneno | Futura box/torneio |
| 8 | Naruto Clássico | Kakashi Hatake | Assassino | 4/5 | controle | Futura box/torneio |
| 9 | Dragon Ball | Son Goku | Atacante | 5/5 | explosao | Futura box/torneio |
| 10 | Dragon Ball | Vegeta | Atacante | 5/5 | explosao | Futura box/torneio |
| 11 | Dragon Ball | Son Gohan | Atacante | 5/5 | explosao | Futura box/torneio |
| 12 | Dragon Ball | C18 | Atacante | 3/5 | contra_ataque | Futura box/torneio |
| 13 | Dragon Ball | C17 | Tanque | 4/5 | contra_ataque | Futura box/torneio |
| 14 | Dragon Ball | Trunks | Atacante | 4/5 | explosao | Futura box/torneio |
| 15 | Dragon Ball | Cell | Tanque | 4/5 | regeneracao | Futura box/torneio |
| 16 | Dragon Ball | Majin Boo | Tanque | 4/5 | regeneracao | Futura box/torneio |
| 17 | Demon Slayer | Tanjiro Kamado | Atacante | 3/5 | area | Futura box/torneio |
| 18 | Demon Slayer | Zenitsu Agatsuma | Assassino | 3/5 | perfuracao | Futura box/torneio |
| 19 | Demon Slayer | Inosuke Hashibira | Atacante | 3/5 | area | Futura box/torneio |
| 20 | Demon Slayer | Nezuko Kamado | Atacante | 3/5 | area | Futura box/torneio |
| 21 | Demon Slayer | Giyu Tomioka | Tanque | 4/5 | contra_ataque | Futura box/torneio |
| 22 | Demon Slayer | Muichiro Tokito | Assassino | 3/5 | perfuracao | Futura box/torneio |
| 23 | Demon Slayer | Mitsuri Kanroji | Atacante | 4/5 | area | Especial/Inicial |
| 24 | Demon Slayer | Shinobu Kocho | Healer | 3/5 | veneno | Especial/Inicial |
| 25 | Demon Slayer | Tengen Uzui | Assassino | 3/5 | area | Futura box/torneio |
| 26 | Demon Slayer | Kyojuro Rengoku | Atacante | 4/5 | area | Futura box/torneio |
| 27 | Demon Slayer | Sanemi Shinazugawa | Atacante | 4/5 | area | Futura box/torneio |
| 28 | Demon Slayer | Gyomei Himejima | Tanque | 5/5 | contra_ataque | Especial/Inicial |
| 29 | Demon Slayer | Obanai Iguro | Assassino | 3/5 | perfuracao | Futura box/torneio |
| 30 | Black Clover | Asta | Tanque | 4/5 | antimagia | Especial/Inicial |
| 31 | Black Clover | Yuno | Arqueiro | 4/5 | area | Futura box/torneio |
| 32 | Black Clover | Noelle Silva | Tanque | 3/5 | contra_ataque | Especial/Inicial |
| 33 | Black Clover | Yami Sukehiro | Atacante | 4/5 | area | Futura box/torneio |
| 34 | Black Clover | Liebe | Assassino | 4/5 | antimagia | Futura box/torneio |
| 35 | One Piece | Monkey D. Luffy | Atacante | 5/5 | area | Futura box/torneio |
| 36 | One Piece | Roronoa Zoro | Atacante | 4/5 | perfuracao | Futura box/torneio |
| 37 | One Piece | Nami | Arqueiro | 2/5 | area | Especial/Inicial |
| 38 | One Piece | Sanji | Atacante | 3/5 | area | Especial/Inicial |
| 39 | One Piece | Portgas D. Ace | Atacante | 4/5 | area | Futura box/torneio |
| 40 | One Piece | Shanks | Atacante | 5/5 | explosao | Futura box/torneio |
| 41 | InuYasha | Inuyasha | Atacante | 4/5 | drenagem | Futura box/torneio |
| 42 | InuYasha | Kagome Higurashi | Arqueiro | 2/5 | perfuracao | Especial/Inicial |
| 43 | InuYasha | Sesshomaru | Atacante | 5/5 | drenagem | Futura box/torneio |
| 44 | InuYasha | Kikyo | Arqueiro | 4/5 | controle | Especial/Inicial |
| 45 | InuYasha | Miroku | Healer | 2/5 | cura | Especial/Inicial |
| 46 | InuYasha | Sango | Assassino | 3/5 | area | Especial/Inicial |
| 47 | InuYasha | Koga | Assassino | 3/5 | area | Futura box/torneio |
| 48 | InuYasha | Naraku | Tanque | 4/5 | regeneracao | Futura box/torneio |
| 49 | Yu-Gi-Oh! | Mago Negro | Arqueiro | 4/5 | area | Chefe NPC |
| 50 | Yu-Gi-Oh! | Mago das Crônicas | Arqueiro | 4/5 | controle | Chefe NPC |
| 51 | Yu-Gi-Oh! | Maga Negra | Arqueiro | 4/5 | area | Chefe NPC |
| 52 | Yu-Gi-Oh! | Mago Negro da Destruição | Arqueiro | 5/5 | area | Chefe NPC |
| 53 | Yu-Gi-Oh! | Mago Paladino Negro | Atacante | 5/5 | escudo | Chefe NPC |
| 54 | Yu-Gi-Oh! | Mago do Quinteto | Arqueiro | 5/5 | explosao | Chefe NPC |
| 55 | Naruto Clássico | Madara | Tanque | 5/5 | escudo | Chefe NPC |
| 56 | Naruto Clássico | Obito | Assassino | 5/5 | controle | Chefe NPC |
| 57 | Naruto Clássico | Minato | Assassino | 5/5 | perfuracao | Chefe NPC |
| 58 | Naruto Clássico | Itachi | Assassino | 5/5 | controle | Especial/Inicial |
| 59 | Naruto Clássico | Nagato | Tanque | 5/5 | escudo | Chefe NPC |
| 60 | Naruto Clássico | Kaguya | Arqueiro | 5/5 | controle | Chefe NPC |
| 61 | Yu-Gi-Oh! | Mago do Caos | Arqueiro | 5/5 | explosao | Chefe NPC |
| 62 | Yu-Gi-Oh! | Mago do Tempo | Arqueiro | 4/5 | controle | Chefe NPC |
| 63 | Yu-Gi-Oh! | Êxodia | Tanque | 5/5 | explosao | Chefe NPC |
| 64 | Naruto Clássico | Kyuubi | Tanque | 5/5 | explosao | Chefe NPC |
| 65 | Dragon Ball | Broly | Atacante | 5/5 | explosao | Futura box/torneio |
| 66 | Naruto Clássico | Shikamaru | Arqueiro | 4/5 | controle | Futura box/torneio |
| 67 | Naruto Clássico | Neji | Assassino | 3/5 | perfuracao | Especial/Inicial |
| 68 | Naruto Clássico | Hinata | Healer | 2/5 | cura | Especial/Inicial |
| 69 | Dragon Ball | Freeza | Arqueiro | 4/5 | explosao | Futura box/torneio |
| 70 | Dragon Ball | Bills | Atacante | 5/5 | area | Futura box/torneio |
| 71 | Solo Leveling | Choi Jong-In | Arqueiro | 4/5 | explosao | Futura box/torneio |
| 72 | Solo Leveling | Baek Yoonho | Atacante | 4/5 | area | Futura box/torneio |
| 73 | Solo Leveling | Beru | Assassino | 5/5 | drenagem | Futura box/torneio |
| 74 | Solo Leveling | Igris | Tanque | 4/5 | contra_ataque | Futura box/torneio |
| 75 | Solo Leveling | Cha Hae-In | Assassino | 4/5 | perfuracao | Futura box/torneio |
| 76 | Solo Leveling | Sung Jin-Woo | Assassino | 5/5 | drenagem | Especial/Inicial |
| 77 | Naruto Clássico | Tobi | Assassino | 3/5 | controle | Futura box/torneio |
| 78 | Naruto Clássico | Konan | Arqueiro | 4/5 | controle | Futura box/torneio |
| 79 | Naruto Clássico | Pain | Arqueiro | 4/5 | controle | Futura box/torneio |
| 80 | Naruto Clássico | Kakuzu | Tanque | 4/5 | regeneracao | Futura box/torneio |
| 81 | Naruto Clássico | Sasori | Assassino | 4/5 | veneno | Futura box/torneio |
| 82 | Naruto Clássico | Kisame | Tanque | 4/5 | area | Futura box/torneio |
| 83 | Naruto Clássico | Deidara | Arqueiro | 3/5 | explosao | Futura box/torneio |
| 84 | Tokyo Ghoul | Ken Kaneki | Assassino | 4/5 | drenagem | Futura box/torneio |
| 85 | Dragon Ball | Bardock | Atacante | 4/5 | explosao | Futura box/torneio |
| 86 | Naruto Clássico | Kabuto | Healer | 4/5 | veneno | Futura box/torneio |
| 87 | Naruto Clássico | Hashirama | Tanque | 5/5 | escudo | Futura box/torneio |
| 88 | Dragon Ball | Goten | Atacante | 3/5 | explosao | Futura box/torneio |
| 89 | Naruto Clássico | Tobirama | Assassino | 4/5 | perfuracao | Futura box/torneio |
| 90 | Demon Slayer | Muzan Kibutsuji | Tanque | 5/5 | regeneracao | Chefe NPC |
| 91 | Demon Slayer | Kokushibo | Assassino | 5/5 | perfuracao | Chefe NPC |
| 92 | Demon Slayer | Doma | Arqueiro | 4/5 | explosao | Chefe NPC |
| 93 | Demon Slayer | Akaza | Atacante | 5/5 | area | Chefe NPC |
| 94 | Demon Slayer | Hantengu | Arqueiro | 4/5 | controle | Chefe NPC |
| 95 | Demon Slayer | Gyokko | Arqueiro | 4/5 | area | Chefe NPC |
| 96 | Demon Slayer | Gyutaro e Daki | Assassino | 4/5 | veneno | Chefe NPC |
| 97 | Bleach | Ichigo Kurosaki | Atacante | 5/5 | area | Especial/Inicial |
| 98 | Bleach | Rukia Kuchiki | Arqueiro | 3/5 | area | Futura box/torneio |
| 99 | Bleach | Renji Abarai | Atacante | 3/5 | area | Especial/Inicial |
| 100 | Bleach | Uryū Ishida | Arqueiro | 4/5 | perfuracao | Especial/Inicial |
| 101 | Bleach | Orihime Inoue | Healer | 4/5 | cura | Especial/Inicial |
| 102 | Bleach | Byakuya Kuchiki | Arqueiro | 4/5 | area | Futura box/torneio |
| 103 | Bleach | Sōsuke Aizen | Arqueiro | 5/5 | controle | Futura box/torneio |
| 104 | Bleach | Ulquiorra Cifer | Arqueiro | 4/5 | drenagem | Futura box/torneio |
| 105 | Bleach | Kenpachi Zaraki | Atacante | 5/5 | area | Futura box/torneio |
| 106 | Bleach | Tōshirō Hitsugaya | Arqueiro | 4/5 | area | Futura box/torneio |
| 107 | Bleach | Grimmjow Jaegerjaquez | Assassino | 4/5 | perfuracao | Futura box/torneio |
| 108 | Demon Slayer | Enmu | Assassino | 2/5 | execucao | Futura box/torneio |
| 109 | Yu-Gi-Oh! | Zorc Necrophades | Arqueiro | 4/5 | explosao | Futura box/torneio |
| 110 | Tokyo Ghoul | Eto Yoshimura | Tanque | 4/5 | regeneracao | Futura box/torneio |
| 111 | InuYasha | Magatsuhi | Assassino | 3/5 | veneno | Futura box/torneio |
| 112 | Black Clover | Dante Zogratis | Tanque | 4/5 | regeneracao | Futura box/torneio |
| 113 | One Piece | Kaido | Tanque | 5/5 | contra_ataque | Especial/Inicial |
| 114 | Bleach | Jugram Haschwalth | Tanque | 5/5 | contra_ataque | Futura box/torneio |
| 115 | Solo Leveling | Antares | Atacante | 5/5 | explosao | Futura box/torneio |
| 116 | Bleach | Yhwach | Arqueiro | 5/5 | explosao | Chefe NPC |

## Testes

- Sintaxe JavaScript: `node --check` passou.
- Testes simulados: totais 93/23/116, criação de conta, separação de acervo, ADM, seleção de cinco personagens, preparação de inimigos, execução de duelo automático e salvamento: passaram.
- 1.254 arquivos do acervo presentes, e nenhuma referência de arte do catálogo aponta para arquivo inexistente.
- **Teste visual real pendente:** o navegador automatizado da plataforma bloqueou `localhost`, `file:` e `data:`; não afirmar aprovação visual no Windows/iPhone.
