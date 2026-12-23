interface D1Database {
  prepare(query: string): {
    bind(...values: unknown[]): { run(): Promise<unknown> };
  };
}

interface Env { DB: D1Database }
interface PagesContext { request: Request; env: Env }

function json(body: Record<string, string>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

export const onRequestPost = async ({ request, env }: PagesContext): Promise<Response> => {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ error: "Expected a JSON request." }, 415);
  }

  let input: Record<string, unknown>;
  try {
    input = await request.json() as Record<string, unknown>;
  } catch {
    return json({ error: "Invalid request body." }, 400);
  }

  // Quietly accept honeypot submissions without storing them.
  if (typeof input.website === "string" && input.website.trim()) return json({ ok: "true" }, 200);

  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  const company = typeof input.company === "string" ? input.company.trim() : "";
  const topic = typeof input.topic === "string" ? input.topic.trim() : "";
  const details = typeof input.details === "string" ? input.details.trim() : "";
  const kind = input.kind === "project" ? "project" : input.kind === "contact" ? "contact" : "";

  if (!name || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || company.length > 160 || !topic || topic.length > 80 || details.length < 10 || details.length > 4000 || !kind) {
    return json({ error: "Please check the required fields and try again." }, 400);
  }

  try {
    await env.DB.prepare(
      "INSERT INTO inquiries (id, kind, name, email, company, topic, details) VALUES (?, ?, ?, ?, ?, ?, ?)",
    ).bind(crypto.randomUUID(), kind, name, email, company, topic, details).run();
    return json({ ok: "true" }, 201);
  } catch {
    return json({ error: "We could not save this inquiry." }, 500);
  }
};

export const onRequestGet = (): Response => new Response("Method not allowed", {
  status: 405,
  headers: { Allow: "POST" },
});
