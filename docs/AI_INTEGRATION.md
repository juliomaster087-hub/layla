# LAYLA — integração da tutoria inteligente

## Objetivo

Adicionar uma tutoria que explique conteúdos, ajude a interpretar questões, dê pistas graduais, corrija raciocínios e recomende revisões alinhadas à trilha escolhida (ENEM, ETEC ou IF).

## Estado atual

- [x] Cliente do navegador com contrato `POST /api/tutor`.
- [x] Endpoint Cloudflare Pages Function com validação de origem, conteúdo JSON, tamanho e trilha.
- [x] Integração server-side com Gemini usando a API REST `generateContent`.
- [x] Chave lida exclusivamente do segredo `GEMINI_API_KEY`; nunca enviada ao navegador.
- [x] Prompt pedagógico inicial e tratamento seguro de falhas.
- [ ] Cadastrar `GEMINI_API_KEY` como segredo criptografado no ambiente Production e Preview do Cloudflare Pages.
- [ ] Confirmar o modelo disponível e autorizado no projeto Google; o padrão inicial é `gemini-2.5-flash`, configurável por `LAYLA_GEMINI_MODEL`.
- [ ] Testar uma pergunta educacional real e conferir consumo/quota no projeto Google.
- [ ] Aplicar limite de requisições por estudante/IP e monitorar consumo.
- [ ] Integrar a base pedagógica e, depois, metadados de provas autorizados para uso.

## Provedor

Provedor definido pelo projeto: **Google Gemini API**. O uso está condicionado à autorização formal do Google que a responsável pelo projeto informou ter obtido para os três escopos: uso da API pela LAYLA, público que inclui menores de 18 anos e processamento de materiais educacionais nesse contexto. A autorização deve permanecer válida e cobrir o modelo, projeto e modalidade efetivamente usados.

O padrão de modelo no código é `gemini-2.5-flash`; ele pode ser substituído por `LAYLA_GEMINI_MODEL` depois de confirmar disponibilidade e cobertura na autorização.

## Configuração segura

No Cloudflare Dashboard:
1. Abra **Workers & Pages** e selecione o projeto **layla**.
2. Vá a **Settings → Variables and Secrets**.
3. Adicione `GEMINI_API_KEY` como **Secret / Encrypt**, não como variável pública.
4. Configure o segredo nos ambientes Production e Preview conforme necessário.
5. Opcionalmente, adicione `LAYLA_GEMINI_MODEL` como variável de texto não secreta.
6. Faça um novo deploy para que as alterações estejam disponíveis.

Não enviar a chave pelo chat, não incluí-la no GitHub, não colocá-la no código do navegador e não registrá-la em logs. A chave deve ser gerenciada pela pessoa adulta responsável pela conta Google/Cloudflare.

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

Trilhas aceitas: `ENEM`, `ETEC`, `IF`. O servidor valida tudo novamente. O histórico é limitado e convertido para os papéis aceitos pela Gemini.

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
10. Não ativar faturamento ou recursos pagos sem aprovação expressa da responsável adulta.

## Arquitetura

`Interface → /api/tutor (Pages Function) → validação → Gemini API → resposta validada → interface`

O endpoint está implementado, mas a IA só responde depois de cadastrar `GEMINI_API_KEY` como segredo no Cloudflare e confirmar que o projeto Google está configurado com o modelo escolhido.
