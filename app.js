import { generateStudyPlan } from "./src/core/study-plan.js";
import { selectQuestions, gradeAttempt } from "./src/core/question-engine.js";
import { questionBank } from "./src/data/question-bank.js";
import { getKnowledgeTopics, knowledgeBase, getKnowledgeStats } from "./src/core/knowledge-base.js";
import { listPastExams, getPastExamStats } from "./src/core/past-exam-catalog.js";
import { officialExamSources } from "./src/data/source-catalog.js";
import { createTutorClient } from "./src/core/ai-client.js";

(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const STORAGE_KEY = "layla-demo-goal";
  const HISTORY_KEY = "layla-simulation-history";

  const toast = (message) => {
    const node = $("#toast");
    node.textContent = message;
    node.classList.add("show");
    window.setTimeout(() => node.classList.remove("show"), 2600);
  };

  const examKey = (label) => {
    if (label.startsWith("ETEC")) return "ETEC";
    if (label.startsWith("Instituto")) return "IF";
    return "ENEM";
  };
  const examLabel = (exam) => ({ ENEM: "ENEM", ETEC: "ETEC", IF: "Instituto Federal" })[exam] || exam;

  function readHistory() {
    try {
      const value = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  }
  function saveHistory(history) {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  }

  function renderPlan(plan) {
    const targets = [$("#taskList"), $("#fullStudyPlan")].filter(Boolean);
    targets.forEach((target) => {
      target.replaceChildren();
      plan.forEach((day) => {
        const row = document.createElement("div");
        row.className = "task-row";
        const marker = document.createElement("span");
        marker.className = "task-check";
        marker.textContent = "○";
        const details = document.createElement("span");
        const title = document.createElement("strong");
        title.textContent = day.sessions.map((session) => session.subject).join(" + ");
        const description = document.createElement("small");
        description.textContent = day.sessions.map((session) => `${session.subject}: ${session.minutes} min`).join(" · ");
        details.append(title, description);
        const dayLabel = document.createElement("span");
        dayLabel.className = "task-day";
        dayLabel.textContent = day.day.slice(0, 3).toUpperCase();
        row.append(marker, details, dayLabel);
        target.append(row);
      });
    });
    const tag = $("#fullPlanTag");
    if (tag) tag.textContent = "PERSONALIZADO";
    const weekDescription = $(".week-progress span");
    if (weekDescription) weekDescription.textContent = "Rotina criada com base nas suas preferências.";
  }

  function applyGoal(goal) {
    const exam = goal.exam || "ENEM 2027";
    const days = Number(goal.days || 5);
    const minutes = Number(goal.minutes || 60);
    $("#goalStat").textContent = exam;
    $("#routineStat").textContent = `${days} dias/semana`;
    $("#progressStat").textContent = readHistory().length ? `${readHistory().length} simulado(s)` : "Plano definido";
    $("#studyDays").value = String(days);
    $("#studyTime").value = String(minutes);
    $$(".exam-option").forEach((item) => item.classList.toggle("selected", item.dataset.exam === exam));
    const plan = generateStudyPlan({ exam: examKey(exam), daysPerWeek: days, minutesPerDay: minutes });
    renderPlan(plan);
  }

  // Central de Conhecimento: mapa pedagógico inicial, sem depender de IA.
  const knowledgeExamFilter = $("#knowledgeExamFilter");
  const knowledgeSubjectFilter = $("#knowledgeSubjectFilter");
  const knowledgeSearch = $("#knowledgeSearch");
  const knowledgeTopics = $("#knowledgeTopics");
  const knowledgeSummary = $("#knowledgeSummary");
  const knowledgeSourceNote = $("#knowledgeSourceNote");

  function renderKnowledgeSubjects() {
    const exam = knowledgeExamFilter.value;
    knowledgeSubjectFilter.replaceChildren();
    ["Todas", ...knowledgeBase[exam].subjects.map((subject) => subject.name)].forEach((name) => {
      const option = document.createElement("option");
      option.value = name;
      option.textContent = name === "Todas" ? "Todas as disciplinas" : name;
      knowledgeSubjectFilter.append(option);
    });
  }

  function renderKnowledge() {
    const exam = knowledgeExamFilter.value;
    const stats = getKnowledgeStats(exam);
    const topics = getKnowledgeTopics({
      exam,
      subject: knowledgeSubjectFilter.value,
      query: knowledgeSearch.value
    });
    knowledgeSummary.textContent = `${topics.length} assunto(s) exibido(s) · ${stats.subjects} disciplinas · ${stats.topics} assuntos no mapa`;
    knowledgeSourceNote.replaceChildren();
    const noteTitle = document.createElement("strong");
    noteTitle.textContent = "Importante sobre esta trilha";
    const noteText = document.createElement("p");
    noteText.textContent = knowledgeBase[exam].sourceNote;
    knowledgeSourceNote.append(noteTitle, noteText);
    knowledgeTopics.replaceChildren();

    if (!topics.length) {
      const empty = document.createElement("article");
      empty.className = "panel empty-state";
      const title = document.createElement("h3");
      title.textContent = "Nenhum assunto encontrado";
      const description = document.createElement("p");
      description.textContent = "Tente outro termo ou selecione uma disciplina diferente.";
      empty.append(title, description);
      knowledgeTopics.append(empty);
      return;
    }

    topics.forEach((topic) => {
      const card = document.createElement("article");
      card.className = "panel knowledge-card";
      const meta = document.createElement("div");
      meta.className = "knowledge-meta";
      const subject = document.createElement("span");
      subject.textContent = topic.subject;
      const priority = document.createElement("span");
      priority.className = "knowledge-priority";
      priority.textContent = `Prioridade de organização: ${topic.priority}`;
      meta.append(subject, priority);
      const title = document.createElement("h3");
      title.textContent = topic.title;
      const description = document.createElement("p");
      description.textContent = topic.description;
      const skill = document.createElement("small");
      skill.textContent = `Eixo: ${topic.skill}`;
      card.append(meta, title, description, skill);
      knowledgeTopics.append(card);
    });
  }

  knowledgeExamFilter.addEventListener("change", () => {
    renderKnowledgeSubjects();
    renderKnowledge();
  });
  knowledgeSubjectFilter.addEventListener("change", renderKnowledge);
  knowledgeSearch.addEventListener("input", renderKnowledge);
  renderKnowledgeSubjects();
  renderKnowledge();

  // Acervo de provas: exibe apenas metadados e status de curadoria.
  const pastExamCatalog = $("#pastExamCatalog");
  function renderPastExamCatalog() {
    if (!pastExamCatalog) return;
    pastExamCatalog.replaceChildren();
    const exams = listPastExams({ examTrack: "ETEC" });
    if (!exams.length) {
      const empty = document.createElement("article");
      empty.className = "panel empty-state";
      empty.textContent = "Nenhuma prova catalogada ainda.";
      pastExamCatalog.append(empty);
      return;
    }
    exams.forEach((exam) => {
      const stats = getPastExamStats(exam.id);
      const card = document.createElement("article");
      card.className = "panel past-exam-card";
      const top = document.createElement("div");
      top.className = "past-exam-top";
      const title = document.createElement("h3");
      title.textContent = exam.institution + " · " + exam.edition;
      const track = document.createElement("span");
      track.className = "past-exam-tag";
      track.textContent = exam.process;
      top.append(title, track);
      const details = document.createElement("p");
      details.textContent = "Aplicação: " + new Date(exam.applicationDate + "T12:00:00").toLocaleDateString("pt-BR") + " · " + stats.questions + " questões catalogadas · " + stats.answersRecorded + " respostas registradas.";
      const status = document.createElement("ul");
      status.className = "past-exam-status";
      [
        "Análise pedagógica: " + stats.classified + "/" + stats.questions + " questões revisadas",
        "Processamento por IA: " + (exam.processing.aiClassification === "pending" ? "não realizado" : exam.processing.aiClassification),
        "Direitos de reprodução: " + (stats.rightsStatus === "not_verified" ? "não verificados" : stats.rightsStatus)
      ].forEach((label) => {
        const item = document.createElement("li");
        item.textContent = label;
        status.append(item);
      });
      card.append(top, details, status);
      pastExamCatalog.append(card);
    });

    const sourceHeading = document.createElement("h3");
    sourceHeading.className = "past-source-heading";
    sourceHeading.textContent = "Fontes oficiais em organização · 2023–2025";
    pastExamCatalog.append(sourceHeading);
    officialExamSources.forEach((source) => {
      const card = document.createElement("article");
      card.className = "panel past-exam-card";
      const title = document.createElement("h3");
      title.textContent = `${source.track} · ${source.year} · ${source.edition}`;
      const detail = document.createElement("p");
      detail.textContent = `${source.institution} · Situação: ${source.assetsStatus.replaceAll("_", " ")} · Direitos: ainda não verificados.`;
      const link = document.createElement("a");
      link.href = source.sourceUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Consultar página oficial";
      card.append(title, detail, link);
      const documentLinks = [
        ["examUrl", "Abrir caderno de prova"],
        ["answerKeyUrl", "Abrir gabarito"],
        ["examAUrl", "Abrir prova A (manhã)"],
        ["answerKeyAUrl", "Abrir gabarito A"],
        ["examBUrl", "Abrir prova B (tarde)"],
        ["answerKeyBUrl", "Abrir gabarito B"]
      ];
      documentLinks.forEach(([field, label]) => {
        if (!source[field]) return;
        const documentLink = document.createElement("a");
        documentLink.href = source[field];
        documentLink.target = "_blank";
        documentLink.rel = "noopener noreferrer";
        documentLink.textContent = label;
        documentLink.className = "past-source-document-link";
        card.append(documentLink);
      });
      pastExamCatalog.append(card);
    });
  }
  renderPastExamCatalog();

  // Tutora inteligente: interface pronta, endpoint protegido e provedor ainda aguardando ativação.
  const tutorClient = createTutorClient();
  const tutorForm = $("#tutorForm");
  const tutorInput = $("#tutorInput");
  const tutorMessages = $("#tutorMessages");
  const tutorSend = $("#tutorSend");
  const tutorStatus = $("#tutorStatus");
  const tutorHistory = [];

  function appendTutorMessage(role, content) {
    const bubble = document.createElement("div");
    bubble.className = `tutor-message ${role}`;
    const label = document.createElement("strong");
    label.textContent = role === "user" ? "VOCÊ" : role === "assistant" ? "LAYLA" : "AVISO";
    bubble.append(label);

    if (role !== "assistant") {
      const paragraph = document.createElement("p");
      paragraph.textContent = content;
      bubble.append(paragraph);
    } else {
      const body = document.createElement("div");
      body.className = "tutor-answer";
      const addInline = (parent, text) => {
        const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*|\x60[^\x60]+\x60)/g;
        let last = 0;
        for (const match of text.matchAll(pattern)) {
          parent.append(document.createTextNode(text.slice(last, match.index)));
          const token = match[0];
          const node = document.createElement(token.startsWith("\x60") ? "code" : token.startsWith("**") ? "strong" : "em");
          node.textContent = token.startsWith("\x60") ? token.slice(1, -1) : token.startsWith("**") ? token.slice(2, -2) : token.slice(1, -1);
          parent.append(node);
          last = match.index + token.length;
        }
        parent.append(document.createTextNode(text.slice(last)));
      };
      let list = null;
      content.split(/\r?\n/).forEach((line) => {
        const trimmed = line.trim();
        if (!trimmed || /^[-*_]{3,}$/.test(trimmed)) { list = null; return; }
        const heading = /^(#{1,3})\s+(.+)$/.exec(trimmed);
        const item = /^[-*]\s+(.+)$/.exec(trimmed);
        if (item) {
          if (!list) { list = document.createElement("ul"); body.append(list); }
          const li = document.createElement("li"); addInline(li, item[1]); list.append(li); return;
        }
        list = null;
        const block = heading ? document.createElement(heading[1].length === 1 ? "h4" : "h5") : document.createElement("p");
        addInline(block, heading ? heading[2] : trimmed);
        body.append(block);
      });
      bubble.append(body);
    }
    tutorMessages.append(bubble);
    bubble.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  tutorForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const message = tutorInput.value.trim();
    if (!message || tutorSend.disabled) return;
    const exam = $("#tutorExam").value;
    appendTutorMessage("user", message);
    tutorInput.value = "";
    tutorSend.disabled = true;
    tutorSend.textContent = "Enviando...";
    tutorStatus.textContent = "Tentando conectar à tutora...";
    try {
      const result = await tutorClient.ask({ message, exam, history: tutorHistory });
      tutorHistory.push({ role: "user", content: message }, { role: "assistant", content: result.answer });
      appendTutorMessage("assistant", result.answer);
      tutorStatus.textContent = "Tutora conectada.";
    } catch (error) {
      appendTutorMessage("notice", error.message || "A tutora está temporariamente indisponível.");
      tutorStatus.textContent = "A conexão ainda não está ativa.";
    } finally {
      tutorSend.disabled = false;
      tutorSend.innerHTML = 'Enviar pergunta <span>→</span>';
      tutorInput.focus();
    }
  });

  const today = new Date();
  $("#todayLabel").textContent = today.toLocaleDateString("pt-BR", { day: "numeric", month: "long" });
  const storedTheme = localStorage.getItem("layla-theme");
  if (storedTheme === "light") document.body.classList.add("light");
  $("#themeToggle").textContent = document.body.classList.contains("light") ? "☾" : "☼";
  $("#themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("light");
    const light = document.body.classList.contains("light");
    localStorage.setItem("layla-theme", light ? "light" : "dark");
    $("#themeToggle").textContent = light ? "☾" : "☼";
  });

  const labels = { inicio: "Visão geral", plano: "Meu plano", simulados: "Simulados", desempenho: "Desempenho", conhecimento: "Base de conhecimento", tutora: "Tutora inteligente" };
  function navigate(view) {
    Object.keys(labels).forEach((key) => $("#view-" + key).classList.toggle("hidden", key !== view));
    $$(".nav-item").forEach((item) => item.classList.toggle("active", item.dataset.view === view));
    $("#crumb").textContent = labels[view];
    $("#pageTitle").innerHTML = view === "inicio" ? 'Seu futuro começa <span>com um passo.</span>' : labels[view];
    $("#sidebar").classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  $$(".nav-item").forEach((item) => item.addEventListener("click", () => navigate(item.dataset.view)));
  $$("[data-goto]").forEach((item) => item.addEventListener("click", () => navigate(item.dataset.goto)));
  $("#menuButton").addEventListener("click", () => $("#sidebar").classList.toggle("open"));

  let selectedExam = "ENEM 2027";
  $$(".exam-option").forEach((item) => item.addEventListener("click", () => {
    selectedExam = item.dataset.exam;
    $$(".exam-option").forEach((option) => option.classList.toggle("selected", option === item));
  }));
  $("#saveGoal").addEventListener("click", () => {
    const goal = { exam: selectedExam, days: Number($("#studyDays").value), minutes: Number($("#studyTime").value) };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(goal));
    applyGoal(goal);
    $("#goalFeedback").textContent = "Preferências salvas somente neste dispositivo. A conta e a sincronização ainda não estão disponíveis.";
    toast("Sua rotina de estudos foi atualizada!");
  });

  const savedGoal = localStorage.getItem(STORAGE_KEY);
  if (savedGoal) {
    try {
      const goal = JSON.parse(savedGoal);
      if (goal && typeof goal === "object") {
        selectedExam = goal.exam || selectedExam;
        applyGoal(goal);
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  } else {
    renderPlan(generateStudyPlan({ exam: "ENEM", daysPerWeek: 5, minutesPerDay: 60 }));
  }

  // Simulados: seleção determinística por histórico local, correção e revisão.
  let currentQuestions = [];
  let currentAnswers = {};
  let currentIndex = 0;
  let currentExam = "ENEM";

  const setup = $("#simulatorSetup");
  const quizPanel = $("#quizPanel");
  const resultsPanel = $("#simulationResults");

  function showSimulatorState(state) {
    setup.classList.toggle("hidden", state !== "setup");
    quizPanel.classList.toggle("hidden", state !== "quiz");
    resultsPanel.classList.toggle("hidden", state !== "results");
  }

  function renderQuestion() {
    const question = currentQuestions[currentIndex];
    $("#quizExamLabel").textContent = `SIMULADO · ${examLabel(currentExam).toUpperCase()}`;
    $("#quizCounter").textContent = `Questão ${currentIndex + 1} de ${currentQuestions.length}`;
    $("#quizProgress").style.width = `${((currentIndex + 1) / currentQuestions.length) * 100}%`;
    $("#questionSubject").textContent = question.subject;
    $("#questionTopic").textContent = question.topic;
    $("#questionStatement").textContent = question.statement;
    const sourceLink = $("#officialExamSourceLink");
    if (sourceLink) {
      sourceLink.href = question.sourceUrl || "#";
      sourceLink.classList.toggle("hidden", !question.sourceUrl);
      sourceLink.textContent = question.sourceUrl ? `Abrir caderno oficial · questão ${question.sourceQuestionNumber}` : "";
    }
    const answerList = $("#answerList");
    answerList.replaceChildren();
    question.options.forEach((option, index) => {
      const label = document.createElement("label");
      label.className = "answer-option";
      if (currentAnswers[question.id] === option.id) label.classList.add("selected");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "question-answer";
      input.value = option.id;
      input.checked = currentAnswers[question.id] === option.id;
      const marker = document.createElement("span");
      marker.className = "answer-letter";
      marker.textContent = String.fromCharCode(65 + index);
      const text = document.createElement("span");
      text.className = "answer-text";
      text.textContent = option.text;
      label.append(input, marker, text);
      label.addEventListener("click", () => {
        currentAnswers[question.id] = option.id;
        $$(".answer-option", answerList).forEach((node) => node.classList.remove("selected"));
        label.classList.add("selected");
        input.checked = true;
        $("#quizHint").textContent = "Resposta registrada neste simulado.";
      });
      answerList.append(label);
    });
    $("#previousQuestion").disabled = currentIndex === 0;
    $("#nextQuestion").classList.toggle("hidden", currentIndex === currentQuestions.length - 1);
    $("#finishSimulation").classList.toggle("hidden", currentIndex !== currentQuestions.length - 1);
    $("#quizHint").textContent = currentAnswers[question.id] ? "Resposta registrada neste simulado." : "Selecione uma alternativa para continuar.";
  }

  const simulationExamSelect = $("#simulationExam");
  function updateSimulationSetup() {
    const available = questionBank.filter((question) => question.exam === simulationExamSelect.value).length;
    $("#questionCount").innerHTML = "";
    const option = document.createElement("option");
    option.value = String(available);
    option.textContent = available ? `${available} questões disponíveis` : "Nenhuma questão disponível";
    $("#questionCount").append(option);
    $("#startSimulation").disabled = available === 0;
    $("#simulationFeedback").textContent = available
      ? "Questões autorais de treino, com alternativas e correção explicada. Não são transcrições de provas oficiais."
      : "Ainda não há questões de treino para esta prova.";
  }
  simulationExamSelect.addEventListener("change", updateSimulationSetup);
  updateSimulationSetup();

  $("#startSimulation").addEventListener("click", () => {
    currentExam = simulationExamSelect.value;
    const available = questionBank.filter((question) => question.exam === currentExam);
    const selection = selectQuestions({
      questions: questionBank,
      exam: currentExam,
      count: available.length,
      random: () => 0.25
    });
    currentQuestions = selection.questions;
    if (!currentQuestions.length) {
      $("#simulationFeedback").textContent = "Ainda não há questões de treino para esta prova.";
      return;
    }
    currentAnswers = {};
    currentIndex = 0;
    showSimulatorState("quiz");
    renderQuestion();
  });

  $("#previousQuestion").addEventListener("click", () => {
    if (currentIndex > 0) { currentIndex -= 1; renderQuestion(); }
  });
  $("#nextQuestion").addEventListener("click", () => {
    if (currentIndex < currentQuestions.length - 1) { currentIndex += 1; renderQuestion(); }
  });

  function renderResults(result) {
    $("#resultPercentage").textContent = `${result.percentage}%`;
    $("#resultCorrect").textContent = `${result.correctCount} de ${result.total} acertos`;
    $("#resultTotal").textContent = String(result.total);
    $("#resultWrong").textContent = String(result.incorrectCount);
    $("#resultDuration").textContent = examLabel(currentExam);
    $("#resultSubtitle").textContent = result.percentage >= 70
      ? "Bom trabalho! Continue praticando e revisando os detalhes."
      : "Cada tentativa é uma oportunidade de aprender. Revise os comentários abaixo.";
    const subjects = $("#resultSubjects");
    subjects.replaceChildren();
    Object.entries(result.bySubject).forEach(([name, stats]) => {
      const row = document.createElement("div");
      row.className = "subject-result";
      const heading = document.createElement("div");
      heading.className = "subject-result-heading";
      const title = document.createElement("strong");
      title.textContent = name;
      const score = document.createElement("span");
      score.textContent = `${stats.correct}/${stats.total} acertos`;
      heading.append(title, score);
      const track = document.createElement("div");
      track.className = "subject-track";
      const fill = document.createElement("span");
      fill.style.width = `${stats.total ? (stats.correct / stats.total) * 100 : 0}%`;
      track.append(fill);
      row.append(heading, track);
      subjects.append(row);
    });
    const review = $("#resultReview");
    review.replaceChildren();
    currentQuestions.forEach((question, index) => {
      const item = result.review[index];
      const card = document.createElement("article");
      card.className = `review-card ${item.correct ? "is-correct" : "is-wrong"}`;
      const heading = document.createElement("div");
      heading.className = "review-heading";
      const title = document.createElement("strong");
      title.textContent = `Questão ${index + 1} · ${question.subject}`;
      const status = document.createElement("span");
      status.textContent = item.correct ? "Acertou" : "Revisar";
      heading.append(title, status);
      const statement = document.createElement("p");
      statement.textContent = question.statement;
      const answer = document.createElement("small");
      const selected = question.options.find((option) => option.id === item.selectedOptionId);
      const correct = question.options.find((option) => option.id === item.correctOptionId);
      answer.textContent = `Sua resposta: ${selected ? selected.text : "Não respondida"} · Correta: ${correct ? correct.text : "—"}`;
      const explanation = document.createElement("p");
      explanation.className = "review-explanation";
      explanation.textContent = question.explanation;
      card.append(heading, statement, answer, explanation);
      review.append(card);
    });
  }

  $("#finishSimulation").addEventListener("click", () => {
    const result = gradeAttempt({ questions: currentQuestions, answers: currentAnswers });
    const history = readHistory();
    history.push({
      id: `attempt-${Date.now()}`,
      exam: currentExam,
      questionIds: currentQuestions.map((question) => question.id),
      result: { total: result.total, correctCount: result.correctCount, percentage: result.percentage },
      completedAt: new Date().toISOString(),
    });
    saveHistory(history);
    renderResults(result);
    showSimulatorState("results");
    $("#progressStat").textContent = `${history.length} simulado(s)`;
    updatePerformance(history);
  });

  function updatePerformance(history = readHistory()) {
    const totalQuestions = history.reduce((sum, attempt) => sum + (attempt.result?.total || 0), 0);
    const totalCorrect = history.reduce((sum, attempt) => sum + (attempt.result?.correctCount || 0), 0);
    const cards = $$("#view-desempenho .stat-card");
    if (cards.length >= 3) {
      cards[0].querySelector("strong").textContent = String(totalQuestions);
      cards[1].querySelector("strong").textContent = totalQuestions ? `${Math.round((totalCorrect / totalQuestions) * 100)}%` : "—";
      cards[2].querySelector("strong").textContent = String(history.length);
      cards[0].querySelector("small").textContent = history.length ? "Registradas neste dispositivo" : "Aguardando seu primeiro simulado";
      cards[1].querySelector("small").textContent = totalQuestions ? `${totalCorrect} respostas corretas` : "Seu resultado aparecerá aqui";
      cards[2].querySelector("small").textContent = "Simulados concluídos";
    }
  }
  updatePerformance();

  $("#backToSimulation").addEventListener("click", () => {
    showSimulatorState("setup");
    $("#simulationFeedback").textContent = "Seu resultado foi salvo neste dispositivo. O banco não repetirá as mesmas questões nesta versão.";
  });
})();
