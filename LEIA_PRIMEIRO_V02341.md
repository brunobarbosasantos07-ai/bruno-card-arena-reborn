# V0.23.41 — Mobile & Offline

## Antes de atualizar
Na versão antiga, entre na conta comum e abra Central de Segurança > Exportar backup. Guarde o JSON em Arquivos/iCloud Drive ou em seu computador. Não apague dados de sites. A versão continua compatível com a chave de save anterior. Uma conta diferente, um navegador diferente, um novo domínio, ou o aplicativo da tela inicial podem ter armazenamento separado. O administrador local de demonstração não é habilitado na hospedagem pública; seu backup administrativo não é importável em conta comum.

## Windows (sem mudar o endereço anterior)
Extraia em pasta nova, feche o servidor antigo e abra ABRIR_JOGO_WINDOWS.bat. O endereço local continua http://127.0.0.1:8820/ (a mudança de caminho ou query não muda a origem). No PC também é possível baixar os recursos offline, em localhost. O endereço HTTP da rede local do iPhone ainda depende do PC ligado e não permite instalar o cache completo.

## Criar o endereço HTTPS fixo (uma vez)
1. No Windows, instale Node.js LTS pelo site https://nodejs.org/ se ainda não tiver. O publicador também requer Python, já usado pelo jogo.
2. Crie/entre em uma conta Cloudflare em https://dash.cloudflare.com/. Abra PUBLICAR_IPHONE.bat da pasta extraída. Escolha um nome para o projeto e indique S na primeira criação. Autorize o Wrangler na página de login se solicitado. Não compartilhe tokens/senhas.
3. Depois da publicação, no painel Workers & Pages, abra o projeto e copie o domínio de produção *.pages.dev. Não use o URL específico de preview. O endereço exato depende do nome disponível. A hospedagem é estática: código e artes acessíveis pelo endereço, saves e senhas de teste continuam no aparelho. A publicação exige sua conta; não foi feita neste ambiente. Consulte os limites/termos e só publique conteúdo que tem direito de disponibilizar.

## Instalar no iPhone
1. Abra o domínio HTTPS de produção no Safari. Compartilhar > Adicionar à Tela de Início > Abrir como App (se aparecer) > Adicionar.
2. Feche o Safari e abra Bruno Reborn pelo ícone. Expanda Mobile & Offline no topo e toque em Baixar jogo para offline. Use Wi-Fi, mantenha o app em primeiro plano e reserve espaço (cerca de 172 MB para os recursos, além do armazenamento do navegador; reserve 400 MB livres ou mais para atualizações).
3. Aguarde “Pronto para jogar offline”. Se a conexão cair, toque em Completar download offline; arquivos já verificados são reaproveitados. Se o iOS limpar o cache, reconecte para baixar os recursos novamente.
4. Crie/entre na conta local de teste no aplicativo. Para transferir o progresso antigo, termine a introdução se necessário e vá à Central de Segurança > Importar backup; selecione o JSON exportado. A importação substitui o progresso da conta atual e cria ponto de restauração. O save não sincroniza automaticamente com PC ou Safari.
5. Teste: feche o app, ligue modo avião, abra pelo ícone, entre na conta e abra o Catálogo e as evoluções. O PC pode estar desligado. Não apague os dados do site/app; iOS pode desalocar armazenamento, por isso exporte backups periodicamente.

## Próximas atualizações
Use o mesmo projeto de produção Pages, e indique N na pergunta sobre criação. Abra o app com internet, expanda Mobile & Offline, toque em Verificar e, ao ver “Atualização disponível”, salve o progresso e aplique fora de batalhas. Complete o download de recursos novos. O cache usa hashes SHA-256 para reaproveitar artes idênticas e manter shell de versão consistente. O progresso permanece na mesma origem e no mesmo armazenamento, sujeito às políticas do aparelho. Não reinstale o app para atualizar.

## Limites
Sem multiplayer ou sincronização de save. A versão não foi validada em um iPhone real. O teste de servidor local no navegador deste ambiente foi bloqueado por política de rede. A confirmação de funcionamento offline deve ser feita no iPhone após a publicação.
