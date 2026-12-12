/**
 * Mapa pedagógico inicial da LAYLA.
 * Não é edital oficial nem matriz exaustiva. Conferir o edital vigente
 * de cada processo seletivo antes de transformar estes tópicos em trilhas.
 */
export const knowledgeBase = {
  ENEM: {
    label: "ENEM",
    description: "Competências e conteúdos organizados pelas áreas cobradas no exame.",
    sourceNote: "Mapa de referência pedagógica baseado nas áreas e competências do ENEM. A matriz oficial e o edital vigente devem prevalecer.",
    subjects: [
      { name: "Linguagens", topics: [
        ["Interpretação e compreensão textual","Identificar tema, tese, informações explícitas e implícitas e efeitos de sentido.","Leitura e interpretação","Alta"],
        ["Gêneros e funções da linguagem","Reconhecer finalidade, público, contexto e recursos de diferentes gêneros.","Leitura e análise linguística","Alta"],
        ["Variação linguística","Analisar variedades, registros, preconceito linguístico e adequação comunicativa.","Linguística","Média"],
        ["Literatura e artes","Relacionar obras, movimentos artísticos, contexto histórico e manifestações culturais.","Literatura e artes","Média"],
        ["Língua estrangeira","Interpretar textos em inglês ou espanhol usando contexto, cognatos e elementos verbais e visuais.","Leitura em língua estrangeira","Média"]
      ]},
      { name: "Matemática", topics: [
        ["Razão, proporção e porcentagem","Resolver situações com proporcionalidade, escalas, taxas e variações percentuais.","Matemática básica","Alta"],
        ["Funções e gráficos","Interpretar tabelas, gráficos e relações entre grandezas; estudar funções usuais.","Álgebra e funções","Alta"],
        ["Geometria plana e espacial","Calcular medidas, áreas, volumes e interpretar propriedades geométricas.","Geometria","Alta"],
        ["Estatística e probabilidade","Ler distribuições, medidas de tendência central e situações probabilísticas.","Dados e incerteza","Alta"],
        ["Matemática financeira","Analisar juros, descontos, aumentos e planejamento financeiro em contextos cotidianos.","Matemática aplicada","Média"]
      ]},
      { name: "Ciências da Natureza", topics: [
        ["Ecologia e meio ambiente","Analisar ecossistemas, ciclos, impactos ambientais e sustentabilidade.","Biologia","Alta"],
        ["Genética e evolução","Compreender hereditariedade, variabilidade e processos evolutivos.","Biologia","Média"],
        ["Energia e eletricidade","Interpretar transformações, consumo, circuitos e potência em situações reais.","Física","Alta"],
        ["Mecânica e fenômenos ondulatórios","Relacionar movimento, forças, energia, ondas e aplicações tecnológicas.","Física","Média"],
        ["Química e transformações","Estudar matéria, misturas, reações, estequiometria e química no cotidiano.","Química","Alta"]
      ]},
      { name: "Ciências Humanas", topics: [
        ["Brasil: sociedade e formação histórica","Relacionar processos históricos, cidadania, trabalho e desigualdades.","História","Alta"],
        ["Geografia e espaço geográfico","Analisar território, população, urbanização, globalização e cartografia.","Geografia","Alta"],
        ["Filosofia e ética","Interpretar ideias filosóficas, ética, política e conhecimento.","Filosofia","Média"],
        ["Sociologia e cidadania","Analisar cultura, relações sociais, poder, direitos e movimentos sociais.","Sociologia","Média"]
      ]},
      { name: "Redação", topics: [
        ["Texto dissertativo-argumentativo","Planejar tese, argumentos, repertório, coesão e proposta de intervenção conforme critérios oficiais.","Produção textual","Alta"]
      ]}
    ]
  },
  ETEC: {
    label: "ETEC",
    description: "Conteúdos escolares recorrentes em vestibulinhos, organizados para revisão.",
    sourceNote: "Mapa geral de estudo. O conteúdo, o formato e os pesos devem ser conferidos no Manual do Candidato e no edital do Vestibulinho ETEC vigente.",
    subjects: [
      { name: "Língua Portuguesa", topics: [
        ["Interpretação de textos","Identificar assunto, finalidade, informações, inferências e relações entre textos.","Leitura","Alta"],
        ["Gêneros textuais e linguagem","Reconhecer características, interlocutores, linguagem verbal e não verbal.","Leitura e comunicação","Alta"],
        ["Gramática em contexto","Revisar classes de palavras, concordância, regência, pontuação e ortografia aplicadas ao texto.","Análise linguística","Média"]
      ]},
      { name: "Matemática", topics: [
        ["Operações e números racionais","Resolver problemas com inteiros, frações, decimais, potências e raízes.","Aritmética","Alta"],
        ["Razão, proporção e porcentagem","Resolver escalas, regra de três, taxas e situações percentuais.","Aritmética aplicada","Alta"],
        ["Álgebra e equações","Traduzir problemas em expressões, equações e sistemas simples.","Álgebra","Alta"],
        ["Geometria e medidas","Trabalhar perímetro, área, volume, ângulos e unidades de medida.","Geometria","Alta"],
        ["Estatística e gráficos","Ler tabelas, gráficos e calcular médias em situações contextualizadas.","Tratamento da informação","Média"]
      ]},
      { name: "Ciências", topics: [
        ["Seres vivos e corpo humano","Revisar organização dos seres vivos, sistemas do corpo e saúde em abordagem científica.","Biologia","Média"],
        ["Ecologia e sustentabilidade","Compreender cadeias alimentares, relações ecológicas e impactos ambientais.","Biologia","Alta"],
        ["Matéria e energia","Estudar propriedades da matéria, misturas, transformações e formas de energia.","Química e Física","Média"]
      ]},
      { name: "História e Geografia", topics: [
        ["História do Brasil","Revisar colonização, escravidão, Império, República e transformações sociais.","História","Média"],
        ["História geral e contemporânea","Relacionar processos históricos, industrialização, conflitos e mundo contemporâneo.","História","Média"],
        ["Geografia física e humana","Estudar clima, relevo, população, urbanização, economia e meio ambiente.","Geografia","Alta"],
        ["Cartografia e leitura espacial","Interpretar mapas, escalas, legendas, coordenadas e gráficos geográficos.","Geografia","Média"]
      ]}
    ]
  },
  IF: {
    label: "Institutos Federais",
    description: "Base comum de revisão para processos seletivos de cursos técnicos integrados.",
    sourceNote: "Os Institutos Federais possuem editais próprios por instituição, campus, curso e ano. Este mapa é apenas uma base comum e deve ser ajustado ao edital escolhido.",
    subjects: [
      { name: "Língua Portuguesa", topics: [
        ["Interpretação e compreensão textual","Analisar tema, finalidade, inferências, organização e efeitos de sentido.","Leitura","Alta"],
        ["Gêneros e recursos linguísticos","Reconhecer gêneros, figuras de linguagem, coesão, coerência e variação linguística.","Análise linguística","Média"],
        ["Gramática e convenções da escrita","Revisar classes gramaticais, sintaxe, concordância, pontuação e ortografia.","Gramática","Média"]
      ]},
      { name: "Matemática", topics: [
        ["Aritmética, frações e decimais","Resolver operações, divisibilidade, múltiplos, frações e problemas numéricos.","Aritmética","Alta"],
        ["Razão, proporção e porcentagem","Resolver proporcionalidade, regra de três, escalas e porcentagens.","Aritmética aplicada","Alta"],
        ["Álgebra e equações","Trabalhar expressões, produtos notáveis, fatoração e equações.","Álgebra","Alta"],
        ["Geometria","Resolver problemas de figuras planas, sólidos, ângulos, perímetro e área.","Geometria","Alta"],
        ["Estatística e probabilidade","Interpretar dados, tabelas, gráficos, médias e eventos simples.","Dados e probabilidade","Média"]
      ]},
      { name: "Ciências da Natureza", topics: [
        ["Ecologia e biodiversidade","Compreender ecossistemas, relações ecológicas, conservação e impactos humanos.","Biologia","Média"],
        ["Corpo humano e saúde","Estudar sistemas do corpo, prevenção e fundamentos de saúde pública.","Biologia","Média"],
        ["Matéria e transformações","Identificar substâncias, misturas, propriedades e transformações químicas.","Química","Média"],
        ["Física do cotidiano","Relacionar movimento, força, energia, calor, luz e eletricidade.","Física","Média"]
      ]},
      { name: "História e Geografia", topics: [
        ["História do Brasil","Estudar formação do território, escravidão, independência, República e cidadania.","História","Média"],
        ["História geral","Relacionar sociedades, revoluções, industrialização e acontecimentos contemporâneos.","História","Média"],
        ["Geografia do Brasil e do mundo","Analisar território, população, economia, urbanização e questões ambientais.","Geografia","Alta"],
        ["Cartografia e atualidades geográficas","Interpretar mapas, escalas, gráficos e fenômenos socioespaciais.","Geografia","Média"]
      ]}
    ]
  }
};

export function getKnowledgeStats(exam = "ENEM") {
  const subjects = knowledgeBase[exam]?.subjects || [];
  const topics = subjects.flatMap((subject) => subject.topics);
  return { subjects: subjects.length, topics: topics.length };
}
