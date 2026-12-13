// "Get my AI plan" on the homepage hero. The visitor describes a business problem and gets three short
// steps back from Claude. Runs on the server only: the API key never reaches the browser.
// Without ANTHROPIC_API_KEY (or if the API fails) it answers { fallback: true } and the box sends the
// visitor to /contact instead, so the page never shows a fake answer.

export const runtime = "nodejs";

const model = "claude-haiku-5-5";
const maxInput = 600;
const minInput = 10;
const windowMs = 10 * 60 * 1000;
const maxPerWindow = 8;

const systemPrompt = `You are the AI planning assistant on the website of Dawood Technologies, a software company that deploys AI agents, automation and custom software for businesses.
Most visitors run businesses in Pakistan (WhatsApp-first sales, cash on delivery, credit/udhaar, FBR invoicing, multiple branches), so make the plan practical for that context when it fits.
The visitor describes a business problem. Reply with exactly 3 numbered steps (lines starting "1.", "2.", "3." using these Western digits), each one plain-language sentence under 22 words, showing how AI agents, automation or software could solve it.
Reply in the language the visitor wrote in: English, Urdu script or Roman Urdu.
Rules: no prices, no timelines, no guarantees or promised results, no client names, no markdown, nothing before or after the 3 lines.
If the message is not about a business problem, reply with exactly: NOT_BUSINESS`;

// Best-effort limiter per server instance; the Anthropic console spending limit is the hard cap.
const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= maxPerWindow) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return json({ error: "forbidden" }, 403);

  let problem = "";
  let trap = "";
  try {
    const body = (await request.json()) as { problem?: unknown; website?: unknown };
    problem = typeof body.problem === "string" ? body.problem.trim() : "";
    trap = typeof body.website === "string" ? body.website : "";
  } catch {
    return json({ error: "invalid" }, 400);
  }
  if (trap) return json({ error: "invalid" }, 400);
  if (problem.length < minInput || problem.length > maxInput) return json({ error: "length" }, 400);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return json({ error: "rate" }, 429);

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return json({ fallback: true });

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": apiKey, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model, max_tokens: 300, system: systemPrompt, messages: [{ role: "user", content: problem }] }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) return json({ fallback: true });
    const data = (await response.json()) as { content?: { type: string; text?: string }[] };
    const text = (data.content ?? []).filter((part) => part.type === "text").map((part) => part.text ?? "").join("\n").trim();
    if (text.includes("NOT_BUSINESS")) return json({ notBusiness: true });
    const steps = text
      .split("\n")
      .map((line) => line.trim().match(/^[1-3][.)]\s*(.+)$/)?.[1]?.trim())
      .filter((step): step is string => Boolean(step))
      .slice(0, 3);
    if (steps.length !== 3) return json({ fallback: true });
    return json({ steps });
  } catch {
    return json({ fallback: true });
  }
}
