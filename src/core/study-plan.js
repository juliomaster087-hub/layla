const SUBJECTS_BY_EXAM = {
  ENEM: ["Linguagens", "Matemática", "Ciências da Natureza", "Ciências Humanas", "Redação"],
  ETEC: ["Português", "Matemática", "Ciências", "História e Geografia"],
  IF: ["Português", "Matemática", "Ciências", "História e Geografia"],
};

const WEEKDAYS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];

export function generateStudyPlan({
  exam = "ENEM",
  daysPerWeek = 5,
  minutesPerDay = 60,
  availableDays,
  prioritySubjects = [],
} = {}) {
  if (!Number.isInteger(daysPerWeek) || daysPerWeek < 1 || daysPerWeek > 7) {
    throw new RangeError("daysPerWeek deve estar entre 1 e 7.");
  }
  if (!Number.isInteger(minutesPerDay) || minutesPerDay < 15 || minutesPerDay > 360) {
    throw new RangeError("minutesPerDay deve estar entre 15 e 360.");
  }

  const subjects = SUBJECTS_BY_EXAM[exam] || SUBJECTS_BY_EXAM.ENEM;
  const preferredDays = Array.isArray(availableDays)
    ? WEEKDAYS.filter((day) => availableDays.includes(day))
    : WEEKDAYS.slice(0, daysPerWeek);

  const days = preferredDays.slice(0, daysPerWeek);
  const orderedSubjects = [
    ...prioritySubjects.filter((subject) => subjects.includes(subject)),
    ...subjects.filter((subject) => !prioritySubjects.includes(subject)),
  ];

  return days.map((day, index) => {
    const firstSubject = orderedSubjects[(index * 2) % orderedSubjects.length];
    const secondSubject = orderedSubjects[(index * 2 + 1) % orderedSubjects.length];
    const firstBlock = Math.ceil(minutesPerDay / 2);
    const secondBlock = minutesPerDay - firstBlock;

    return {
      day,
      totalMinutes: minutesPerDay,
      sessions: [
        { subject: firstSubject, minutes: firstBlock, activity: "Estudo e exemplos" },
        { subject: secondSubject, minutes: secondBlock, activity: "Prática e revisão" },
      ].filter((session) => session.minutes > 0),
    };
  });
}

export { SUBJECTS_BY_EXAM };
