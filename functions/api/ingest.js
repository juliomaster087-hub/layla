const MAX_PDF_BYTES = 15 * 1024 * 1024;
const ALLOWED_HOSTS = new Set([
  "gov.br",
  "www.gov.br",
  "vestibulinho.etec.sp.gov.br",
  "fatweb.s3.amazonaws.com",
  "bkpsitecpsnew.blob.core.windows.net",
  "download.inep.gov.br",
  "riep.inep.gov.br",
  "concurso2.fundacaocefetminas.org.br",
  "concurso30.fundacaocefetminas.org.br",
  "processoseletivo.ifsp.edu.br",
  "www.ifsp.edu.br",
  "ifsp.edu.br"
]);

const QUESTION_SCHEMA = {
  type: "OBJECT",
  properties: {
    sourceId: { type: "STRING" },
    questions: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          questionNumber: { type: "INTEGER" },
          sourcePage: { type: "INTEGER" },
          statement: { type: "STRING" },
          options: { type: "ARRAY", items: { type: "STRING" } },
          subject: { type: "STRING" },
          topic: { type: "STRING" },
          skill: { type: "STRING" },
          difficulty: { type: "STRING", enum: ["low", "medium", "high", "uncertain"] },
          answerKey: { type: "STRING", nullable: true },
          explanation: { type: "STRING" },
          extractionConfidence: { type: "NUMBER" }
        },
        required: ["questionNumber", "sourcePage", "statement", "options", "subject", "topic", "skill", "difficulty", "answerKey", "explanation", "extractionConfidence"]
      }
    }
  },
  required: ["sourceId", "questions"]
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

function toBase64(bytes) {
  let binary = "";
  const chunkSize = 0x8000;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
  }
  return btoa(binary);
}

function isAllowedHost(hostname) {
  return ALLOWED_HOSTS.has(hostname) || hostname.endsWith(".gov.br");
}

