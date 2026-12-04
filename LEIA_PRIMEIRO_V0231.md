# V0.23.1 — Expansão das Cups
Base: V0.23.0. O jogo continua local, sem Vercel. A aba Campeonatos Cup agora apresenta oito competições temáticas.

## Novas Cups
- Shikon Cup — Inuyasha — Fragmentos de Shikon (1–6 estrelas).
- Grimoire Cup — Black Clover — Grimórios Mágicos (1–6 estrelas).

Cada Cup exige uma guilda completa de dez membros, pelo menos cinco personagens recrutados do universo correspondente na guilda, e cinco titulares pertencentes à guilda. Oito guildas por competição (uma humana e sete IAs), quartas de final, semifinal, final e bronze. Mantidos os valores de XP, Gold e itens da V0.23.0. Limite compartilhado: duas inscrições temáticas por dia UTC e uma por Cup.

A coleção de seis variantes diferentes consome uma de cada estrela para resgatar uma das cinco recompensas existentes. A Legend NV101 e as essências individuais são exclusivas do universo respectivo; não há chefes de evento no sorteio. Os itens repetidos ficam no inventário. Foram criados 12 ícones SVG locais e dois troféus em estilo coerente com os anteriores, com cores e símbolos próprios.

## Instalação
Faça backup JSON da versão atual. Extraia em nova pasta, feche o servidor anterior, execute ABRIR_JOGO_WINDOWS.bat e abra no mesmo navegador/endereço. A chave V0.23.0 é lida sem ser sobrescrita; a V0.23.1 usa nova chave e mantém os recursos e coleções anteriores. Se necessário, importe o backup JSON.

Os demais campeonatos, economia e pools das boxes não foram alterados. Testes automatizados com resultados de combate forçados; Windows e Safari reais e serviço HTTP/cache em dispositivo ainda precisam ser validados. Consulte RELATORIO_TESTES_V0231.md.
