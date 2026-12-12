import { knowledgeBase, getKnowledgeStats } from "../data/knowledge-base.js";

export function getKnowledgeTopics({ exam = "ENEM", subject = "Todas", query = "" } = {}) {
  const data = knowledgeBase[exam];
  if (!data) return [];
  const normalizedQuery = query.trim().toLocaleLowerCase("pt-BR");
  return data.subjects
    .filter((item) => subject === "Todas" || item.name === subject)
    .flatMap((item) => item.topics.map(([title, description, skill, priority]) => ({
      exam,
      examLabel: data.label,
      subject: item.name,
      title,
      description,
      skill,
      priority
    })))
    .filter((topic) => !normalizedQuery || [topic.title, topic.description, topic.subject, topic.skill]
      .some((value) => value.toLocaleLowerCase("pt-BR").includes(normalizedQuery)));
}

export { knowledgeBase, getKnowledgeStats };