export async function onRequestPost({ request, env }) {
  if (!env.LAYLA_INGEST_TOKEN) {
    return json({ error: "Processamento ainda não configurado: falta o segredo LAYLA_INGEST_TOKEN no Cloudflare Pages." }, 503);
  }
  if (request.headers.get("Authorization") !== `Bearer ${env.LAYLA_INGEST_TOKEN}`) {
    return json({ error: "Acesso não autorizado." }, 401);
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ error: "Envie uma solicitação JSON." }, 415);
  }

  let body;
  try { body = await request.json(); } catch { return json({ error: "JSON inválido." }, 400); }

  const sourceId = typeof body.sourceId === "string" ? body.sourceId.trim().slice(0, 80) : "";
  const pdfUrl = typeof body.pdfUrl === "string" ? body.pdfUrl : "";
  if (!/^[a-z0-9-]{3,80}$/i.test(sourceId)) return json({ error: "Identificador da prova inválido." }, 400);

  let url;
  try { url = new URL(pdfUrl); } catch { return json({ error: "URL do PDF inválida." }, 400); }
  if (url.protocol !== "https:" || !isAllowedHost(url.hostname)) {
    return json({ error: "A origem precisa ser um domínio institucional autorizado." }, 400);
  }
  if (typeof env.GEMINI_API_KEY !== "string" || !env.GEMINI_API_KEY.trim()) {
    return json({ error: "A chave GEMINI_API_KEY não está configurada no servidor." }, 503);
  }

  try {
    const pdfResponse = await fetch(url.toString(), { redirect: "manual", headers: { "Accept": "application/pdf" } });
    if (!pdfResponse.ok) return json({ error: `Não foi possível obter o PDF da fonte (HTTP ${pdfResponse.status}).` }, 502);
    if (pdfResponse.status >= 300 && pdfResponse.status < 400) return json({ error: "A fonte redirecionou o arquivo. Confirme o link oficial antes de continuar." }, 400);
    const contentType = pdfResponse.headers.get("content-type") || "";
    const declaredSize = Number(pdfResponse.headers.get("content-length") || 0);
    if (declaredSize > MAX_PDF_BYTES) return json({ error: "PDF acima do limite de 15 MB por lote." }, 413);
    if (!contentType.toLowerCase().includes("pdf")) return json({ error: "O endereço não retornou um arquivo PDF." }, 415);

    const bytes = new Uint8Array(await pdfResponse.arrayBuffer());
    if (!bytes.length || bytes.length > MAX_PDF_BYTES) return json({ error: "Arquivo vazio ou acima do limite de 15 MB." }, 413);
    if (bytes[0] !== 0x25 || bytes[1] !== 0x50 || bytes[2] !== 0x44 || bytes[3] !== 0x46) {
      return json({ error: "O conteúdo recebido não tem assinatura válida de PDF." }, 415);
    }

    const model = typeof env.LAYLA_GEMINI_MODEL === "string" && /^[a-zA-Z0-9._-]{1,80}$/.test(env.LAYLA_GEMINI_MODEL)
      ? env.LAYLA_GEMINI_MODEL
      : "gemini-3.8-flash";
    const prompt = [
      "Extraia as questões desta prova para uma base educacional estruturada.",
      "Transcreva fielmente enunciados e alternativas; preserve acentos, símbolos, fórmulas e referências a imagens.",
      "Não invente trechos ilegíveis. Se faltar informação, indique isso no texto e reduza extractionConfidence.",
      "Informe a página impressa ou, se indisponível, a página física do PDF, começando em 1.",
      "Classifique disciplina, assunto, habilidade e dificuldade com prudência.",
      "Não deduza gabarito: answerKey deve ser null, exceto se a resposta estiver explicitamente indicada no próprio documento.",
      "Não gere explicações especulativas; quando não houver base suficiente, deixe explanation vazio.",
      "Marque confiança entre 0 e 1. A revisão humana será obrigatória."
    ].join(" ");

    const geminiResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
      body: JSON.stringify({
        contents: [{
          role: "user",
          parts: [
            { inlineData: { mimeType: "application/pdf", data: toBase64(bytes) } },
            { text: prompt }
          ]
        }],
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: QUESTION_SCHEMA,
          maxOutputTokens: 16000,
          temperature: 0.1
        }
      })
    });
    if (!geminiResponse.ok) {
      return json({ error: `O Gemini não concluiu a extração (HTTP ${geminiResponse.status}). Nenhum resultado foi gravado.` }, 502);
    }

    const result = await geminiResponse.json();
    const raw = result?.candidates?.[0]?.content?.parts?.map(part => part.text || "").join("").trim();
    if (!raw) return json({ error: "O Gemini não retornou questões estruturadas." }, 502);
    let extracted;
    try { extracted = JSON.parse(raw); } catch { return json({ error: "A resposta do Gemini não passou na validação JSON." }, 502); }
    if (!Array.isArray(extracted.questions)) return json({ error: "O resultado não contém uma lista de questões válida." }, 502);

    const questions = extracted.questions.filter(question =>
      Number.isInteger(question.questionNumber) &&
      question.questionNumber > 0 &&
      Number.isInteger(question.sourcePage) &&
      question.sourcePage > 0 &&
      typeof question.statement === "string" &&
      Array.isArray(question.options) &&
      question.options.length >= 2 &&
      question.options.every(option => typeof option === "string") &&
      typeof question.subject === "string" &&
      typeof question.topic === "string" &&
      typeof question.skill === "string" &&
      ["low", "medium", "high", "uncertain"].includes(question.difficulty) &&
      (question.answerKey === null || ["A", "B", "C", "D", "E"].includes(question.answerKey)) &&
      typeof question.extractionConfidence === "number" &&
      question.extractionConfidence >= 0 &&
      question.extractionConfidence <= 1
    ).map(question => ({ ...question, reviewStatus: "pending_review", sourceId }));

    if (!env.LAYLA_DB) return json({ error: "Banco de questões não está conectado." }, 503);
    const statements = questions.map(question => env.LAYLA_DB.prepare(`INSERT INTO questions (source_id, question_number, source_page, statement, options_json, subject, topic, skill, difficulty, answer_key, explanation, extraction_confidence, review_status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(source_id, question_number) DO UPDATE SET source_page=excluded.source_page, statement=excluded.statement, options_json=excluded.options_json, subject=excluded.subject, topic=excluded.topic, skill=excluded.skill, difficulty=excluded.difficulty, answer_key=excluded.answer_key, explanation=excluded.explanation, extraction_confidence=excluded.extraction_confidence, review_status=excluded.review_status`).bind(sourceId, question.questionNumber, question.sourcePage, question.statement, JSON.stringify(question.options), question.subject, question.topic, question.skill, question.difficulty, question.answerKey, question.explanation || "", question.extractionConfidence, "pending_review"));
    for (let i = 0; i < statements.length; i += 40) await env.LAYLA_DB.batch(statements.slice(i, i + 40));
    await env.LAYLA_DB.prepare(`INSERT INTO ingestion_jobs (source_id, status, extracted_count, pdf_url, processed_at, error) VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP, NULL) ON CONFLICT(source_id) DO UPDATE SET status=excluded.status, extracted_count=excluded.extracted_count, pdf_url=excluded.pdf_url, processed_at=CURRENT_TIMESTAMP, error=NULL`).bind(sourceId, "processed_pending_review", questions.length, url.toString()).run();

    return json({
      sourceId,
      processed: true,
      persisted: true,
      pdfBytes: bytes.length,
      extractedCount: questions.length,
      questions,
      nextStep: "Revisar a extração e conferir o gabarito oficial antes de importar no banco de simulados."
    });
  } catch {
    return json({ error: "Falha temporária ao baixar ou processar o documento. Nenhum resultado foi gravado." }, 503);
  }
}


// Endpoint temporário de disparo por URL com token de alta entropia. Remover após a carga inicial.
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const token = url.searchParams.get("token");
  const sourceId = url.searchParams.get("sourceId");
  const pdfUrl = url.searchParams.get("pdfUrl");
  if (!token || token !== env.LAYLA_INGEST_TOKEN) return json({ error: "Acesso não autorizado." }, 401);
  const postRequest = new Request(request.url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
    body: JSON.stringify({ sourceId, pdfUrl })
  });
  return onRequestPost({ request: postRequest, env });
}
