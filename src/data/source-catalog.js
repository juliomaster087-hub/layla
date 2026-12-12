/**
 * Catálogo inicial de fontes oficiais de provas anteriores.
 * Registra referências e status de curadoria; não republica PDFs nem questões.
 * A existência de uma página oficial não constitui licença de redistribuição.
 */
export const officialExamSources = [
  { id:"etec-2025-1", track:"ETEC", institution:"Centro Paula Souza", year:2025, edition:"1º semestre", sourceUrl:"https://vestibulinho.etec.sp.gov.br/provas-gabaritos/2025-1sem.asp?m=1", sourceStatus:"official_page_found", assetsStatus:"links_to_verify", rightsStatus:"not_verified" },
  { id:"etec-2025-2", track:"ETEC", institution:"Centro Paula Souza", year:2025, edition:"2º semestre", sourceUrl:"https://vestibulinho.etec.sp.gov.br/wp-content/uploads/2025/07/VESTIBULINHO.pdf", answerKeyUrl:"https://vestibulinho.etec.sp.gov.br/wp-content/uploads/2025/07/VESTIBULINHO-GABARITO-OFICIAL-edita.pdf", sourceStatus:"official_files_found", assetsStatus:"proof_and_key_found", rightsStatus:"not_verified" },
  { id:"etec-2024-1", track:"ETEC", institution:"Centro Paula Souza", year:2024, edition:"1º semestre", sourceUrl:"https://vestibulinho.etec.sp.gov.br/provas-gabaritos/2024-1sem.asp", sourceStatus:"official_page_found", assetsStatus:"links_to_verify", rightsStatus:"not_verified" },
  { id:"etec-2024-2", track:"ETEC", institution:"Centro Paula Souza", year:2024, edition:"2º semestre", sourceUrl:"https://vestibulinho.etec.sp.gov.br/provas-gabaritos/2024-2sem.asp", sourceStatus:"official_page_found", assetsStatus:"links_to_verify", rightsStatus:"not_verified" },
  { id:"etec-2023", track:"ETEC", institution:"Centro Paula Souza", year:2023, edition:"1º e 2º semestres", sourceUrl:"https://vestibulinho.etec.sp.gov.br/provas-gabaritos/detalhe.asp?q=2023", sourceStatus:"official_page_found", assetsStatus:"links_to_verify", rightsStatus:"not_verified" },

  { id:"ifsp-2025-1", track:"IFSP", institution:"Instituto Federal de São Paulo", year:2025, edition:"1º semestre — integrado, concomitante e subsequente", sourceUrl:"https://processoseletivo.ifsp.edu.br/cursos-tecnicos-2025-1/", sourceStatus:"official_process_found", assetsStatus:"proofs_and_keys_listed_on_institutional_portal", rightsStatus:"not_verified" },
  { id:"ifsp-2025-2", track:"IFSP", institution:"Instituto Federal de São Paulo", year:2025, edition:"2º semestre — concomitante/subsequente", sourceUrl:"https://www.ifsp.edu.br/processos-seletivos/90-processos-seletivos/467-processo-seletivo-cursos-tecnicos", sourceStatus:"official_portal_found", assetsStatus:"specific_documents_to_identify", rightsStatus:"not_verified" },
  { id:"ifsp-2024-1", track:"IFSP", institution:"Instituto Federal de São Paulo", year:2024, edition:"1º semestre — integrado, concomitante e subsequente", sourceUrl:"https://processoseletivo.ifsp.edu.br/cursos-tecnicos-2024-1/", sourceStatus:"official_process_found", assetsStatus:"proofs_and_keys_listed_on_institutional_portal", rightsStatus:"not_verified" },
  { id:"ifsp-2023-1", track:"IFSP", institution:"Instituto Federal de São Paulo", year:2023, edition:"1º semestre — integrado", sourceUrl:"https://processoseletivo.ifsp.edu.br/tecnico-integrado-2023-1/todos-documentos/", sourceStatus:"official_process_found", assetsStatus:"proofs_and_final_keys_found", rightsStatus:"not_verified" },

  { id:"enem-2025", track:"ENEM", institution:"Inep", year:2025, edition:"Aplicação regular", sourceUrl:"https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos/2025", sourceStatus:"official_page_found", assetsStatus:"multiple_booklets_and_keys_listed", rightsStatus:"not_verified" },
  { id:"enem-2024", track:"ENEM", institution:"Inep", year:2024, edition:"Aplicação regular", sourceUrl:"https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos/2024", sourceStatus:"official_archive_year_found", assetsStatus:"individual_files_to_verify", rightsStatus:"not_verified" },
  { id:"enem-2023", track:"ENEM", institution:"Inep", year:2023, edition:"Aplicação regular", sourceUrl:"https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos/2023", sourceStatus:"official_archive_year_found", assetsStatus:"individual_files_to_verify", rightsStatus:"not_verified" }
];

export function listOfficialExamSources({ track, year } = {}) {
  return officialExamSources.filter((item) =>
    (!track || item.track === track) && (!year || item.year === year)
  );
}
