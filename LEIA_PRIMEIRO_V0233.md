# Bruno Card Arena Reborn V0.23.3 — Troféus Oficiais

Atualização visual da V0.23.2, sem alterações na economia, batalhas ou regras de premiação.

- 13 artes PNG individuais aprovadas, originais, com transparência, 1254 × 1254, em `assets/trophies/`.
- Perfil → Troféus: somente conquistas efetivas, com contadores permanentes. O Cologne Major campeão tem destaque maior no topo. O vice do Major usa a mesma arte com filtro prateado e contador separado.
- As artes também aparecem nas telas dos campeonatos, incluindo a central de Cups. Os 48 itens das coleções continuam no inventário.
- Migração automática do save V0.23.2 no mesmo endereço/porta, sem sobrescrever o save anterior. Faça backup JSON antes de atualizar.

## Windows
1. Exporte seu backup JSON na versão anterior.
2. Feche a janela do servidor anterior.
3. Extraia todo o ZIP em uma pasta nova e execute `ABRIR_JOGO_WINDOWS.bat` (Python 3 necessário).
4. Use o mesmo navegador e endereço http://127.0.0.1:8820/index.html. Se necessário, importe o backup.
5. Abra Perfil → Troféus; para ver os modelos antes de ganhar, abra Competitivo ou Campeonatos Cup.

Testes automatizados executados no ambiente Linux/Chromium com armazenamento simulado e imagens decodificadas em memória. Windows, Safari e instalação real do cache offline ainda devem ser validados pelo jogador. Distribuição das boxes competitivas continua pendente.
