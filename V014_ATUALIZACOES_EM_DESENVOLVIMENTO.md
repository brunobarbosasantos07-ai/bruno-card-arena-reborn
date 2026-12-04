# Bruno Card Arena Reborn — V0.14 (trabalho em andamento)

## Entregas implementadas nesta etapa

- Central de Segurança dedicada com status local, versão e exportação/importação com validação.
- Até sete pontos de restauração por conta no mesmo navegador, salvos automaticamente a cada cinco minutos de atividade salva e sob demanda.
- Ponto de restauração antes de importar um JSON ou restaurar um ponto anterior.
- Arquivo de exportação com checagem de integridade FNV-1a (detecta corrupção acidental, não garante autenticidade nem segurança criptográfica).
- Migração por cópia da V0.13 sem sobrescrever o armazenamento anterior.
- Sem introduzir imagens novas até avaliação do usuário; layout da Central feito com CSS e elementos tipográficos.

## Limitações importantes

- Dados ficam apenas no dispositivo/origem de hospedagem atual, inclusive pontos de restauração. Apagar dados do site pode apagar todos eles.
- Exportar o JSON é indispensável; baixar um arquivo não é algo que o navegador consiga garantir.
- Não há autenticação online, banco de dados remoto, sincronização entre aparelhos nem integração GitHub/Vercel nesta etapa.
- A conta `adm/adm` segue restrita a ambiente local e não deve ser exposta na produção.
- Em fase futura: GitHub privado, CI/CD Vercel, autenticação segura e backups remotos, somente após aceite e configuração dos serviços.

## V0.14.1 — Lobby Vivo / Box da Jornada

- Novo lobby desktop/mobile com cenário e box do conceito já aprovados.
- Caixa comprável por Gold (250), sem repetição até completar os dez fundadores.
- Essência de duplicatas: 15 por abertura após completar os dez. Resgate ainda inativo.
- Save isolado em `bruno_reborn_v0141_save` com migração tolerante a backups corrompidos.
- Testes simulados: 5 heróis iniciais, visualização, compra, Gold, integridade básica e responsividade.
- Sem publicação Vercel / sem envio de ZIP ao usuário nesta etapa, conforme solicitado.
