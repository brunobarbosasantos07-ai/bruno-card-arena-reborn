# Bruno Card Arena Reborn V0.16.0 — Teste no computador

## Instalar
1. Extraia o ZIP completo para uma pasta nova. Não sobrescreva versões anteriores.
2. Dê dois cliques em `ABRIR_JOGO_WINDOWS.bat` e mantenha a janela aberta. O PC precisa ter Python instalado.
3. Abra `http://127.0.0.1:8820/index.html?v=0.16.0` no Chrome/Edge. Se tiver outra versão no ar na porta 8820, feche o servidor antigo primeiro.
4. Crie uma conta local de teste e abra a Box Inicial, ou entre em conta anterior na mesma origem (`127.0.0.1:8820`) para verificar migração de progresso.
5. Clique em **Torneios** para navegar pelos seis troféus; clique em cada troféu para ver requisitos e situação; **La-Liga Cup** já tem duelos contra IA.
6. Clique em **Boxes & prêmios** para conferir a nova vitrine de troféus. Veja também o emblema da La-Liga.
7. Use **Segurança e backups** para exportar JSON antes de experimentar mudanças.

## Importante
- Este ZIP é um teste local. Não foi publicado na Vercel ou no GitHub. Os saves continuam no navegador, não dentro do ZIP.
- O jogo lê saves V0.15.2 e anteriores por cópia quando abertos no MESMO navegador e origem; não altera o save anterior. Se você abrir `file://` em vez do servidor Python, o armazenamento será diferente.
- Kakashi Hatake e C18 não aparecem nas listas de seleção ou no catálogo visível enquanto faltarem artes. Registros de origem e eventual inventário/saves antigos não são apagados.
- Formas sem arte exclusiva ficam desativadas no atlas para novas evoluções. Não foi criada arte substituta.
- Troféus são artes aprovadas. Apenas La-Liga tem partidas; prêmios de cartas/boxes de torneio, Picks & Bans e outros campeonatos NÃO estão jogáveis nesta versão.
- `adm / adm` é somente para teste local, não use para publicação pública.
