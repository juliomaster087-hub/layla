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


## Fontes oficiais localizadas — catálogo inicial

Pesquisa inicial realizada em 12/12/2026. Os registros também estão em `src/data/source-catalog.js`.

| Trilha | Ano/edição | Fonte oficial |
|---|---|---|
| ETEC | 2025.1 | https://vestibulinho.etec.sp.gov.br/provas-gabaritos/2025-1sem.asp?m=1 |
| ETEC | 2025.2 | https://vestibulinho.etec.sp.gov.br/wp-content/uploads/2025/07/VESTIBULINHO.pdf |
| ETEC | 2024.1 | https://vestibulinho.etec.sp.gov.br/provas-gabaritos/2024-1sem.asp |
| ETEC | 2024.2 | https://vestibulinho.etec.sp.gov.br/provas-gabaritos/2024-2sem.asp |
| ETEC | 2023 | https://vestibulinho.etec.sp.gov.br/provas-gabaritos/detalhe.asp?q=2023 |
| IFSP | 2025.1 | https://processoseletivo.ifsp.edu.br/cursos-tecnicos-2025-1/ |
| IFSP | 2025.2 | https://www.ifsp.edu.br/processos-seletivos/90-processos-seletivos/467-processo-seletivo-cursos-tecnicos |
| IFSP | 2024.1 | https://processoseletivo.ifsp.edu.br/cursos-tecnicos-2024-1/ |
| IFSP | 2023.1 integrado | https://processoseletivo.ifsp.edu.br/tecnico-integrado-2023-1/todos-documentos/ |
| ENEM | 2025 | https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos/2025 |
| ENEM | 2024 | https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos/2024 |
| ENEM | 2023 | https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos/2023 |

### Limites desta primeira coleta

- São referências oficiais catalogadas, não arquivos baixados e armazenados no repositório.
- No IFSP, os processos de 2023/2024/2025 possuem páginas de documentos; a identificação de cada caderno e gabarito deve ser confirmada individualmente.
- No ENEM, há diferentes dias, cores, aplicações e versões acessíveis; cada combinação deve ser registrada separadamente antes de processar.
- Para a ETEC, há edições semestrais e modalidades distintas; o acervo deve priorizar o vestibulinho regular de Ensino Técnico e evitar misturar vagas remanescentes e especializações.
- Nenhum conteúdo foi marcado como autorizado para redistribuição. O catálogo serve para rastrear a origem e organizar a análise, não para presumir licença.
- O arquivo original de cada prova deve ser obtido de sua página oficial e mantido em armazenamento privado, se e quando houver base para isso.

### Próxima sequência de curadoria

1. Resolver links diretos de cada caderno e gabarito e conferir se correspondem à edição correta.
2. Registrar metadados por caderno (tipo/cor, dia, aplicação, idioma/acessibilidade, número de questões e páginas).
3. Conferir os gabaritos oficiais, incluindo retificações e anulações.
4. Verificar direitos e condições de uso antes de extrair ou republicar enunciados, imagens e textos-base.
5. Processar apenas documentos e dados cujo tratamento esteja autorizado; manter revisão humana pendente até validação.


## Conferência individual de documentos — atualização de 12/12/2026

Foram resolvidos e conferidos links individuais de cadernos e gabaritos oficiais da ETEC:

| Edição | Caderno | Gabarito | Conferência |
|---|---|---|---|
| ETEC 1º sem./2025 | https://fatweb.s3.amazonaws.com/vestibulinhoetec/gabarito/20251468190/Prova.pdf | https://fatweb.s3.amazonaws.com/vestibulinhoetec/gabarito/20251468190/Gabarito.pdf | PDF oficial aberto; 24 páginas e 50 questões |
| ETEC 2º sem./2024 | https://fatweb.s3.amazonaws.com/vestibulinhoetec/gabarito/20242918930/Prova.pdf | https://fatweb.s3.amazonaws.com/vestibulinhoetec/gabarito/20242918930/Gabarito-retificado.pdf | PDF oficial aberto; gabarito retificado |
| ETEC 1º sem./2024 | https://fatweb.s3.amazonaws.com/vestibulinhoetec/gabarito/202423718/Prova.pdf | https://fatweb.s3.amazonaws.com/vestibulinhoetec/gabarito/202423718/Gabarito.pdf | PDFs oficiais abertos; 24 páginas |
| ETEC 2º sem./2023 | https://fatweb.s3.amazonaws.com/vestibulinhoetec/gabarito/202323718/Prova.pdf | https://fatweb.s3.amazonaws.com/vestibulinhoetec/gabarito/202323718/Gabarito.pdf | PDFs oficiais abertos; 24 páginas |
| ETEC 1º sem./2023 | https://fatweb.s3.amazonaws.com/vestibulinhoetec/gabarito/202311698/Prova.pdf | https://fatweb.s3.amazonaws.com/vestibulinhoetec/gabarito/202311698/Gabarito.pdf | PDFs oficiais abertos; 24 páginas |

Fontes IFSP identificadas:
- 2023/1 integrado: página oficial lista Prova A (manhã), Prova B (tarde) e respectivos gabaritos finais. Os quatro PDFs foram abertos e identificados:
  - Prova A: https://processoseletivo.ifsp.edu.br/media/public/q/qg2gziqi0vpk4k8i1byzal6k/s2/s2xkoara2al1j67cqtc0w73e.pdf
  - Gabarito A: https://processoseletivo.ifsp.edu.br/media/public/q/qg2gziqi0vpk4k8i1byzal6k/53/535oi0mhk0846ow08oz4jj673.pdf
  - Prova B: https://processoseletivo.ifsp.edu.br/media/public/q/qg2gziqi0vpk4k8i1byzal6k/by/by81chc5656nrcaousdrqrvwe.pdf
  - Gabarito B: https://processoseletivo.ifsp.edu.br/media/public/q/qg2gziqi0vpk4k8i1byzal6k/ae/aenc5okfizwqbdzlhhnqezq19.pdf
- 2024/1: arquivo oficial de documentos lista Prova A (manhã), Prova B (tarde) e gabaritos finais.
- 2025/1: arquivo oficial de documentos do processo foi localizado; cadernos e gabaritos precisam ser individualmente capturados na próxima revisão.

ENEM:
- Páginas oficiais de 2023, 2024 e 2025 confirmam cadernos e gabaritos separados por dia, cor, aplicação regular, reaplicação/PPL e versões acessíveis. O catálogo mantém as páginas oficiais por ano como índice; ainda não foram registrados todos os links de cada caderno.
- 2025: https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos/2025
- 2024: https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos/2024
- 2023: https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos/2023

### O que estes estados significam

"Link oficial conferido" significa que o documento foi aberto ou localizado na página oficial. Não significa que o arquivo foi baixado para o repositório, extraído, classificado ou autorizado para redistribuição. Direitos de reprodução continuam como `not_verified`.
