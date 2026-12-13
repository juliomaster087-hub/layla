/**
 * Gabaritos oficiais dos cinco PDFs recebidos para o piloto da LAYLA.
 * O texto integral das questões permanece no caderno oficial, aberto pela fonte.
 */
const letters = (value) => value.trim().split(/\s+/);
const make = (exam, version, subjectByRange, keys, sourceUrl) => keys.map((key, index) => {
  const number = index + 1;
  const subject = subjectByRange(number);
  const annulled = key === "X";
  return {
    id: `${exam.toLowerCase()}-2026-1-${version}-q${String(number).padStart(2,"0")}`,
    exam, version, sourceQuestionNumber: number, subject,
    topic: "Questão oficial — classificação pedagógica pendente",
    statement: "Consulte a questão no caderno oficial e marque abaixo a alternativa escolhida.",
    options: ["A","B","C","D","E"].map((letter) => ({id:letter.toLowerCase(),text:`Alternativa ${letter}`})),
    correctOptionId: annulled ? null : key.toLowerCase(),
    annulled,
    explanation: annulled ? "Questão anulada no gabarito final oficial." : "Conferência realizada com o gabarito final oficial.",
    sourceUrl
  };
});
const etecKey = letters("D C D E A E E D D E C D A D A B C A E C D E A C E E A E B D A E B A A D C E C E B C B C B C D D C E");
const ifspType1 = letters("C C E E B E B D A B A A C D D C D E A B E A B D C C X D C C");
const ifspType2 = letters("C D E A B E A B D C C X D C C C C E E B E B D A B A A C D D");
export const officialExamBank = [
  ...make("ETEC","1S26",(n)=>"Conhecimentos gerais",etecKey,"https://bkpsitecpsnew.blob.core.windows.net/uploadsitecps/sites/1/2025/12/A-CADERNO-VESTIBULINHO-1-SEM2026.pdf"),
  ...make("IF","TIPO1",(n)=>n<=15?"Língua Portuguesa":"Matemática",ifspType1,"https://concurso30.fundacaocefetminas.org.br/documentos/CadernodeProvaTIPO1Integrado122639008142733807990.pdf"),
  ...make("IF","TIPO2",(n)=>n<=15?"Matemática":"Língua Portuguesa",ifspType2,"https://concurso30.fundacaocefetminas.org.br/documentos/CadernodeProvaTIPO2Integrado122639008143044863492.pdf")
];
