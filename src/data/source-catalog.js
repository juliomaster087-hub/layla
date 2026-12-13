/**
 * Catálogo inicial de fontes oficiais de provas anteriores.
 * Registra referências e status de curadoria; não republica PDFs nem questões.
 * A existência de uma página oficial não constitui licença de redistribuição.
 */
export const officialExamSources = [
  {
    id:"etec-2027-1", track:"ETEC", institution:"Centro Paula Souza", year:2027,
    edition:"1º semestre — Ensino Técnico", applicationDate:"2026-12-06",
    sourceUrl:"https://vestibulinho.etec.sp.gov.br/provas-gabaritos/2027-1sem.asp?m=1",
    examUrl:"https://fatweb.s3.amazonaws.com/vestibulinhoetec/gabarito/20271466028/A-CADERNO-VESTIBULINHO-1SEM2027.pdf",
    answerKeyUrl:"https://fatweb.s3.amazonaws.com/vestibulinhoetec/gabarito/20271466028/A-GABARITO-VESTIBULINHO-1SEM2027.pdf",
    sourceStatus:"official_files_verified", assetsStatus:"official_booklet_and_key_links_verified_50_questions_24_pages",
    rightsStatus:"authorized_scope_user_confirmed"
  },
  {
    id:"ifsp-2027-1", track:"IFSP", institution:"Instituto Federal de São Paulo", year:2027,
    edition:"1º semestre — cursos técnicos integrados", applicationDate:"2026-11-22",
    sourceUrl:"https://processoseletivo.ifsp.edu.br/cursos-tecnicos-2027-1/todos-documentos/",
    examUrl:"https://processoseletivo.ifsp.edu.br/media/public/b/b8a5zzas16ucrbkctvezipuba/ar/are32436kngdi1huzvr3tak76.pdf",
    answerKeyUrl:"https://processoseletivo.ifsp.edu.br/media/public/b/b8a5zzas16ucrbkctvezipuba/ap/apgxaboci23gaz65y2el11fzc.pdf",
    sourceStatus:"official_files_verified", assetsStatus:"official_booklet_and_final_key_verified_30_questions_14_pages",
    rightsStatus:"authorized_scope_user_confirmed"
  },

  { id:"etec-2025-1", track:"ETEC", institution:"Centro Paula Souza", year:2025, edition:"1º semestre — Ensino Técnico", sourceUrl:"https://vestibulinho.etec.sp.gov.br/provas-gabaritos/detalhe.asp?q=2025", examUrl:"https://fatweb.s3.amazonaws.com/vestibulinhoetec/gabarito/20251468190/Prova.pdf", answerKeyUrl:"https://fatweb.s3.amazonaws.com/vestibulinhoetec/gabarito/20251468190/Gabarito.pdf", sourceStatus:"official_files_verified", assetsStatus:"exam_and_key_links_verified_50_questions_24_pages", rightsStatus:"authorized_scope_user_confirmed" },
  { id:"etec-2025-2", track:"ETEC", institution:"Centro Paula Souza", year:2025, edition:"2º semestre — Ensino Técnico", sourceUrl:"https://vestibulinho.etec.sp.gov.br/provas-gabaritos/detalhe.asp?q=2025", examUrl:"https://vestibulinho.etec.sp.gov.br/wp-content/uploads/2025/07/VESTIBULINHO.pdf", answerKeyUrl:"https://vestibulinho.etec.sp.gov.br/wp-content/uploads/2025/07/VESTIBULINHO-GABARITO-OFICIAL-edita.pdf", sourceStatus:"official_files_found", assetsStatus:"exam_and_key_links_found", rightsStatus:"authorized_scope_user_confirmed" },
  { id:"etec-2024-1", track:"ETEC", institution:"Centro Paula Souza", year:2024, edition:"1º semestre — Ensino Técnico", sourceUrl:"https://vestibulinho.etec.sp.gov.br/provas-gabaritos/detalhe.asp?q=2024", examUrl:"https://fatweb.s3.amazonaws.com/vestibulinhoetec/gabarito/202423718/Prova.pdf", answerKeyUrl:"https://fatweb.s3.amazonaws.com/vestibulinhoetec/gabarito/202423718/Gabarito.pdf", sourceStatus:"official_files_verified", assetsStatus:"exam_and_key_links_verified_24_pages", rightsStatus:"authorized_scope_user_confirmed" },
  { id:"etec-2024-2", track:"ETEC", institution:"Centro Paula Souza", year:2024, edition:"2º semestre — Ensino Técnico", sourceUrl:"https://vestibulinho.etec.sp.gov.br/provas-gabaritos/detalhe.asp?q=2024", examUrl:"https://fatweb.s3.amazonaws.com/vestibulinhoetec/gabarito/20242918930/Prova.pdf", answerKeyUrl:"https://fatweb.s3.amazonaws.com/vestibulinhoetec/gabarito/20242918930/Gabarito-retificado.pdf", sourceStatus:"official_files_verified", assetsStatus:"exam_and_corrected_key_links_verified_24_pages", rightsStatus:"authorized_scope_user_confirmed" },
  { id:"etec-2023-1", track:"ETEC", institution:"Centro Paula Souza", year:2023, edition:"1º semestre — Ensino Técnico", sourceUrl:"https://vestibulinho.etec.sp.gov.br/provas-gabaritos/detalhe.asp?q=2023", examUrl:"https://fatweb.s3.amazonaws.com/vestibulinhoetec/gabarito/202311698/Prova.pdf", answerKeyUrl:"https://fatweb.s3.amazonaws.com/vestibulinhoetec/gabarito/202311698/Gabarito.pdf", sourceStatus:"official_files_verified", assetsStatus:"exam_and_key_links_verified_24_pages", rightsStatus:"authorized_scope_user_confirmed" },
  { id:"etec-2023-2", track:"ETEC", institution:"Centro Paula Souza", year:2023, edition:"2º semestre — Ensino Técnico", sourceUrl:"https://vestibulinho.etec.sp.gov.br/provas-gabaritos/detalhe.asp?q=2023", examUrl:"https://fatweb.s3.amazonaws.com/vestibulinhoetec/gabarito/202323718/Prova.pdf", answerKeyUrl:"https://fatweb.s3.amazonaws.com/vestibulinhoetec/gabarito/202323718/Gabarito.pdf", sourceStatus:"official_files_verified", assetsStatus:"exam_and_key_links_verified_24_pages", rightsStatus:"authorized_scope_user_confirmed" },

  { id:"ifsp-2025-1", track:"IFSP", institution:"Instituto Federal de São Paulo", year:2025, edition:"1º semestre — integrado, concomitante e subsequente", sourceUrl:"https://processoseletivo.ifsp.edu.br/cursos-tecnicos-2025-1/todos-documentos/", answerKeyAUrl:"https://processoseletivo.ifsp.edu.br/media/public/8/8qgf9tz1lbiv2axxso73djdss/9q/9q0ijty2sm074vi52c4fm9x5v.pdf", answerKeyBUrl:"https://processoseletivo.ifsp.edu.br/media/public/8/8qgf9tz1lbiv2axxso73djdss/1o/1oc87bmngzeohlirpaw7ubne4.pdf", sourceStatus:"official_final_keys_verified", assetsStatus:"final_answer_keys_A_B_direct_links_verified_exam_PDF_links_pending", rightsStatus:"authorized_scope_user_confirmed" },
  { id:"ifsp-2025-2", track:"IFSP", institution:"Instituto Federal de São Paulo", year:2025, edition:"2º semestre — concomitante/subsequente", sourceUrl:"https://www.ifsp.edu.br/processos-seletivos/90-processos-seletivos/467-processo-seletivo-cursos-tecnicos", sourceStatus:"official_portal_found", assetsStatus:"specific_documents_to_identify", rightsStatus:"authorized_scope_user_confirmed" },
  { id:"ifsp-2024-1", track:"IFSP", institution:"Instituto Federal de São Paulo", year:2024, edition:"1º semestre — integrado, concomitante e subsequente", sourceUrl:"https://processoseletivo.ifsp.edu.br/cursos-tecnicos-2024-1/todos-documentos/", answerKeyAUrl:"https://processoseletivo.ifsp.edu.br/media/public/b/bwjctxb8f3ngkl7ybi9f94db/96/96i12dn3fnbnrn4z5rmrb4as.pdf", answerKeyBUrl:"https://processoseletivo.ifsp.edu.br/media/public/b/bwjctxb8f3ngkl7ybi9f94db/cr/cro9pran3muc3gwj2530fir6s.pdf", sourceStatus:"official_final_keys_verified", assetsStatus:"final_answer_keys_A_B_direct_links_verified_exam_PDF_links_pending", rightsStatus:"authorized_scope_user_confirmed" },
  { id:"ifsp-2023-1", track:"IFSP", institution:"Instituto Federal de São Paulo", year:2023, edition:"1º semestre — integrado", sourceUrl:"https://processoseletivo.ifsp.edu.br/tecnico-integrado-2023-1/todos-documentos/", examAUrl:"https://processoseletivo.ifsp.edu.br/media/public/q/qg2gziqi0vpk4k8i1byzal6k/s2/s2xkoara2al1j67cqtc0w73e.pdf", examBUrl:"https://processoseletivo.ifsp.edu.br/media/public/q/qg2gziqi0vpk4k8i1byzal6k/by/by81chc5656nrcaousdrqrvwe.pdf", answerKeyAUrl:"https://processoseletivo.ifsp.edu.br/media/public/q/qg2gziqi0vpk4k8i1byzal6k/53/535oi0mhk0846ow08oz4jj673.pdf", answerKeyBUrl:"https://processoseletivo.ifsp.edu.br/media/public/q/qg2gziqi0vpk4k8i1byzal6k/ae/aenc5okfizwqbdzlhhnqezq19.pdf", sourceStatus:"official_files_verified", assetsStatus:"two_exam_versions_and_final_keys_verified", rightsStatus:"authorized_scope_user_confirmed" },

  { id:"enem-2025", track:"ENEM", institution:"Inep", year:2025, edition:"Aplicação regular", sourceUrl:"https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos/2025", sourceStatus:"official_page_found", assetsStatus:"multiple_booklets_and_keys_listed", rightsStatus:"authorized_scope_user_confirmed" },
  { id:"enem-2024", track:"ENEM", institution:"Inep", year:2024, edition:"Aplicação regular", sourceUrl:"https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos/2024", sourceStatus:"official_archive_year_found", assetsStatus:"individual_files_to_verify", rightsStatus:"authorized_scope_user_confirmed" },
  { id:"enem-2023", track:"ENEM", institution:"Inep", year:2023, edition:"Aplicação regular", sourceUrl:"https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos/2023", sourceStatus:"official_archive_year_found", assetsStatus:"individual_files_to_verify", rightsStatus:"authorized_scope_user_confirmed" },

  {
    id:"etec-2026-1", track:"ETEC", institution:"Centro Paula Souza", year:2026,
    edition:"1º semestre — Ensino Técnico", applicationDate:"2025-11-30",
    sourceUrl:"https://vestibulinho.etec.sp.gov.br/provas-gabaritos/2026-1sem.asp?m=1",
    examUrl:"https://fatweb.s3.amazonaws.com/vestibulinhoetec/gabarito/20261176943/A-CADERNO-VESTIBULINHO-1SEM2026.pdf",
    answerKeyUrl:"https://fatweb.s3.amazonaws.com/vestibulinhoetec/gabarito/20261176943/A-GABARITO-VESTIBULINHO-1SEM2026.pdf",
    sourceStatus:"official_files_verified", assetsStatus:"official_booklet_and_key_verified_50_questions_24_pages",
    rightsStatus:"authorized_scope_user_confirmed"
  },
  {
    id:"ifsp-2026-1", track:"IFSP", institution:"Instituto Federal de São Paulo", year:2026,
    edition:"1º semestre — cursos técnicos integrados", applicationDate:"2025-11-30",
    sourceUrl:"https://ifsp.edu.br/institucional/90-processos-seletivos/467-cursos-tecnicos",
    examAUrl:"https://concurso30.fundacaocefetminas.org.br/documentos/CadernodeProvaTIPO1Integrado122639008142733807990.pdf",
    examBUrl:"https://concurso30.fundacaocefetminas.org.br/documentos/CadernodeProvaTIPO2Integrado122639008143044863492.pdf",
    sourceStatus:"official_exam_files_verified", assetsStatus:"integrated_type_1_type_2_exam_links_verified; final_key_link_requires_separate_check",
    rightsStatus:"authorized_scope_user_confirmed"
  },
  {
    id:"enem-2026", track:"ENEM", institution:"Inep", year:2026,
    edition:"Aplicação regular — 1º e 2º dias",
    sourceUrl:"https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos/2026",
    sourceStatus:"official_exam_and_answer_key_page_verified",
    assetsStatus:"official_booklets_and_keys_listed_by_day_and_color",
    rightsStatus:"authorized_scope_user_confirmed"
  },
  ...[2022,2021,2020,2019,2018,2017].map((year)=>({
    id:`enem-${year}`, track:"ENEM", institution:"Inep", year,
    edition:"Aplicação regular",
    sourceUrl:"https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos/",
    sourceStatus:"official_archive_year_listed",
    assetsStatus:"individual_exam_booklets_and_keys_to_register",
    rightsStatus:"authorized_scope_user_confirmed"
  }))

];

export function listOfficialExamSources({ track, year } = {}) {
  return officialExamSources.filter((item) =>
    (!track || item.track === track) && (!year || item.year === year)
  );
}
