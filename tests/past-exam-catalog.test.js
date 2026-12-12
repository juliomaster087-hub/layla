import test from "node:test";
import assert from "node:assert/strict";
import { getPastExamById, getPastExamStats, listPastExams, validateAnalyzedQuestion } from "../src/core/past-exam-catalog.js";

test("ETEC 1SEM26 pilot is cataloged with all 50 answer-key entries", () => {
  const exam = getPastExamById("etec-1sem-2026");
  assert.ok(exam);
  assert.equal(exam.documentFacts.questionCount, 50);
  assert.equal(exam.questions.length, 50);
  assert.ok(exam.questions.every((q, index) => q.number === index + 1 && /^[A-E]$/.test(q.answer)));
  assert.equal(exam.questions[0].answer, "D");
  assert.equal(exam.questions[49].answer, "E");
});

test("catalog filters and reports pending processing and rights review", () => {
  assert.equal(listPastExams({ examTrack: "ETEC" }).length, 1);
  const stats = getPastExamStats("etec-1sem-2026");
  assert.equal(stats.answersRecorded, 50);
  assert.equal(stats.classified, 0);
  assert.equal(stats.processingStatus, "cataloged_not_processed_by_gemini");
  assert.equal(stats.rightsStatus, "not_verified");
  assert.equal(getPastExamStats("missing"), null);
});

test("AI question records require classification, source page and review state", () => {
  const valid = { number: 1, answer: "D", subject: "Língua Portuguesa", topic: "Interpretação", skill: "Leitura", difficulty: "medium", sourcePage: 2, reviewStatus: "pending_review" };
  assert.deepEqual(validateAnalyzedQuestion(valid), { valid: true, errors: [] });
  assert.equal(validateAnalyzedQuestion({ ...valid, answer: "Z", sourcePage: 0 }).valid, false);
});
