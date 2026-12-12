import test from "node:test";
import assert from "node:assert/strict";
import { generateStudyPlan } from "../src/core/study-plan.js";

test("monta rotina com a quantidade de dias e tempo solicitados", () => {
  const plan = generateStudyPlan({ exam: "ETEC", daysPerWeek: 3, minutesPerDay: 60 });
  assert.equal(plan.length, 3);
  assert.ok(plan.every((day) => day.totalMinutes === 60));
  assert.ok(plan.every((day) => day.sessions.reduce((sum, item) => sum + item.minutes, 0) === 60));
});

test("prioriza matérias indicadas pelo estudante", () => {
  const plan = generateStudyPlan({
    exam: "ENEM",
    daysPerWeek: 2,
    minutesPerDay: 45,
    prioritySubjects: ["Matemática"],
  });
  assert.equal(plan[0].sessions[0].subject, "Matemática");
  assert.equal(plan[0].totalMinutes, 45);
});

test("rejeita configuração de rotina inválida", () => {
  assert.throws(() => generateStudyPlan({ daysPerWeek: 0 }), RangeError);
});
