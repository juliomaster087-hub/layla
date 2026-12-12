# Central de Conhecimento LAYLA

## Objetivo

Manter um mapa pedagógico versionado para organizar os conteúdos que a plataforma poderá ensinar e revisar nas trilhas ENEM, ETEC e Institutos Federais.

## Estado desta primeira versão

- O mapa inicial está em `src/data/knowledge-base.js`.
- A consulta e filtragem ficam em `src/core/knowledge-base.js`.
- A interface permite selecionar a trilha, filtrar por disciplina e pesquisar assuntos.
- O conteúdo é uma referência pedagógica inicial, não um edital oficial, uma matriz completa ou uma promessa de incidência na prova.
- A interface não usa IA nem afirma que os tópicos foram extraídos automaticamente de PDFs oficiais.

## Regras de curadoria

1. Para ENEM, conferir a Matriz de Referência e os documentos oficiais vigentes.
2. Para ETEC, conferir o Manual do Candidato e o edital do Vestibulinho correspondente.
3. Para Institutos Federais, tratar cada instituição, campus, curso e edição como um processo seletivo próprio. Não presumir que exista um edital nacional único.
4. Registrar, para cada atualização, a instituição, processo, ano/edição, URL oficial, data de consulta e responsável pela conferência.
5. Separar conteúdo confirmado em documento oficial de conteúdo sugerido como base geral de revisão.
6. Não inferir frequência, peso ou probabilidade de cobrança sem análise documentada de provas e editais.
7. Provas disponíveis publicamente não são automaticamente livres para cópia. Verificar licença/autorização antes de armazenar ou redistribuir enunciados, textos, imagens ou provas integrais.
8. Quando a reprodução não estiver autorizada, guardar metadados e link para a fonte oficial, sem copiar o conteúdo protegido.

## Próximas evoluções

- Criar catálogo de editais e provas por instituição/ano.
- Importar PDFs apenas para análise interna quando os termos permitirem.
- Extrair metadados (disciplina, assunto, habilidade, ano e instituição) com revisão humana.
- Construir relações de pré-requisitos entre tópicos.
- Vincular aulas, exemplos, questões autorizadas e revisões aos tópicos.
- Registrar evidências de domínio do estudante para adaptar o plano de estudos.

## Formato recomendado para futuras fontes

Cada fonte deverá ter identificador, tipo, instituição, processo seletivo, campus (quando aplicável), curso, ano, URL oficial, data de consulta, condições de uso e estado de verificação de direitos.
