# Plano de desenvolvimento

## Fase 0 — Fundação
- [x] Registrar visão, princípios e escopo inicial.
- [x] Documentar limites de privacidade, conteúdo e custos.
- [ ] Validar o protótipo atual em celular e desktop.
- [ ] Criar estrutura modular sem quebrar a página existente.

## Fase 1 — Experiência de estudo
- [ ] Melhorar navegação e acessibilidade.
- [ ] Criar configuração de objetivo, dias e tempo.
- [ ] Gerar plano semanal a partir das preferências.
- [ ] Salvar preferências localmente com indicação explícita.

## Fase 2 — Simulados
- [ ] Definir formato e validação do banco de questões.
- [ ] Incluir lote inicial de questões originais/autorizadas.
- [ ] Implementar seleção e embaralhamento determinísticos.
- [ ] Registrar IDs utilizados e impedir repetição no escopo definido.
- [ ] Implementar tela de prova, correção, explicações e revisão.
- [ ] Criar testes para seleção, correção e histórico.

## Fase 3 — Contas e sincronização
- [ ] Confirmar provedor sem cartão/faturamento.
- [ ] Configurar login Google em ambiente de teste.
- [ ] Definir regras de acesso e minimização de dados.
- [ ] Testar criação, leitura, atualização e exclusão de dados do usuário.
- [ ] Publicar política de privacidade e avisos adequados ao público.

## Fase 4 — IA e análise
- [ ] Comparar opções de IA com cota gratuita real e sem cartão.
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
