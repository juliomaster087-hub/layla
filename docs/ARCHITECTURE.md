# Arquitetura técnica inicial

## Estratégia

Começar simples, sem dependências desnecessárias. A interface atual é um site estático em HTML, CSS e JavaScript. A primeira etapa é separar responsabilidades sem quebrar a publicação existente.

## Camadas previstas

1. **Interface:** HTML semântico, CSS responsivo e JavaScript modular.
2. **Conteúdo educacional:** banco versionado de questões com identificador estável, disciplina, assunto, alternativas, resposta, explicação, fonte e licença.
3. **Motor de simulados:** seleção determinística, montagem da prova, correção e cálculo de resultados.
4. **Persistência:** inicialmente local para protótipos; posteriormente serviço de dados com regras de acesso por usuário.
5. **Autenticação:** login Google somente após configurar e testar um provedor que não exija faturamento.
6. **IA:** serviço opcional, chamado pelo servidor, nunca com chave secreta exposta no navegador. O provedor só poderá ser escolhido após revisão de termos para uso por uma plataforma educacional direcionada a menores; Gemini API está bloqueado para esse caso pelos termos atuais.

## Hospedagem e custo

- Frontend: avaliar Cloudflare Pages no plano gratuito.
- Funções de servidor: avaliar Cloudflare Workers apenas se o uso previsto couber no nível gratuito e sem ativar cobrança.
- Login e banco: avaliar Firebase Spark ou alternativa equivalente, confirmando requisitos atuais antes da integração.
- Não cadastrar cartão, não ativar Billing e não usar serviços com cobrança automática.
- Cloudflare Workers Free oferece cota limitada (100.000 requisições/dia e 10 ms de CPU por invocação na documentação consultada); Pages Functions compartilha a cota. Isso não garante que todo serviço auxiliar seja gratuito ou dispense cartão. Não criar recursos nem alterar plano sem confirmar no painel e obter autorização de um responsável adulto.
- Implementar limites e respostas claras quando cotas gratuitas se esgotarem.

## Regras de arquitetura

- Não colocar segredos em arquivos públicos.
- Validar entradas no cliente e no servidor.
- Não confiar no navegador para decisões de autorização.
- Cada questão recebe um ID permanente.
- A regra de não repetição é verificada no histórico persistido; não depende da memória da IA.
- Se a persistência estiver indisponível, informar que o progresso é apenas local e não afirmar que foi sincronizado.
- Separar adaptadores de serviços externos para poder substituí-los sem reescrever o produto.

## Estrutura de pastas desejada

```text
/
├── index.html
├── styles.css
├── app.js
├── assets/
├── data/
│   └── questions/
├── src/
│   ├── core/
│   ├── features/
│   ├── services/
│   └── ui/
├── docs/
└── tests/
```

A migração dos arquivos atuais para módulos será feita em etapas, preservando o site funcional entre commits.
