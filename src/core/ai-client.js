const DEFAULT_ENDPOINT = "/api/tutor";
const MAX_MESSAGE_LENGTH = 4000;
const MAX_HISTORY_ITEMS = 8;

function cleanHistory(history) {
  if (!Array.isArray(history)) return [];
  return history.slice(-MAX_HISTORY_ITEMS).flatMap((item) => {
    if (!item || !["user", "assistant"].includes(item.role) || typeof item.content !== "string") return [];
    const content = item.content.trim().slice(0, MAX_MESSAGE_LENGTH);
    return content ? [{ role: item.role, content }] : [];
  });
}

export function createTutorClient({
  endpoint = DEFAULT_ENDPOINT,
  fetchImpl = globalThis.fetch
} = {}) {
  if (typeof fetchImpl !== "function") {
    throw new TypeError("Uma função fetch válida é necessária.");
  }

  return {
    async ask({
      message,
      exam = "ENEM",
      topic = "",
      history = []
    } = {}) {
      if (typeof message !== "string" || !message.trim()) {
        throw new TypeError("Escreva uma pergunta antes de enviar.");
      }
      if (message.length > MAX_MESSAGE_LENGTH) {
        throw new RangeError("Sua pergunta passou do limite de tamanho.");
      }
      if (!["ENEM", "ETEC", "IF"].includes(exam)) {
        throw new TypeError("Trilha de estudos inválida.");
      }

      const response = await fetchImpl(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          message: message.trim(),
          exam,
          topic: typeof topic === "string" ? topic.trim().slice(0, 160) : "",
          history: cleanHistory(history)
        })
      });

      if (response.status === 503) {
        throw new Error("A tutoria inteligente ainda não está conectada. Tente novamente quando a integração estiver disponível.");
      }
      if (!response.ok) {
        throw new Error("Não foi possível obter uma resposta agora. Tente novamente.");
      }

      const data = await response.json();
      if (!data || typeof data.answer !== "string" || !data.answer.trim()) {
        throw new Error("A resposta recebida não está em um formato válido.");
      }
      return {
        answer: data.answer.trim(),
        source: typeof data.source === "string" ? data.source : "assistant",
        requestId: typeof data.requestId === "string" ? data.requestId : null
      };
    }
  };
}

export { cleanHistory as sanitizeTutorHistory };
