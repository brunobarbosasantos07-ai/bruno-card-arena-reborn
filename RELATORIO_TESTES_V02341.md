# V0.23.41 — verificação
- Origem: ZIP V0.23.40; todos os 2.089 arquivos de assets mantidos, total 171.423.049 bytes. Lista de cache gerada de todos os arquivos e validada SHA-256 individualmente.
- Node: sintaxe app.js, offline.js e service-worker.js; simulação do ciclo install/activate e mensagem de atualização; shell e script com query de versão disponíveis offline, imagem validada e reaproveitada sem rede, resposta 503 quando recurso não existe, caches não pertencentes ao jogo preservados.
- Chromium com HTML/scripts injetados: teste de catálogo V0.23.40 aprovado em 1440 e 390 px, 145 cartas e 1.160 evoluções distintas; sem erro JS da galeria.
- Teste de segurança existente: contas isoladas, checkpoints, integridade de backup e exportação; aprovado. Chave de save e autenticação local não alteradas.
- Python: sintaxe do publicador e servidor Windows. Publicador copia exclusivamente os recursos estáticos necessários, sem saves, contas, documentação ou testes.
- Tentativa de abrir servidor HTTP local em Chromium retornou ERR_BLOCKED_BY_ADMINISTRATOR. Não foi executado teste real de instalação/cache/navegação offline em Safari nem publicação externa. É necessário validar no iPhone após publicar, inclusive a persistência do cache, importação do backup e atualização. Não há sincronização automática.
