import test from "node:test";
import assert from "node:assert/strict";
import { gradeAttempt, selectQuestions } from "../src/core/question-engine.js";

const bank = [
  { id: "q1", exam: "ENEM", subject: "Matemática", topic: "Frações", correctOptionId: "a", explanation: "Explicação 1" },
  { id: "q2", exam: "ENEM", subject: "Português", topic: "Interpretação", correctOptionId: "b", explanation: "Explicação 2" },
  { id: "q3", exam: "ETEC", subject: "Matemática", topic: "Porcentagem", correctOptionId: "c", explanation: "Explicação 3" },
];

test("seleciona somente questões da prova solicitada", () => {
  const result = selectQuestions({ questions: bank, exam: "ENEM", count: 5, random: () => 0 });
  assert.equal(result.selectedCount, 2);
  assert.ok(result.questions.every((question) => question.exam === "ENEM"));
  assert.equal(result.exhausted, true);
});

test("não seleciona IDs que já aparecem no histórico", () => {
  const result = selectQuestions({
    questions: bank,
    exam: "ENEM",
    count: 2,
    usedQuestionIds: ["q1"],
    random: () => 0,
  });
  assert.deepEqual(result.questions.map((question) => question.id), ["q2"]);
  assert.equal(result.exhausted, true);
});

test("a correção calcula total, acertos e desempenho por matéria", () => {
  const result = gradeAttempt({
    questions: bank.slice(0, 2),
    answers: { q1: "a", q2: "a" },
  });
  assert.equal(result.total, 2);
  assert.equal(result.correctCount, 1);
  assert.equal(result.incorrectCount, 1);
  assert.equal(result.percentage, 50);
  assert.equal(result.bySubject.Matemática.correct, 1);
  assert.equal(result.bySubject.Português.incorrect, 1);
  assert.equal(result.review[1].explanation, "Explicação 2");
});

test("rejeita quantidade inválida", () => {
  assert.throws(() => selectQuestions({ questions: bank, count: 0 }), RangeError);
});
