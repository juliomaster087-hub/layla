# Ingestão e análise de provas

## Objetivo
Receber provas em PDF, preservar a origem, extrair dados com rastreabilidade, analisar questões com Gemini e exigir revisão antes de qualquer publicação ou uso em simulados.

## Fluxo proposto
1. Registrar metadados da edição e os arquivos originais em armazenamento privado.
2. Extrair texto e páginas/imagens quando necessário (OCR para digitalizações).
3. Separar as questões e alternativas, preservando página e número de origem.
4. Enviar ao Gemini apenas os documentos necessários, com instruções para devolver JSON estruturado. A saída da IA é dado não confiável.
5. Validar esquema, contagem, alternativas e correspondência com o gabarito oficial.
6. Marcar disciplina, assunto, habilidade e dificuldade como pendentes de revisão humana.
7. Registrar status de direitos de uso. Não republicar enunciados, imagens, textos-base ou alternativas sem verificar autorização/licença.
8. Publicar/usar apenas registros aprovados e permitidos.

## Registro normalizado de questão
- `examId`, `number`, `sourcePage`, `subject`, `topic`, `skill`, `difficulty`
- `options` (conteúdo apenas se houver direito de armazená-lo/reutilizá-lo)
- `answer` (conferida com gabarito oficial)
- `sourceReference`, `processingModel`, `processedAt`
- `reviewStatus`: `pending_review`, `reviewed`, `rejected`

## Prova-piloto catalogada
ETEC Vestibulinho 1º semestre de 2026, aplicação em 30/11/2025. Os PDFs enviados têm 24 páginas de caderno e 1 página de gabarito. Foram registrados os 50 números e alternativas do gabarito, além dos critérios C1–C5.

**Estado real:** catálogo e gabarito registrados; o Gemini ainda não processou os PDFs; classificação pedagógica e revisão humana estão pendentes; direitos de reprodução não foram verificados. Não confundir extração textual do arquivo com processamento pelo Gemini.

## Segurança e custo
- Chave Gemini somente em secret de backend, nunca no navegador ou Git.
- Sem enviar dados pessoais de candidatos; usar apenas documentos públicos e material permitido.
- Limitar tamanho, páginas, chamadas e orçamento/cota; pausar ao atingir limite, sem fallback pago automático.
- Não usar armazenamento público para PDFs originais.
- Antes de escolher armazenamento e banco de dados, confirmar que o plano necessário pode ser usado sem cartão/cobrança e avaliar limites atuais.
