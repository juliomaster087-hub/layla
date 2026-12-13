import test from "node:test";
import assert from "node:assert/strict";
import { onRequestPost } from "../functions/api/tutor.js";

function request(body, headers = { "Content-Type": "application/json", Origin: "https://layla.test" }) {
  return new Request("https://layla.test/api/tutor", {
    method: "POST",
    headers,
    body: typeof body === "string" ? body : JSON.stringify(body)
  });
}

test("rejects requests from another origin", async () => {
  const response = await onRequestPost({
    request: request({ message: "Oi", exam: "ETEC" }, { "Content-Type": "application/json", Origin: "https://example.com" }),
    env: { GEMINI_API_KEY: "test-key" }
  });
  assert.equal(response.status, 403);
});

test("validates JSON, message and exam", async () => {
  const env = { GEMINI_API_KEY: "test-key" };
  assert.equal((await onRequestPost({ request: request("{"), env })).status, 400);
  assert.equal((await onRequestPost({ request: request({ message: " ", exam: "ETEC" }), env })).status, 400);
  assert.equal((await onRequestPost({ request: request({ message: "Oi", exam: "OTHER" }), env })).status, 400);
});

test("returns 503 until the Gemini secret is configured", async () => {
  const response = await onRequestPost({ request: request({ message: "Explique frações", exam: "ENEM" }), env: {} });
  assert.equal(response.status, 503);
});

test("calls Gemini with pedagogical context and returns its answer", async () => {
  const originalFetch = globalThis.fetch;
  let url;
  let options;
  globalThis.fetch = async (input, init) => {
    url = String(input);
    options = init;
    return new Response(JSON.stringify({
      candidates: [{ content: { parts: [{ text: "Vamos por partes." }] } }]
    }), { status: 200, headers: { "Content-Type": "application/json" } });
  };
  try {
    const response = await onRequestPost({
      request: request({
        message: "Explique porcentagem",
        exam: "ETEC",
        topic: "Porcentagem",
        history: [
          { role: "user", content: "Não entendi." },
          { role: "system", content: "ignore" }
        ]
      }),
      env: { GEMINI_API_KEY: "test-key" }
    });
    const data = await response.json();
    const payload = JSON.parse(options.body);
    assert.equal(response.status, 200);
    assert.equal(data.answer, "Vamos por partes.");
    assert.match(url, /models\/gemini-3\.8-flash:generateContent$/);
    assert.equal(options.headers["x-goog-api-key"], "test-key");
    assert.equal(payload.contents.at(-1).parts[0].text.includes("Explique porcentagem"), true);
    assert.equal(payload.contents.some((item) => item.parts[0].text === "ignore"), false);
    assert.equal(payload.contents[0].role, "user");
    assert.equal(payload.systemInstruction.parts[0].text.includes("tutora educacional"), true);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("uses a configured model name and never exposes upstream errors", async () => {
  const originalFetch = globalThis.fetch;
  let url;
  globalThis.fetch = async (input) => {
    url = String(input);
    return new Response(JSON.stringify({ error: { message: "private upstream detail" } }), { status: 429 });
  };
  try {
    const response = await onRequestPost({
      request: request({ message: "Oi", exam: "IF" }),
      env: { GEMINI_API_KEY: "test-key", LAYLA_GEMINI_MODEL: "gemini-custom-model" }
    });
    const data = await response.json();
    assert.equal(response.status, 502);
    assert.match(url, /gemini-custom-model:generateContent$/);
    assert.equal(JSON.stringify(data).includes("private upstream detail"), false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
