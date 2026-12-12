import test from "node:test";
import assert from "node:assert/strict";
import { getKnowledgeTopics, getKnowledgeStats, knowledgeBase } from "../src/core/knowledge-base.js";

test("each exam track has a non-empty, separate knowledge map", () => {
  for (const exam of ["ENEM", "ETEC", "IF"]) {
    const stats = getKnowledgeStats(exam);
    assert.ok(stats.subjects > 0);
    assert.ok(stats.topics > 0);
    assert.ok(knowledgeBase[exam].sourceNote.length > 20);
  }
});

test("subject filter returns only topics from the selected subject", () => {
  const topics = getKnowledgeTopics({ exam: "ETEC", subject: "Matemática" });
  assert.ok(topics.length > 0);
  assert.ok(topics.every((topic) => topic.subject === "Matemática" && topic.exam === "ETEC"));
});

test("search finds matching topics and returns an empty list when there is no match", () => {
  assert.ok(getKnowledgeTopics({ exam: "ENEM", query: "porcentagem" }).length > 0);
  assert.deepEqual(getKnowledgeTopics({ exam: "IF", query: "assunto inexistente xyz" }), []);
});

test("unknown exams return no topics", () => {
  assert.deepEqual(getKnowledgeTopics({ exam: "OUTRO" }), []);
  assert.deepEqual(getKnowledgeStats("OUTRO"), { subjects: 0, topics: 0 });
});
