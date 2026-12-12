/**
 * Banco inicial de questões autorais da LAYLA.
 * Conteúdo produzido para o projeto; não reproduz provas oficiais.
 */
export const questionBank = [
  {
    id: "enem-mat-001", exam: "ENEM", subject: "Matemática", topic: "Porcentagem",
    statement: "Uma biblioteca tinha 240 livros. Em uma campanha, recebeu 15% a mais de livros. Quantos livros a biblioteca recebeu nessa campanha?",
    options: [{id:"a",text:"24"},{id:"b",text:"30"},{id:"c",text:"36"},{id:"d",text:"40"},{id:"e",text:"45"}],
    correctOptionId: "c",
    explanation: "15% de 240 = 0,15 × 240 = 36 livros."
  },
  {
    id: "enem-port-001", exam: "ENEM", subject: "Linguagens", topic: "Interpretação de texto",
    statement: "Em uma campanha de economia de água, lê-se: “Cada gota conta: mude pequenos hábitos hoje para garantir grandes resultados amanhã.” A principal intenção da frase é:",
    options: [{id:"a",text:"Informar o preço da água."},{id:"b",text:"Convencer o leitor a adotar hábitos de economia."},{id:"c",text:"Narrar um acontecimento passado."},{id:"d",text:"Explicar o ciclo da água."},{id:"e",text:"Criticar o uso de campanhas públicas."}],
    correctOptionId: "b",
    explanation: "A frase usa linguagem persuasiva para incentivar mudanças de comportamento."
  },
  {
    id: "enem-cien-001", exam: "ENEM", subject: "Ciências da Natureza", topic: "Energia",
    statement: "Uma residência substituiu lâmpadas incandescentes por lâmpadas LED de mesma luminosidade. A principal vantagem energética dessa mudança é:",
    options: [{id:"a",text:"Aumentar a tensão da rede elétrica."},{id:"b",text:"Eliminar totalmente o consumo de energia."},{id:"c",text:"Produzir a mesma luz com menor consumo de energia."},{id:"d",text:"Armazenar eletricidade durante o dia."},{id:"e",text:"Transformar energia elétrica em energia química."}],
    correctOptionId: "c",
    explanation: "Lâmpadas LED são mais eficientes: entregam a iluminação necessária consumindo menos energia."
  },
  {
    id: "enem-hum-001", exam: "ENEM", subject: "Ciências Humanas", topic: "Sustentabilidade",
    statement: "Uma cidade amplia ciclovias e integra bicicletas ao transporte coletivo. Uma consequência esperada dessa política é:",
    options: [{id:"a",text:"O aumento obrigatório do uso de automóveis."},{id:"b",text:"A redução das opções de deslocamento."},{id:"c",text:"A substituição de todos os ônibus."},{id:"d",text:"A diversificação dos meios de transporte e a redução de emissões."},{id:"e",text:"O fim dos deslocamentos a pé."}],
    correctOptionId: "d",
    explanation: "A integração amplia as alternativas de mobilidade e pode reduzir viagens individuais de carro."
  },
  {
    id: "enem-mat-002", exam: "ENEM", subject: "Matemática", topic: "Leitura de dados",
    statement: "Uma turma registrou a quantidade de livros lidos por quatro estudantes em um mês: 2, 3, 3 e 8. Qual é a média de livros lidos?",
    options: [{id:"a",text:"3"},{id:"b",text:"4"},{id:"c",text:"4,5"},{id:"d",text:"5"},{id:"e",text:"8"}],
    correctOptionId: "b",
    explanation: "A média é (2 + 3 + 3 + 8) ÷ 4 = 16 ÷ 4 = 4."
  },
  {
    id: "etec-mat-001", exam: "ETEC", subject: "Matemática", topic: "Regra de três",
    statement: "Uma máquina produz 120 peças em 3 horas, mantendo ritmo constante. Quantas peças produzirá em 5 horas?",
    options: [{id:"a",text:"150"},{id:"b",text:"180"},{id:"c",text:"200"},{id:"d",text:"210"},{id:"e",text:"240"}],
    correctOptionId: "c",
    explanation: "A máquina produz 120 ÷ 3 = 40 peças por hora. Em 5 horas: 40 × 5 = 200."
  },
  {
    id: "etec-port-001", exam: "ETEC", subject: "Língua Portuguesa", topic: "Classes de palavras",
    statement: "Na frase “Os estudantes chegaram cedo”, a palavra “cedo” indica uma circunstância de:",
    options: [{id:"a",text:"Lugar"},{id:"b",text:"Modo"},{id:"c",text:"Tempo"},{id:"d",text:"Intensidade"},{id:"e",text:"Negação"}],
    correctOptionId: "c",
    explanation: "“Cedo” informa quando os estudantes chegaram, portanto expressa tempo."
  },
  {
    id: "etec-cien-001", exam: "ETEC", subject: "Ciências", topic: "Ecologia",
    statement: "Em uma cadeia alimentar formada por capim → gafanhoto → sapo, o gafanhoto ocupa o nível de:",
    options: [{id:"a",text:"Produtor"},{id:"b",text:"Consumidor primário"},{id:"c",text:"Consumidor secundário"},{id:"d",text:"Decompositor"},{id:"e",text:"Predador de topo"}],
    correctOptionId: "b",
    explanation: "O gafanhoto alimenta-se do produtor (capim), por isso é consumidor primário."
  },
  {
    id: "etec-mat-002", exam: "ETEC", subject: "Matemática", topic: "Geometria",
    statement: "Um terreno retangular mede 8 metros de comprimento e 5 metros de largura. Qual é sua área?",
    options: [{id:"a",text:"13 m²"},{id:"b",text:"26 m²"},{id:"c",text:"35 m²"},{id:"d",text:"40 m²"},{id:"e",text:"80 m²"}],
    correctOptionId: "d",
    explanation: "A área do retângulo é comprimento × largura: 8 × 5 = 40 m²."
  },
  {
    id: "etec-hum-001", exam: "ETEC", subject: "Geografia", topic: "Cartografia",
    statement: "Em um mapa de escala 1:100.000, 1 cm representa 1 km na realidade. Duas cidades estão separadas por 4 cm no mapa. Qual é a distância real em linha reta?",
    options: [{id:"a",text:"400 m"},{id:"b",text:"1 km"},{id:"c",text:"2 km"},{id:"d",text:"4 km"},{id:"e",text:"40 km"}],
    correctOptionId: "d",
    explanation: "Cada centímetro representa 1 km. Portanto, 4 cm representam 4 km."
  },
  {
    id: "if-mat-001", exam: "IF", subject: "Matemática", topic: "Equações",
    statement: "Se 3x + 5 = 20, qual é o valor de x?",
    options: [{id:"a",text:"3"},{id:"b",text:"4"},{id:"c",text:"5"},{id:"d",text:"6"},{id:"e",text:"8"}],
    correctOptionId: "c",
    explanation: "Subtraindo 5 dos dois lados: 3x = 15. Dividindo por 3: x = 5."
  },
  {
    id: "if-port-001", exam: "IF", subject: "Língua Portuguesa", topic: "Pontuação",
    statement: "Qual alternativa apresenta pontuação adequada?",
    options: [{id:"a",text:"Quando terminou a aula os alunos, saíram."},{id:"b",text:"Quando terminou a aula, os alunos saíram."},{id:"c",text:"Quando, terminou a aula os alunos saíram."},{id:"d",text:"Quando terminou, a aula os alunos saíram."},{id:"e",text:"Quando terminou a aula os, alunos saíram."}],
    correctOptionId: "b",
    explanation: "A oração adverbial deslocada (“Quando terminou a aula”) é separada da oração principal por vírgula."
  },
  {
    id: "if-cien-001", exam: "IF", subject: "Ciências", topic: "Misturas",
    statement: "Água e óleo são colocados em um recipiente e, após algum tempo, formam duas camadas. Esse sistema é classificado como:",
    options: [{id:"a",text:"Mistura homogênea."},{id:"b",text:"Substância pura."},{id:"c",text:"Mistura heterogênea."},{id:"d",text:"Elemento químico."},{id:"e",text:"Solução gasosa."}],
    correctOptionId: "c",
    explanation: "Água e óleo não se misturam completamente e formam duas fases visíveis, caracterizando uma mistura heterogênea."
  },
  {
    id: "if-mat-002", exam: "IF", subject: "Matemática", topic: "Frações",
    statement: "Uma receita utiliza 3/4 de xícara de leite. Para preparar metade da receita, quanto leite será necessário?",
    options: [{id:"a",text:"1/4 de xícara"},{id:"b",text:"3/8 de xícara"},{id:"c",text:"1/2 xícara"},{id:"d",text:"3/4 de xícara"},{id:"e",text:"1 xícara"}],
    correctOptionId: "b",
    explanation: "Metade de 3/4 é 3/4 × 1/2 = 3/8 de xícara."
  },
  {
    id: "if-hum-001", exam: "IF", subject: "História", topic: "História do Brasil",
    statement: "A Lei Áurea, assinada em 1888, ficou historicamente marcada por:",
    options: [{id:"a",text:"Proclamar a República."},{id:"b",text:"Instituir o voto feminino."},{id:"c",text:"Abolir juridicamente a escravidão no Brasil."},{id:"d",text:"Criar a primeira Constituição."},{id:"e",text:"Encerrar o período colonial."}],
    correctOptionId: "c",
    explanation: "A Lei Áurea extinguiu legalmente a escravidão no Brasil, embora não tenha garantido políticas de inclusão social à população liberta."
  }
];
