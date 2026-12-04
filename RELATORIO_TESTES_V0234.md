# Testes V0.23.4

- node --check: app.js e service-worker.js passaram.
- Chromium com CSS/JS e imagem carregados em memória: desktop 1366×768 e celular 390×844, sem overflow horizontal; imagem decodificada, cadastro, erro de senha e login com sucesso; chave do save preservada. Capturas revisadas visualmente.
- Regressão do perfil de troféus V0.23.3: passou.
- Teste de segurança local: passou.
- HTTP local bloqueado pelo ambiente; não testado no Windows/Safari real nem service worker ativo.
