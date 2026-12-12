import { pastExams, getPastExamById } from "../data/past-exams.js";

export function listPastExams({ examTrack, processingStatus } = {}) {
  return pastExams.filter((exam) =>
    (!examTrack || exam.examTrack === examTrack) &&
    (!processingStatus || exam.processing.status === processingStatus)
  );
}

export function getPastExamStats(examId) {
  const exam = getPastExamById(examId);
  if (!exam) return null;
  return {
    questions: exam.documentFacts.questionCount,
    answersRecorded: exam.questions.filter((question) => /^[A-E]$/.test(question.answer)).length,
    classified: exam.questions.filter((question) => question.classificationStatus === "reviewed").length,
    processingStatus: exam.processing.status,
    rightsStatus: exam.rights.reproductionStatus
  };
}

/**
 * Validates a normalized question-analysis record before it is stored.
 * The AI output is untrusted: require source references and explicit review status.
 */
export function validateAnalyzedQuestion(record) {
  const errors = [];
  if (!Number.isInteger(record?.number) || record.number < 1 || record.number > 100) errors.push("number_invalid");
  if (!["A", "B", "C", "D", "E"].includes(record?.answer)) errors.push("answer_invalid");
  if (typeof record?.subject !== "string" || !record.subject.trim()) errors.push("subject_missing");
  if (typeof record?.topic !== "string" || !record.topic.trim()) errors.push("topic_missing");
  if (typeof record?.skill !== "string" || !record.skill.trim()) errors.push("skill_missing");
  if (!["low", "medium", "high", "uncertain"].includes(record?.difficulty)) errors.push("difficulty_invalid");
  if (!Number.isInteger(record?.sourcePage) || record.sourcePage < 1) errors.push("source_page_invalid");
  if (!["pending_review", "reviewed", "rejected"].includes(record?.reviewStatus)) errors.push("review_status_invalid");
  return { valid: errors.length === 0, errors };
}

export { pastExams, getPastExamById };
