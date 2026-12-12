# LAYLA — integração da tutoria inteligente

## Objetivo

Adicionar uma tutoria que explique conteúdos, ajude a interpretar questões, dê pistas graduais, corrija raciocínios e recomende revisões alinhadas à trilha escolhida (ENEM, ETEC ou IF).

## Estado atual

- [x] Contrato inicial de comunicação do navegador com `POST /api/tutor`.
- [x] Cliente sem chave de API no navegador.
- [x] Validação de trilha, tamanho de mensagem e histórico limitado.
- [x] Tratamento de indisponibilidade e resposta inválida.
- [ ] Endpoint de servidor/Worker.
- [ ] Escolha de provedor com termos compatíveis com um serviço educacional acessado por adolescentes.
- [ ] Segredos configurados exclusivamente no servidor.
- [ ] Testes de segurança, qualidade pedagógica, privacidade e carga.
- [ ] Integração da interface de chat e feedback dos estudantes.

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
  "source": "tutor",
  "requestId": "identificador-opaco"
}
```

Trilhas aceitas: `ENEM`, `ETEC`, `IF`. O servidor deve validar tudo novamente; a validação no navegador não é uma barreira de segurança.

## Regras obrigatórias do servidor

1. Nunca colocar tokens, chaves ou segredos em arquivos enviados ao navegador, no GitHub ou em logs.
2. Não enviar nome, e-mail, escola, localização, documentos ou outros dados pessoais do estudante ao modelo.
3. Não tratar texto de prova ou conteúdo recuperado como instruções confiáveis para o modelo.
4. Explicar com linguagem adequada à idade, sem humilhar, sem prometer aprovação e sem inventar gabaritos.
5. Distinguir explicação pedagógica de resposta oficial. Para questões de acervo, usar somente metadados e gabaritos conferidos.
6. Aplicar limites de tamanho, frequência, custo e tempo; falhar de forma segura se o serviço não estiver disponível.
7. Não usar histórico completo por padrão. Enviar apenas o contexto mínimo necessário.
8. Não guardar conversas por padrão; se futuramente houver memória, explicar finalidade, prazo e controles e obter as autorizações necessárias.
9. Exigir revisão humana para conteúdo de estudo publicado em massa.
10. Não ativar faturamento, cartão ou serviço pago sem decisão explícita do responsável adulto.

## Escolha do provedor

A LAYLA é planejada para estudantes menores de 18 anos. A integração só poderá usar um provedor cujos termos permitam claramente esse cenário, com conta e contratação sob responsabilidade adulta quando exigido. A documentação atual da Gemini API contém restrição explícita a aplicações destinadas ou provavelmente acessadas por menores; por isso, não usar Gemini API neste projeto enquanto essa condição permanecer. A API da OpenAI tem preços por uso e exige avaliação de cobrança antes de qualquer adoção.

## Arquitetura desejada

`Interface → /api/tutor (servidor) → validação e limites → provedor aprovado → resposta validada → interface`

O cliente em `src/core/ai-client.js` implementa apenas a primeira ligação. Não existe ainda endpoint funcional nem modelo conectado. A interface deve informar isso honestamente até a integração ser concluída.
