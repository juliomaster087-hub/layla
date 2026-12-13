/**
 * Funções puras do motor de simulados.
 * O histórico recebido aqui deve vir da persistência confiável da aplicação.
 */

export function selectQuestions({
  questions,
  exam,
  count,
  usedQuestionIds = [],
  random = Math.random,
}) {
  if (!Array.isArray(questions)) throw new TypeError("questions precisa ser uma lista.");
  if (!Number.isInteger(count) || count < 1) throw new RangeError("count precisa ser um inteiro positivo.");
  if (typeof random !== "function") throw new TypeError("random precisa ser uma função.");

  const used = new Set(usedQuestionIds);
  const seen = new Set();
  const eligible = questions.filter((question) => {
    if (!question || typeof question.id !== "string" || question.id.length === 0) return false;
    if (seen.has(question.id) || used.has(question.id)) return false;
    if (exam && question.exam !== exam) return false;
    seen.add(question.id);
    return true;
  });

  // Fisher–Yates: embaralhamento testável, sem depender da IA.
  const shuffled = [...eligible];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const sample = random();
    const safeSample = Math.min(Math.max(sample, 0), 0.999999999999);
    const swapIndex = Math.floor(safeSample * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  const selected = shuffled.slice(0, count);
  return {
    questions: selected,
    requestedCount: count,
    availableCount: eligible.length,
    selectedCount: selected.length,
    exhausted: selected.length < count,
  };
}

export function gradeAttempt({ questions, answers }) {
  if (!Array.isArray(questions)) throw new TypeError("questions precisa ser uma lista.");
  if (!answers || typeof answers !== "object" || Array.isArray(answers)) {
    throw new TypeError("answers precisa ser um objeto indexado pelo ID da questão.");
  }

  const bySubject = {};
  const byTopic = {};
  const reviewed = questions.map((question) => {
    const answer = answers[question.id] ?? null;
    const correct = question.annulled === true || (answer !== null && answer === question.correctOptionId);
    const subject = question.subject || "Geral";
    const topic = question.topic || "Não informado";

    bySubject[subject] ??= { total: 0, correct: 0, incorrect: 0 };
    byTopic[topic] ??= { total: 0, correct: 0, incorrect: 0 };

    for (const group of [bySubject[subject], byTopic[topic]]) {
      group.total += 1;
      group[correct ? "correct" : "incorrect"] += 1;
    }

    return {
      questionId: question.id,
      selectedOptionId: answer,
      correctOptionId: question.correctOptionId,
      correct,
      explanation: question.explanation || "",
    };
  });

  const correctCount = reviewed.filter((item) => item.correct).length;
  const total = questions.length;

  return {
    total,
    correctCount,
    incorrectCount: total - correctCount,
    percentage: total === 0 ? 0 : Math.round((correctCount / total) * 100),
    bySubject,
    byTopic,
    review: reviewed,
  };
}
