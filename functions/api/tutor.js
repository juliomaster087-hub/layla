const DEFAULT_MODEL = "gemini-2.5-flash";
const MAX_MESSAGE_LENGTH = 4000;
const MAX_HISTORY_ITEMS = 6;

const SYSTEM_PROMPT = `Você é a tutora educacional da LAYLA, uma plataforma gratuita brasileira para estudantes que se preparam para ENEM, ETEC e Institutos Federais.
Ensine em português brasileiro, com clareza, paciência e linguagem apropriada para adolescentes.
Explique o raciocínio em etapas curtas, use exemplos simples e faça uma pergunta de checagem quando isso ajudar.
Adapte a explicação à trilha indicada. Não invente questões oficiais, gabaritos, fontes ou regras de edital.
Se não tiver certeza, diga isso e recomende conferir o material oficial. Não peça nome completo, endereço, telefone, escola, documentos ou outros dados pessoais.
Não prometa aprovação nem constranja o estudante. Priorize ensinar, não apenas entregar respostas.`;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });
}

function validHistory(history) {
  if (!Array.isArray(history)) return [];
  return history.slice(-MAX_HISTORY_ITEMS).flatMap((item) => {
    if (!item || !["user", "assistant"].includes(item.role) || typeof item.content !== "string") return [];
    const content = item.content.trim().slice(0, 1800);
    return content ? [{ role: item.role === "assistant" ? "model" : "user", parts: [{ text: content }] }] : [];
  });
}

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get("Origin");
  if (origin && origin !== new URL(request.url).origin) {
    return json({ error: "Origem não permitida." }, 403);
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ error: "Envie uma solicitação JSON." }, 415);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "JSON inválido." }, 400);
  }

  const message = typeof body.message === "string" ? body.message.trim() : "";
  const exam = body.exam;
  if (!message) return json({ error: "Escreva uma pergunta." }, 400);
  if (message.length > MAX_MESSAGE_LENGTH) return json({ error: "Pergunta muito longa." }, 413);
  if (!["ENEM", "ETEC", "IF"].includes(exam)) return json({ error: "Trilha inválida." }, 400);
  if (typeof env.GEMINI_API_KEY !== "string" || !env.GEMINI_API_KEY.trim()) {
    return json({ error: "A conexão segura com a tutora ainda não foi configurada." }, 503);
  }

  const topic = typeof body.topic === "string" ? body.topic.trim().slice(0, 160) : "";
  const history = validHistory(body.history);
  const contents = [
    ...history,
    { role: "user", parts: [{ text: `Trilha atual: ${exam}. Assunto informado: ${topic || "não especificado"}.\n\nPergunta do estudante: ${message}` }] }
  ];

  try {
    const model = typeof env.LAYLA_GEMINI_MODEL === "string" && /^[a-zA-Z0-9._-]{1,80}$/.test(env.LAYLA_GEMINI_MODEL)
      ? env.LAYLA_GEMINI_MODEL
      : DEFAULT_MODEL;
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": env.GEMINI_API_KEY
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents,
        generationConfig: { maxOutputTokens: 700, temperature: 0.35 }
      })
    });
    if (!response.ok) {
      return json({ error: "A tutoria está temporariamente indisponível." }, 503);
    }
    const result = await response.json();
    const answer = result?.candidates?.[0]?.content?.parts
      ?.map((part) => typeof part.text === "string" ? part.text : "")
      .filter(Boolean)
      .join("\n")
      .trim();
    if (!answer) return json({ error: "O modelo não retornou uma resposta válida." }, 502);
    return json({ answer, source: "layla-tutor" });
  } catch {
    return json({ error: "A tutoria está temporariamente indisponível." }, 503);
  }
}
