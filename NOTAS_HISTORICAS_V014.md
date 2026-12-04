# Bruno Card Arena Reborn — V0.14.1 · Lobby Premium + Box da Jornada + Segurança

## Como testar no Windows

1. Extraia **todo** o ZIP em uma pasta nova. **Não sobrescreva** o jogo anterior nem apague o app antigo do iPhone.
2. Execute `ABRIR_JOGO_WINDOWS.bat`. O computador precisa de Python disponível para iniciar o servidor local.
3. Abra `http://127.0.0.1:8820/index.html?v=0.14.1` no PC, com o servidor ativo.
4. Crie uma conta local de teste (senha com pelo menos seis caracteres). A conta de desenvolvimento **adm / adm** é permitida apenas em localhost ou rede privada.
5. Na primeira entrada, abra a Box Inicial para receber os cinco heróis. Depois confirme a equipe.
6. Em **Catálogo**, alterne entre **20 heróis jogáveis**, **116 personagens V6.17** e **1.254 imagens originais**.

## Como testar no iPhone

No Safari, na mesma rede Wi-Fi do computador, acesse `http://IP_DO_PC:8820/index.html?v=0.14.1`. A conta e o progresso são locais de cada navegador; não sincronizam automaticamente. O serviço offline/PWA exige origem segura (HTTPS) ou localhost. Esta versão não foi publicada na Vercel.

## Central de Segurança (V0.14)

- Abra **Segurança e backups** no menu lateral (ou a engrenagem do topo).
- Use **Criar ponto de restauração** para manter uma cópia local antes de experimentar. O jogo cria outras automaticamente em intervalos de aproximadamente cinco minutos de atividade salva e preserva **até 7 por conta**.
- Use **Baixar backup JSON** e confira se o arquivo foi realmente guardado em Downloads/Arquivos ou outro local **fora deste navegador**. O registro "última tentativa" não garante que o download tenha terminado.
- Em **Importar backup**, o jogo confere a estrutura do arquivo e verifica a integridade dos backups novos. Antes de substituir o perfil, ele exige salvar um ponto de restauração do estado anterior.
- Um backup V0.14 também registra uma checagem de integridade FNV-1a 32 bits; **isso detecta corrupção acidental, não autentica a origem e não impede alterações maliciosas**.
- Importação de arquivo de administrador em conta comum não é permitida.
- **Nenhum backup local fica automaticamente na nuvem.** Limpar os dados de navegação ou perder o aparelho pode apagar o progresso e os pontos de restauração.

## Proteção de dados

- A V0.14 cria um armazenamento novo: `bruno_reborn_v0141_save`, copiando **somente para leitura** o save V0.14, V0.13 ou V0.12, se encontrado quando encontrado na mesma origem.
- Os saves antigos não são modificados. Importar backup JSON no menu de segurança substitui o progresso da conta **ativa**; exporte uma cópia antes.
- O sorteio inicial é registrado assim que a box é aberta. Recarregar não sorteia de novo.
- Guarde este ZIP, o backup JSON exportado e uma cópia externa. O ZIP contém código e imagens, mas **não contém** o save pessoal do seu navegador.

## O que funciona

- Box Inicial gratuita: dez personagens possíveis e **cinco personagens distintos (um por função)**, NV 5, com 200 Gold iniciais.
- Catálogo arquivado da V6.17: 116 personagens, seus caminhos de arte e 1.254 arquivos de imagem copiados.
- Vinte personagens jogáveis pré-existentes, com evolução, esquadrão, recrutamento, campanha e arena automática da V0.12.
- Visão das oito classes para cada personagem histórico. Se o arquivo original não contém uma arte exclusiva, aparece um aviso em vez de repetir a mesma imagem.
- Galeria de arquivos originais paginada, inclusive imagens que não estão vinculadas a um personagem.

## Ainda não implementado

- Sincronização do progresso em nuvem, recuperação de senha online, repositório GitHub remoto e publicação Vercel com CI/CD.
- Boxes de campeonato, distribuição dos outros personagens da V6.17 como drops, autenticação online, partidas multiplayer, trocas entre usuários e torneios premiados.
- Importação dos dados de inventário/salvamento do game antigo V6.17: este pacote aproveita **catálogo e arquivos de imagem**, não transplanta as contas antigas.
- Login ADM online seguro: `adm / adm` é um atalho de **teste local**, nunca deve ser exposto em produção.

## Direitos e publicação

As imagens e personagens de franquias de anime não são licenciados para o Bruno. Este pacote é um protótipo privado; um lançamento público ou comercial requer direitos/licenciamento ou substituição por conteúdo próprio.

## O que foi adicionado na V0.14.1

- **Lobby premium com cenário de fantasia**: arte do guerreiro e do castelo recortada da imagem-conceito aprovada; botões de acesso rápido, esquadrão e painel de temporada. A arte oficial aprovada da Box da Jornada aparece no lobby e na loja.
- **Box da Jornada por 250 Gold**: disponível aos jogadores com conta local e introdução concluída. Sorteia aleatoriamente entre os dez personagens iniciais que o jogador ainda não possui; chances iguais entre os faltantes. Entrega um personagem novo sem repetida até completar todos os dez.
- **Depois de completar os dez iniciantes:** a mesma box passa a conceder 15 Fragmentos de Essência do personagem sorteado (distribuição uniforme entre os dez). Os fragmentos ficam guardados por personagem, mas o resgate ainda não está ativo até balanceamento.
- **Transação salva**: o Gold é descontado e a recompensa é salva no mesmo perfil local. Se a escrita falhar, o jogo restaura o estado anterior em memória e avisa.
- **Proteção da versão anterior:** save V0.14.1 tem chave própria; os saves V0.14 e V0.13 são somente leitura durante a migração. Erros de JSON numa versão não impedem procurar um backup anterior.
- **Prévia responsiva:** testada por simulação HTML com os arquivos reais no Chromium em 1650 px e 390 px, sem rolagem horizontal na tela inicial e na loja. Não foi possível iniciar o jogo por URL local no ambiente automatizado; por isso o teste final no Windows/iPhone do usuário continua necessário.
- **Não publicado online:** a V0.14.1 ainda não foi enviada para GitHub ou Vercel. Login e save continuam locais; `adm/adm` é apenas para teste na origem local.

## Arte e licenciamento

As artes de personagens importadas de animes são material de protótipo privado. Para publicar comercialmente, será necessário revisar licenças de personagens e imagens. As prévias e boxes permanecem sujeitas à aprovação visual do proprietário do projeto.
