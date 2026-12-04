# Testes V0.23.2

- `node --check app.js`: aprovado.
- `node tests/test_v0232.js`: aprovado. 40 campanhas temáticas com resultados forçados, todos os resgates; colocações dos quatro torneios avançados e duas finais La-Liga; somente campeões e vice Major recebem troféu; reprocessamento não duplica a recompensa; migração do save 0.23.1 e permanência na mudança de temporada.
- `python tests/test_v0232_profile_browser.py`: aprovado no Chromium em viewport 390×844, armazenamento em memória. Navegação Perfil → Troféus, contagem de títulos, vice Major, ausência de troféus no inventário, ausência de transbordamento horizontal e erros JS. O teste amplo de interface excedeu o limite de execução desta sessão; o teste específico foi concluído.
- Windows e Safari reais, serviço HTTP e cache em dispositivo não testados.
- Reconstituição de vices antigos depende dos registros históricos ainda presentes.
