# Mestre Kame online — V0.33.5

Cloudflare Pages > projeto > Settings > Bindings > Add > Workers AI. Nome da variável: `AI`. Ambiente Production; republicar. Usa binding D1 `BRUNO_DB` existente; cria somente tabela isolada `kame_ai_quota`, sem ler/modificar saves. Não há chave de API no navegador.

Modelo: `@cf/meta/llama-3.1-8b-instruct`. Limites iniciais 30 consultas/IP/dia UTC e 250 globais/dia. Configure limites de gastos e tráfego no painel antes de ativar; IA pode gerar custo. IP em hash diário. Pergunta e até seis mensagens anteriores vão ao serviço, não o perfil ou chave. Atualize o manual ao mudar regras. Teste perguntando onde ganhar essências. Sem binding, informa indisponibilidade.
