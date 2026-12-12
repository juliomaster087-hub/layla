import { generateStudyPlan } from "./src/core/study-plan.js";

(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const STORAGE_KEY = "layla-demo-goal";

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
        description.textContent = day.sessions
          .map((session) => `${session.subject}: ${session.minutes} min`)
          .join(" · ");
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
    $("#progressStat").textContent = "Plano definido";
    $("#studyDays").value = String(days);
    $("#studyTime").value = String(minutes);
    $$(".exam-option").forEach((item) => {
      item.classList.toggle("selected", item.dataset.exam === exam);
    });

    const plan = generateStudyPlan({
      exam: examKey(exam),
      daysPerWeek: days,
      minutesPerDay: minutes,
    });
    renderPlan(plan);
  }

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

  const labels = { inicio: "Visão geral", plano: "Meu plano", simulados: "Simulados", desempenho: "Desempenho" };
  function navigate(view) {
    Object.keys(labels).forEach((key) => {
      $("#view-" + key).classList.toggle("hidden", key !== view);
    });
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
    const goal = {
      exam: selectedExam,
      days: Number($("#studyDays").value),
      minutes: Number($("#studyTime").value),
    };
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

  $("#simulationInfo").addEventListener("click", () => {
    const count = Number($("#questionCount").value);
    $("#simulationFeedback").textContent = `${count} questões selecionadas. O banco de questões e a realização de simulados ainda estão em desenvolvimento.`;
    toast("Preferência de quantidade registrada nesta demonstração.");
  });
})();
