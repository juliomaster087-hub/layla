(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const toast = (message) => {
    const node = $("#toast");
    node.textContent = message;
    node.classList.add("show");
    window.setTimeout(() => node.classList.remove("show"), 2600);
  };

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
    const days = $("#studyDays").value;
    const minutes = Number($("#studyTime").value);
    $("#goalStat").textContent = selectedExam;
    $("#routineStat").textContent = days + (days === "7" ? " dias/semana" : " dias/semana");
    $("#progressStat").textContent = "Plano definido";
    $("#goalFeedback").textContent = "Preferências atualizadas neste dispositivo. A sincronização com conta será adicionada depois.";
    toast("Seu objetivo foi atualizado!");
    const goal = { exam: selectedExam, days: Number(days), minutes };
    localStorage.setItem("layla-demo-goal", JSON.stringify(goal));
  });

  const savedGoal = localStorage.getItem("layla-demo-goal");
  if (savedGoal) {
    try {
      const goal = JSON.parse(savedGoal);
      selectedExam = goal.exam || selectedExam;
      $("#goalStat").textContent = selectedExam;
      $("#routineStat").textContent = goal.days + " dias/semana";
      $("#progressStat").textContent = "Plano definido";
      $("#studyDays").value = String(goal.days);
      $("#studyTime").value = String(goal.minutes);
      $$(".exam-option").forEach((item) => item.classList.toggle("selected", item.dataset.exam === selectedExam));
    } catch { localStorage.removeItem("layla-demo-goal"); }
  }

  $("#simulationInfo").addEventListener("click", () => {
    const count = $("#questionCount").value;
    $("#simulationFeedback").textContent = count + " questões selecionadas. O simulado real será ativado quando o banco de questões estiver disponível.";
    toast("Preferência de simulado registrada nesta demonstração.");
  });
})();