# V0.23.40 — Catálogo simplificado

- Base: V0.23.39 Windows. Nenhuma alteração em atributos, recompensas, recrutamento ou chaves de save.
- Uma única galeria dos 145 personagens completos, sem depender da posse. As abas técnicas foram retiradas da interface; seus dados foram preservados.
- Busca imediata sem distinção de acentos, filtro por universo e ordenação por Potencial Original (decrescente/crescente) ou nome. A ordem inicial é do maior para o menor potencial.
- A ficha mostra função, elemento, habilidades e as oito evoluções; os 1.160 caminhos de artes são distintos e existem no pacote.
- Cache e versão atualizados.

## Verificações
- node --check app.js e service-worker.js: aprovados.
- tests/test_v02339_final.js: aprovado (premiações, habilidades, migração e recrutamento).
- tests/test_v02340_catalog_browser.py: aprovado em Chromium 1440px e 390px, com armazenamento de teste e imagens reais servidas por interceptação local. Valida 145 cartas em conta vazia, 19 Yu-Gi-Oh!, ordenação, busca, ficha de Êxodia com oito imagens carregadas, fechamento e ausência de erros JS.
- A navegação direta em servidor local foi bloqueada pelo ambiente de teste; o teste do navegador foi realizado com HTML e recursos locais interceptados. Não foi executado o inicializador Windows nem o ciclo de atualização do service worker.
- tests/test_v02339_major.js: aprovado.
