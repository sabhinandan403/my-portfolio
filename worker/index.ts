import { takeDailyQuestion, type DailyLimitBinding } from './dailyLimit';
import { buildSystemPrompt } from './prompt';

export { DailyLimit } from './dailyLimit';

export interface Env {
  /** Secret. Set it with `npx wrangler secret put GEMINI_API_KEY`. */
  GEMINI_API_KEY?: string;
  GEMINI_MODEL: string;
  /** Comma-separated origins allowed to call Lisa. */
  ALLOWED_ORIGINS: string;
  LISA_LIMITER: { limit(options: { key: string }): Promise<{ success: boolean }> };
  /** Most questions sent to Gemini in a day, across all visitors. */
  DAILY_QUESTION_LIMIT: string;
  LISA_DAILY: DailyLimitBinding;
}

interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

const MAX_BODY_CHARS = 16_000;
const MAX_TURNS = 8;
const MAX_QUESTION_CHARS = 500;
const MAX_REPLY_CHARS = 4_000;
const TIMEOUT_MS = 15_000;

function json(body: unknown, status: number, cors: HeadersInit): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...cors },
  });
}

/** Returns the conversation if it is well formed, otherwise null. */
function parseTurns(body: unknown): ChatTurn[] | null {
  const messages = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_TURNS) return null;

  const turns: ChatTurn[] = [];
  for (const m of messages) {
    if (!m || typeof m.text !== 'string' || (m.role !== 'user' && m.role !== 'model')) return null;
    const text = m.text.trim();
    if (!text || text.length > (m.role === 'user' ? MAX_QUESTION_CHARS : MAX_REPLY_CHARS)) return null;
    turns.push({ role: m.role, text });
  }
  if (turns[0].role !== 'user' || turns[turns.length - 1].role !== 'user') return null;
  return turns;
}

async function askGemini(env: Env, turns: ChatTurn[]): Promise<string> {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${env.GEMINI_MODEL}:generateContent`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY! },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: buildSystemPrompt() }] },
        contents: turns.map((t) => ({ role: t.role, parts: [{ text: t.text }] })),
        generationConfig: { temperature: 0.3, maxOutputTokens: 1024 },
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    },
  );

  if (!response.ok) {
    throw new Error(`Gemini ${response.status}: ${(await response.text()).slice(0, 500)}`);
  }

  const data = (await response.json()) as {
    candidates?: { finishReason?: string; content?: { parts?: { text?: string; thought?: boolean }[] } }[];
  };
  const candidate = data.candidates?.[0];
  const reply = (candidate?.content?.parts ?? [])
    .filter((p) => !p.thought)
    .map((p) => p.text ?? '')
    .join('')
    .trim();
  if (!reply) throw new Error(`Gemini returned no text (finishReason: ${candidate?.finishReason ?? 'none'})`);
  return reply;
}

export async function handleRequest(request: Request, env: Env): Promise<Response> {
  if (new URL(request.url).pathname !== '/api/chat') return json({ error: 'not_found' }, 404, {});

  const origin = request.headers.get('Origin') ?? '';
  const allowed = env.ALLOWED_ORIGINS.split(',').map((o) => o.trim());
  if (!allowed.includes(origin)) return json({ error: 'origin_not_allowed' }, 403, {});

  const cors = {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };

  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
  if (request.method !== 'POST') return json({ error: 'method_not_allowed' }, 405, cors);

  const visitor = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  const { success } = await env.LISA_LIMITER.limit({ key: visitor });
  if (!success) return json({ error: 'rate_limited' }, 429, cors);

  const raw = await request.text();
  if (raw.length > MAX_BODY_CHARS) return json({ error: 'too_large' }, 413, cors);

  let turns: ChatTurn[] | null = null;
  try {
    turns = parseTurns(JSON.parse(raw));
  } catch {
    // Handled below with the other malformed requests.
  }
  if (!turns) return json({ error: 'bad_request' }, 400, cors);

  if (!env.GEMINI_API_KEY) {
    console.error('Lisa: GEMINI_API_KEY is not set');
    return json({ error: 'not_configured' }, 503, cors);
  }

  try {
    // Checked last, so only questions that would reach Gemini are counted.
    // If the counter fails, Gemini isn't called, so the limit can't be skipped.
    if (!(await takeDailyQuestion(env.LISA_DAILY, env.DAILY_QUESTION_LIMIT))) {
      console.warn('Lisa: daily limit reached');
      return json({ error: 'daily_limit' }, 429, cors);
    }
    return json({ reply: await askGemini(env, turns) }, 200, cors);
  } catch (error) {
    // The detail goes to the Cloudflare log, not to the visitor.
    console.error('Lisa:', error instanceof Error ? error.message : error);
    return json({ error: 'upstream_failed' }, 502, cors);
  }
}

export default { fetch: handleRequest };
