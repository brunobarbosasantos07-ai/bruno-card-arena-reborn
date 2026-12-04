# Relatório de verificação V0.15.3

- `node --check` (app.js, service-worker.js): OK.
- `node tests/test_matrix_v0152_vm.js`: OK.
- `node tests/test_roster_v015_vm.js`: OK (93 fichas internas; 91 selecionáveis com imagem).
- `node tests/test_security.js`: OK.
- Chromium 144 em documento in-memory, com CSS/JS reais e artes dos troféus em data URI: desktop 1450px, mobile 390px.
- Sem erros JavaScript na galeria, clique de seleção do troféu funcionando, entrada na La-Liga, 6 cartões na tela de Boxes.
- Sem scroll horizontal no viewport mobile de 390px.
- Navegação por file:// ou HTTP localhost bloqueada no navegador automatizado deste ambiente; uso real no PC Windows permanece para teste do proprietário.
- Não houve edição do salvamento do navegador do usuário. A chave nova lê o save antigo quando disponível na mesma origem.
