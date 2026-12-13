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

  { id:"etec-2025-1", track:"ETEC", institution:"Centro Paula Souza", year:2025, edition:"1º semestre — Ensino Técnico", sourceUrl:"https://vestibulinho.etec.sp.gov.br/provas-gabaritos/detalhe.asp?q=2025", examUrl:"https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/1/2024/12/A-CADERNO-VESTIBULINHO.pdf", answerKeyUrl:"https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/1/2024/12/A-GABARITO-VESTIBULINHO.pdf", sourceStatus:"official_files_verified", assetsStatus:"exam_and_key_links_verified_50_questions_24_pages", rightsStatus:"authorized_scope_user_confirmed" },
  { id:"etec-2025-2", track:"ETEC", institution:"Centro Paula Souza", year:2025, edition:"2º semestre — Ensino Técnico", sourceUrl:"https://vestibulinho.etec.sp.gov.br/provas-gabaritos/detalhe.asp?q=2025", examUrl:"https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/1/2025/07/vestibulinho-2025-2sem-prova.pdf", answerKeyUrl:"https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/1/2025/07/vestibulinho-2025-2sem-gabarito.pdf", sourceStatus:"official_files_found", assetsStatus:"exam_and_key_links_found", rightsStatus:"authorized_scope_user_confirmed" },
  { id:"etec-2024-1", track:"ETEC", institution:"Centro Paula Souza", year:2024, edition:"1º semestre — Ensino Técnico", sourceUrl:"https://vestibulinho.etec.sp.gov.br/provas-gabaritos/detalhe.asp?q=2024", examUrl:"https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/1/2023/12/A-VESTIBULINHO-1SEM24.pdf", answerKeyUrl:"https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/1/2023/12/A-GABARITO-VESTIBULINHO-1SEM24.pdf", sourceStatus:"official_files_verified", assetsStatus:"exam_and_key_links_verified_24_pages", rightsStatus:"authorized_scope_user_confirmed" },
  { id:"etec-2024-2", track:"ETEC", institution:"Centro Paula Souza", year:2024, edition:"2º semestre — Ensino Técnico", sourceUrl:"https://vestibulinho.etec.sp.gov.br/provas-gabaritos/detalhe.asp?q=2024", examUrl:"https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/1/2024/06/A-VESTIBULINHO-2%C2%A7-SEMESTRE-2024.pdf", answerKeyUrl:"https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/1/2024/06/GABARITO-RETIFICADO-VESTIBULINHO-2o-SEMESTRE-2024.pdf", sourceStatus:"official_files_verified", assetsStatus:"exam_and_corrected_key_links_verified_24_pages", rightsStatus:"authorized_scope_user_confirmed" },
  { id:"etec-2023-1", track:"ETEC", institution:"Centro Paula Souza", year:2023, edition:"1º semestre — Ensino Técnico", sourceUrl:"https://vestibulinho.etec.sp.gov.br/provas-gabaritos/detalhe.asp?q=2023", examUrl:"https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/1/2022/12/CADERNO-VESTIBULINHO-1SEM23.pdf", answerKeyUrl:"https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/1/2022/12/Gabarito-CADERNO-VESTIBULINHO-1SEM23.pdf", sourceStatus:"official_files_verified", assetsStatus:"exam_and_key_links_verified_24_pages", rightsStatus:"authorized_scope_user_confirmed" },
  { id:"etec-2023-2", track:"ETEC", institution:"Centro Paula Souza", year:2023, edition:"2º semestre — Ensino Técnico", sourceUrl:"https://vestibulinho.etec.sp.gov.br/provas-gabaritos/detalhe.asp?q=2023", examUrl:"https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/1/2023/06/CADERNO-VESTIBULINHO-2SEM2023.pdf", answerKeyUrl:"https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/1/2023/06/GABARITO-VESTIBULINHO-2SEM2023.pdf", sourceStatus:"official_files_verified", assetsStatus:"exam_and_key_links_verified_24_pages", rightsStatus:"authorized_scope_user_confirmed" },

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
    examUrl:"https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/1/2025/12/A-CADERNO-VESTIBULINHO-1-SEM2026.pdf",
    answerKeyUrl:"https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/1/2025/12/A-GABARITO-VESTIBULINHO-1SEM2026.pdf",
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


  {
    id:"etec-2026-2", track:"ETEC", institution:"Centro Paula Souza", year:2026,
    edition:"2º semestre — Ensino Técnico",
    sourceUrl:"https://www.cps.sp.gov.br/etec/vestibulinho/",
    examUrl:"https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/1/2026/06/CADERNO-VESTIBULINHO-ETEC-2SEM-2026.pdf",
    answerKeyUrl:"https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/1/2026/06/GABARITO-VESTIBULINHO-ETEC-2SEM-2026.pdf",
    sourceStatus:"official_files_verified", assetsStatus:"official_booklet_and_key_verified_50_questions_24_pages",
    rightsStatus:"authorized_scope_user_confirmed"
  },
  {
    id:"ifsp-2026-2", track:"IFSP", institution:"Instituto Federal de São Paulo", year:2026,
    edition:"2º semestre — concomitante/subsequente",
    sourceUrl:"https://www.ifsp.edu.br/pseja/90-processos-seletivos/467-cursos-tecnicos",
    examAUrl:"https://concurso2.fundacaocefetminas.org.br/documentos/IFSPConcomitanteSubsequente2026tipo1134639171364810465436.pdf",
    examBUrl:"https://concurso2.fundacaocefetminas.org.br/documentos/IFSPConcomitanteSubsequente2026tipo2134639171364989925432.pdf",
    answerKeyUrl:"https://concurso2.fundacaocefetminas.org.br/documentos/GabaritoFinal134639178074996504563.pdf",
    sourceStatus:"official_files_verified", assetsStatus:"two_booklet_versions_and_final_key_verified",
    rightsStatus:"authorized_scope_user_confirmed"
  },
  {
    id:"ifsp-2025-2", track:"IFSP", institution:"Instituto Federal de São Paulo", year:2025,
    edition:"2º semestre — concomitante/subsequente",
    sourceUrl:"https://www.ifsp.edu.br/pseja/90-processos-seletivos/467-cursos-tecnicos",
    examUrl:"https://processoseletivo.ifsp.edu.br/media/public/3/3tba1yya6etkqmknd8ci5c63j/8v/8v6rb1zo50bckckiau67s2cc8.pdf",
    answerKeyUrl:"https://processoseletivo.ifsp.edu.br/media/public/3/3tba1yya6etkqmknd8ci5c63j/43/433knn7fr0adims7t6xr2dz6w.pdf",
    sourceStatus:"official_files_verified", assetsStatus:"booklet_and_final_key_verified",
    rightsStatus:"authorized_scope_user_confirmed"
  },
  {
    id:"ifsp-2024-2", track:"IFSP", institution:"Instituto Federal de São Paulo", year:2024,
    edition:"2º semestre — concomitante/subsequente",
    sourceUrl:"https://processoseletivo.ifsp.edu.br/cursos-tecnicos-2024-2/todos-documentos/",
    examUrl:"https://processoseletivo.ifsp.edu.br/media/public/4/4j5iswtq76sepqvr3yk9034eh/tn/tnivok0pldlk4ub874bczun6.pdf",
    sourceStatus:"official_exam_file_verified", assetsStatus:"booklet_verified_key_not_linked",
    rightsStatus:"authorized_scope_user_confirmed"
  },
  {
    id:"ifsp-2023-2", track:"IFSP", institution:"Instituto Federal de São Paulo", year:2023,
    edition:"2º semestre — concomitante/subsequente",
    sourceUrl:"https://processoseletivo.ifsp.edu.br/cursos-tecnicos-2023-2/todos-documentos/",
    examUrl:"https://processoseletivo.ifsp.edu.br/media/public/4/4v6ik49trb8x8mq582v3njklh/ba/babd1fv35oqhr98psn1ecrkdt.pdf",
    sourceStatus:"official_exam_file_verified", assetsStatus:"booklet_verified_key_not_linked",
    rightsStatus:"authorized_scope_user_confirmed"
  },
  {
    id:"ifsp-2022-1-2", track:"IFSP", institution:"Instituto Federal de São Paulo", year:2022,
    edition:"1º e 2º semestres — integrado e concomitante/subsequente",
    sourceUrl:"https://www.ifsp.edu.br/pseja/90-processos-seletivos/467-cursos-tecnicos",
    examUrls:[
      "https://www.ifsp.edu.br/images/2022/ps2022.2/2022_2_Concomitante_Subsequente.pdf",
      "https://www.ifsp.edu.br/images/2022/ps2022.2/2022_1_Concomitante.pdf",
      "https://www.ifsp.edu.br/images/2022/ps2022.2/2022_1_Integrado_manha.pdf",
      "https://www.ifsp.edu.br/images/2022/ps2022.2/2022_1_Integrado_tarde.pdf"
    ],
    sourceStatus:"official_portal_links_verified", assetsStatus:"four_official_exam_files_listed; pdf_download_validation_pending",
    rightsStatus:"authorized_scope_user_confirmed"
  },
  {
    id:"ifsp-2020-2021", track:"IFSP", institution:"Instituto Federal de São Paulo", year:2021,
    edition:"Processos seletivos 2020–2021",
    sourceUrl:"https://www.ifsp.edu.br/pseja/90-processos-seletivos/467-cursos-tecnicos",
    sourceStatus:"official_portal_verified", assetsStatus:"no_exam_application_in_curriculum_analysis_period",
    rightsStatus:"not_applicable_no_exam_pdf"
  },


  {
    id:"etec-2022-2", track:"ETEC", institution:"Centro Paula Souza", year:2022,
    edition:"2º semestre — Ensino Técnico",
    sourceUrl:"https://www.cps.sp.gov.br/etec/vestibulinho/",
    examUrl:"https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/1/2022/07/prova_vestibulinho_2_sem_2022.pdf",
    answerKeyUrl:"https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/1/2022/07/gabarito_vestibulinho_2_sem_2022.pdf",
    sourceStatus:"official_files_verified", assetsStatus:"official_booklet_and_key_verified_24_pages",
    rightsStatus:"authorized_scope_user_confirmed"
  },
  {
    id:"etec-2020-1", track:"ETEC", institution:"Centro Paula Souza", year:2020,
    edition:"1º semestre — Ensino Técnico",
    sourceUrl:"https://www.cps.sp.gov.br/etec/vestibulinho/",
    examUrl:"https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/1/2019/12/caderno-prova-vestibulinho-1sem-2020.pdf",
    answerKeyUrl:"https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/1/2023/03/gab-vestibulinho-1o-sem-2020-retificado.pdf",
    sourceStatus:"official_files_verified", assetsStatus:"official_booklet_and_corrected_key_verified",
    rightsStatus:"authorized_scope_user_confirmed"
  },

];

export function listOfficialExamSources({ track, year } = {}) {
  return officialExamSources.filter((item) =>
    (!track || item.track === track) && (!year || item.year === year)
  );
}
