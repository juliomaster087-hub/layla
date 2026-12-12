# LAYLA

**Educação gratuita. Tecnologia inteligente. Oportunidades para todos.**

A LAYLA é uma plataforma educacional gratuita, com foco em estudantes de todo o Brasil que se preparam para o ENEM, Vestibulinhos ETEC e processos seletivos dos Institutos Federais.

## Objetivo da primeira versão

Entregar uma experiência pública, responsiva e útil para estudar, começando por:

- Apresentação da plataforma e navegação adaptada a celulares.
- Escolha do exame e configuração de disponibilidade semanal.
- Plano de estudos inicial e editável.
- Simulados com questões de autoria própria ou com licença/autorização verificada.
- Correção, explicação, revisão de erros e histórico de desempenho.
- Estrutura preparada para login Google, sincronização e tutoria inteligente, ativadas somente depois de testes de segurança, privacidade e viabilidade gratuita.

## Estado atual

O repositório contém um protótipo navegável:

- `index.html`: interface principal.
- `styles.css`: estilos e temas claro/escuro.
- `app.js`: navegação e preferências locais de demonstração.

O protótipo **não** oferece ainda autenticação real, sincronização entre dispositivos, banco de questões funcional ou IA. Não use dados pessoais reais na demonstração.

## Princípios do projeto

1. **Gratuidade:** não habilitar cobrança, plano pago ou cartão como requisito. Se uma cota gratuita acabar, o recurso deve pausar ou informar indisponibilidade, nunca gerar cobrança surpresa.
2. **Privacidade desde o início:** coletar o mínimo de dados, proteger contas e considerar a LGPD e o fato de que parte do público pode ser menor de idade.
3. **Conteúdo responsável:** não redistribuir provas ou questões de terceiros sem verificar direitos e condições de uso.
4. **Confiabilidade:** seleção de questões e regra de não repetição devem ser controladas pelo sistema, com histórico verificável; IA não decide sozinha quais questões já foram usadas.
5. **Acessibilidade e mobile-first:** interface clara, navegável por teclado e confortável em telas pequenas.
6. **Transparência:** distinguir claramente funcionalidades prontas, demonstrações e recursos em desenvolvimento.

## Documentação do projeto

- [Escopo do MVP](docs/PRODUCT_SCOPE.md)
- [Arquitetura técnica](docs/ARCHITECTURE.md)
- [Plano de desenvolvimento](docs/DEVELOPMENT_PLAN.md)
- [Privacidade e segurança](docs/PRIVACY_SECURITY.md)
- [Política do banco de questões](docs/QUESTION_BANK_POLICY.md)
- [Central de Conhecimento e curadoria](docs/KNOWLEDGE_BASE.md)
- [Ingestão e análise de provas](docs/EXAM_INGESTION.md)
- [Hospedagem no Cloudflare](docs/CLOUDFLARE_DEPLOYMENT.md)
- [Política de Privacidade (minuta)](privacidade.html)
- [Política de Cookies e Armazenamento Local (minuta)](cookies.html)
- [Termos de Uso (minuta)](termos.html)


## Desenvolvimento local

A primeira versão é um site estático. Abra `index.html` em um navegador ou use a extensão Live Server. Não há dependências de build neste estágio.

Antes de publicar, teste em celular e computador. Nunca coloque chaves privadas, tokens, senhas ou credenciais no código do navegador ou no repositório.

## Hospedagem e limites gratuitos

A publicação será preparada para Cloudflare Pages e os serviços auxiliares serão avaliados individualmente. Nenhum serviço que exija cartão ou ativação de faturamento será adotado como dependência. Cotas gratuitas têm limites; a aplicação deverá falhar de forma segura quando um limite for atingido.

---

**LAYLA — feita para estudantes de todo o Brasil.** 💙
