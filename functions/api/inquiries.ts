interface D1Database {
  prepare(query: string): { bind(...values: unknown[]): { run(): Promise<unknown> } };
}

interface Env {
  DB: D1Database;
  CF_ACCOUNT_ID?: string;
  CF_EMAIL_API_TOKEN?: string;
  INQUIRY_FROM_EMAIL?: string;
}

interface PagesContext { request: Request; env: Env }

const response = (body: Record<string, unknown>, status: number) => new Response(JSON.stringify(body), {
  status,
  headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
});

export const onRequestPost = async ({ request, env }: PagesContext): Promise<Response> => {
  if (!request.headers.get("content-type")?.includes("application/json")) return response({ error: "Expected JSON." }, 415);

  let input: Record<string, unknown>;
  try { input = await request.json() as Record<string, unknown>; }
  catch { return response({ error: "Invalid request." }, 400); }

  if (typeof input.website === "string" && input.website.trim()) return response({ ok: true }, 200);

  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  const company = typeof input.company === "string" ? input.company.trim() : "";
  const topic = typeof input.topic === "string" ? input.topic.trim() : "";
  const details = typeof input.details === "string" ? input.details.trim() : "";
  const kind = input.kind === "project" ? "project" : input.kind === "contact" ? "contact" : "";
  if (!kind || !name || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || company.length > 160 || !topic || topic.length > 80 || details.length < 10 || details.length > 4000) {
    return response({ error: "Please check the required fields." }, 400);
  }

  try {
    await env.DB.prepare("INSERT INTO inquiries (id, kind, name, email, company, topic, details) VALUES (?, ?, ?, ?, ?, ?, ?)")
      .bind(crypto.randomUUID(), kind, name, email, company, topic, details).run();
  } catch {
    return response({ error: "We could not save this inquiry." }, 500);
  }

  let notificationSent = false;
  if (env.CF_ACCOUNT_ID && env.CF_EMAIL_API_TOKEN && env.INQUIRY_FROM_EMAIL) {
    try {
      const emailResponse = await fetch(`https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/email/sending/send`, {
        method: "POST",
        headers: { Authorization: `Bearer ${env.CF_EMAIL_API_TOKEN}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          to: "hello@avyanova.com",
          from: env.INQUIRY_FROM_EMAIL,
          subject: `${kind === "project" ? "Project inquiry" : "Contact inquiry"}: ${topic}`,
          text: `A new website inquiry was submitted.\n\nName: ${name}\nEmail: ${email}\nCompany: ${company || "Not provided"}\nTopic: ${topic}\n\nMessage:\n${details}`,
          headers: { "Reply-To": email },
        }),
      });
      notificationSent = emailResponse.ok;
      if (!notificationSent) {
        const providerResponse = (await emailResponse.text()).slice(0, 2000);
        console.warn("Cloudflare Email Sending rejected inquiry notification.", {
          status: emailResponse.status,
          response: providerResponse,
        });
      }
    } catch (error) {
      console.warn("Cloudflare Email Sending request failed.", {
        error: error instanceof Error ? error.message : "Unknown fetch error",
      });
    }
  } else {
    const missing = [
      !env.CF_ACCOUNT_ID && "CF_ACCOUNT_ID",
      !env.CF_EMAIL_API_TOKEN && "CF_EMAIL_API_TOKEN",
      !env.INQUIRY_FROM_EMAIL && "INQUIRY_FROM_EMAIL",
    ].filter(Boolean);
    console.warn("Inquiry saved without attempting email notification; configuration is missing.", missing);
  }

  return response({ ok: true, notificationSent }, 201);
};
