import test from "node:test";
import assert from "node:assert/strict";
import { questionBank } from "../src/data/question-bank.js";

test("banco piloto contém cinco questões autorais por prova", () => {
  for (const exam of ["ENEM", "ETEC", "IF"]) {
    assert.equal(questionBank.filter((question) => question.exam === exam).length, 5);
  }
});

test("todas as questões têm IDs únicos, alternativas e resposta válida", () => {
  const ids = questionBank.map((question) => question.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const question of questionBank) {
    assert.ok(question.statement.length > 20);
    assert.ok(question.options.length >= 4);
    assert.ok(question.options.some((option) => option.id === question.correctOptionId));
    assert.ok(question.explanation.length > 0);
  }
});
