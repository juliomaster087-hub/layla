# Plano de desenvolvimento

## Fase 0 — Fundação
- [x] Registrar visão, princípios e escopo inicial.
- [x] Documentar limites de privacidade, conteúdo e custos.
- [ ] Validar o protótipo atual em celular e desktop.
- [x] Criar mapa pedagógico inicial para ENEM, ETEC e Institutos Federais.
- [x] Disponibilizar consulta por trilha, disciplina e assunto.
- [ ] Conferir e versionar os mapas com editais e matrizes oficiais vigentes.
- [x] Criar estrutura modular sem quebrar a página existente.

## Fase 1 — Experiência de estudo
- [ ] Melhorar navegação e acessibilidade.
- [x] Criar configuração de objetivo, dias e tempo.
- [x] Gerar plano semanal a partir das preferências.
- [x] Salvar preferências localmente com indicação explícita.

## Fase 2 — Simulados
- [x] Definir formato e validação do banco de questões.
- [x] Incluir lote inicial de questões originais (5 por prova no piloto).
- [x] Implementar seleção e embaralhamento sem repetição no histórico local.
- [x] Registrar IDs utilizados e impedir repetição no histórico local do dispositivo.
- [x] Implementar tela de prova, correção, explicações e revisão.
- [x] Criar testes para seleção, correção e banco inicial.

## Fase 3 — Contas e sincronização
- [ ] Confirmar provedor sem cartão/faturamento.
- [ ] Configurar login Google em ambiente de teste.
- [ ] Definir regras de acesso e minimização de dados.
- [ ] Testar criação, leitura, atualização e exclusão de dados do usuário.
- [ ] Publicar política de privacidade e avisos adequados ao público.

## Fase 4 — IA e análise
- [ ] Comparar opções de IA com cota gratuita real e sem cartão.
- [x] Definir fluxo e esquema inicial de ingestão de provas.
- [x] Catalogar a prova-piloto ETEC 1SEM26 e transcrever seus 50 itens de gabarito.
- [ ] Selecionar provedor de IA compatível com os termos para uma plataforma educacional direcionada a menores; Gemini API bloqueado pelos termos atuais.
- [ ] Implementar backend seguro somente após confirmar elegibilidade, cota gratuita e ausência de cartão/faturamento.
- [ ] Executar processamento real dos PDFs com revisão humana.
- [ ] Revisar classificação pedagógica, gabarito e permissões antes de uso.
- [ ] Manter chaves no servidor, nunca no frontend.
- [ ] Criar limites de uso e fallback sem IA.
- [ ] Testar explicações para precisão, clareza e adequação escolar.

## Fase 5 — Publicação
- [ ] Configurar Cloudflare Pages.
- [ ] Verificar HTTPS, rotas e arquivos estáticos.
- [ ] Testar em Android, iOS quando possível e desktop.
- [ ] Testar acessibilidade básica e desempenho.
- [ ] Revisar privacidade, direitos de conteúdo e custos.
- [ ] Publicar como beta e monitorar erros.

## Regra de lançamento

A data-alvo é 24/12/2026, mas a segurança e o funcionamento têm prioridade. Se login, IA ou sincronização não estiverem prontos e testados, não serão anunciados como recursos disponíveis. O lançamento pode ser um beta com escopo menor, claramente identificado.
