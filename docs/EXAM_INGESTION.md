# Ingestão e análise de provas

## Objetivo
Manter um acervo rastreável de provas anteriores, extrair metadados pedagógicos, conferir gabaritos e revisar direitos de uso antes de qualquer publicação ou inclusão em simulados.

## Fluxo de ingestão
1. Registrar instituição, processo, edição, data, origem e características do documento.
2. Manter os PDFs originais em armazenamento privado, com acesso restrito; nunca colocá-los na pasta pública do site ou no repositório.
3. Extrair texto e páginas/imagens quando necessário, preservando número da questão e página de origem.
4. Normalizar enunciado, alternativas, disciplina, assunto, habilidade e dificuldade apenas em ambiente de curadoria autorizado.
5. Conferir contagem e gabarito com o documento oficial. A saída de qualquer modelo de IA é dado não confiável e não substitui a conferência.
6. Marcar a classificação como pendente até revisão humana.
7. Verificar separadamente os direitos de armazenar, transformar, exibir e redistribuir enunciados, imagens, textos-base e alternativas.
8. Publicar ou usar questões somente quando a permissão aplicável estiver documentada e a revisão estiver concluída.

## Registro normalizado
- examId, number, sourcePage, subject, topic, skill, difficulty
- options e statement: somente se houver base para armazenar e reutilizar o conteúdo
- answer, answerSource, sourceReference, verifiedAt
- reviewStatus: pending_review, reviewed, rejected
- rightsStatus, rightsEvidence, processingModel, processedAt

## Prova-piloto catalogada
ETEC Vestibulinho 1º semestre de 2026, exame em 30/11/2025. O caderno fornecido informa 50 questões e identifica a prova como 1º semestre de 2026. O gabarito oficial fornecido registra as 50 alternativas e os critérios C1–C5. Os arquivos continuam sendo fontes de curadoria; o catálogo público mostra somente metadados.

**Estado real:** catálogo e gabarito transcritos; nenhuma classificação pedagógica foi executada por IA; revisão humana e verificação de direitos seguem pendentes. A extração textual disponível nos arquivos não significa que um modelo de IA tenha processado a prova.

## Provedor de IA: bloqueio de conformidade
A LAYLA é direcionada a estudantes e pode ser acessada por menores de 18 anos. Os termos adicionais atuais do Gemini API (vigentes desde 23/03/2026) dizem que o usuário da API deve ter 18 anos ou mais e vedam o uso dos serviços como parte de aplicações direcionadas a, ou provavelmente acessadas por, menores de 18 anos. Portanto, **não integrar Gemini API à LAYLA nem enviar os PDFs a esse serviço** enquanto essa restrição permanecer aplicável. A chave já existente não deve ser adicionada ao GitHub, frontend ou Cloudflare.

A próxima seleção de provedor precisa de uma revisão documentada dos termos que cubra explicitamente: desenvolvedor menor de idade, aplicação educacional dirigida a adolescentes, tratamento de documentos, uso de dados para treinamento/revisão humana, localização, retenção e limites gratuitos. Não presumir que outro produto ou plano do mesmo fornecedor tenha termos diferentes.

## Segurança e custo
- Não cadastrar cartão, ativar faturamento ou aceitar teste que possa converter em plano pago.
- Usar somente serviços cuja gratuidade e requisitos de cadastro sejam confirmados antes da ativação.
- Definir limites de tamanho, páginas, chamadas e concorrência; pausar ao atingir cota, sem fallback pago.
- Não enviar dados pessoais de candidatos; usar apenas documentos públicos e material permitido.
- Não disponibilizar PDFs originais publicamente.
- Segredos, quando houver provedor compatível e autorizado, ficam somente em secret do backend.
