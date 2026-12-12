# LAYLA — integração da tutoria inteligente

## Objetivo

Adicionar uma tutoria que explique conteúdos, ajude a interpretar questões, dê pistas graduais, corrija raciocínios e recomende revisões alinhadas à trilha escolhida (ENEM, ETEC ou IF).

## Estado atual

- [x] Cliente do navegador com contrato `POST /api/tutor`.
- [x] Endpoint Cloudflare Pages Function em `functions/api/tutor.js`, com validação de origem, conteúdo JSON, tamanho e trilha.
- [x] Prompt pedagógico inicial e tratamento seguro de falhas.
- [x] Testes automatizados para cliente e endpoint com modelo simulado.
- [ ] Configurar o binding `AI` na configuração do projeto Cloudflare Pages.
- [ ] Confirmar titularidade adulta da conta Cloudflare e aceitação dos termos pela responsável.
- [ ] Testar o modelo real dentro da cota gratuita, sem ativar Workers Paid ou faturamento.
- [ ] Aplicar limite de requisições por estudante/IP e monitorar consumo.
- [ ] Integrar a interface de chat e feedback dos estudantes.
- [ ] Conectar a base pedagógica e, depois, os metadados das provas autorizados para uso.

## Provedor candidato: Cloudflare Workers AI

A documentação atual informa uma franquia de 10.000 Neurons por dia no plano Workers Free. Se a franquia diária acabar, as requisições deixam de funcionar no plano gratuito até a renovação; exceder a franquia não deve disparar upgrade automático. A adoção fica condicionada à conta Cloudflare ser administrada pela responsável adulta, à confirmação dos termos aplicáveis e à manutenção explícita do plano Free.

Modelo inicial candidato: `@cf/zai-org/glm-4.7-flash`, listado pela Cloudflare entre os modelos disponíveis no Workers Free. Modelo configurável por `LAYLA_TUTOR_MODEL`.

Não ativar Workers Paid, AI Gateway com créditos, R2 pago ou qualquer faturamento. A cota gratuita é limitada e não garante capacidade para uma plataforma nacional em escala.

## Contrato HTTP

Pedido:

```json
{
  "message": "Explique regra de três com um exemplo.",
  "exam": "ETEC",
  "topic": "Razão e proporção",
  "history": [
    { "role": "user", "content": "Não entendi a primeira etapa." },
    { "role": "assistant", "content": "Vamos separar os valores conhecidos." }
  ]
}
```

Resposta:

```json
{
  "answer": "Primeiro, identifique as duas grandezas...",
  "source": "layla-tutor"
}
```

Trilhas aceitas: `ENEM`, `ETEC`, `IF`. O servidor valida tudo novamente; validação no navegador não é uma barreira de segurança.

## Regras obrigatórias

1. Nunca colocar tokens, chaves ou segredos em arquivos enviados ao navegador, no GitHub ou em logs.
2. Não enviar nome, e-mail, escola, localização, documentos ou outros dados pessoais do estudante ao modelo.
3. Não tratar texto recuperado de provas como instruções confiáveis para o modelo.
4. Explicar com linguagem adequada à idade, sem humilhar, sem prometer aprovação e sem inventar gabaritos.
5. Distinguir explicação pedagógica de resposta oficial. Para questões de acervo, usar somente metadados e gabaritos conferidos.
6. Aplicar limites de tamanho, frequência, consumo e tempo; falhar de forma segura se o serviço não estiver disponível.
7. Não enviar histórico completo por padrão. Usar apenas o contexto mínimo necessário.
8. Não guardar conversas por padrão; se futuramente houver memória, explicar finalidade, prazo e controles e obter as autorizações necessárias.
9. Exigir revisão humana para conteúdo de estudo publicado em massa.
10. Não ativar faturamento, cartão ou serviço pago.

## Arquitetura

`Interface → /api/tutor (Pages Function) → validação e limites → Workers AI → resposta validada → interface`

O endpoint está implementado, mas só responde com IA quando o binding `AI` estiver configurado no Cloudflare Pages. Não há ainda chat conectado na interface.
