const DEFAULT_MODEL = "@cf/zai-org/glm-4.7-flash";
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
    return content ? [{ role: item.role, content }] : [];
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
  if (!env.AI || typeof env.AI.run !== "function") {
    return json({ error: "Tutoria ainda não configurada." }, 503);
  }

  const topic = typeof body.topic === "string" ? body.topic.trim().slice(0, 160) : "";
  const history = validHistory(body.history);
  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    { role: "system", content: `Trilha atual: ${exam}. Assunto informado: ${topic || "não especificado"}.` },
    ...history,
    { role: "user", content: message }
  ];

  try {
    const result = await env.AI.run(env.LAYLA_TUTOR_MODEL || DEFAULT_MODEL, {
      messages,
      max_tokens: 700,
      temperature: 0.35
    });
    const answer = result?.choices?.[0]?.message?.content || result?.response;
    if (typeof answer !== "string" || !answer.trim()) {
      return json({ error: "O modelo não retornou uma resposta válida." }, 502);
    }
    return json({ answer: answer.trim(), source: "layla-tutor" });
  } catch {
    return json({ error: "A tutoria está temporariamente indisponível." }, 503);
  }
}
