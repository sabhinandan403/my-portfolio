/** The two storage calls used here, so the project needs no extra type package. */
interface CounterStorage {
  get<T>(key: string): Promise<T | undefined>;
  put(key: string, value: unknown): Promise<void>;
}

interface Count {
  day: string;
  used: number;
}

/**
 * Counts the questions sent to Gemini each day, across all visitors.
 * Cloudflare runs a single copy of this object and holds back other requests
 * while storage is busy, so two visitors can't both take the last question.
 */
export class DailyLimit {
  constructor(private readonly state: { storage: CounterStorage }) {}

  async fetch(request: Request): Promise<Response> {
    const max = Number(new URL(request.url).searchParams.get('max'));
    const day = new Date().toISOString().slice(0, 10); // The day changes at midnight UTC.
    const saved = await this.state.storage.get<Count>('count');
    const used = saved?.day === day ? saved.used : 0;

    // Also refuses when max is missing or not a number.
    if (!(used < max)) return Response.json({ allowed: false });

    await this.state.storage.put('count', { day, used: used + 1 });
    return Response.json({ allowed: true });
  }
}

export interface DailyLimitBinding {
  idFromName(name: string): unknown;
  get(id: unknown): { fetch(url: string): Promise<Response> };
}

/** Uses up one of today's questions. Returns false when none are left. */
export async function takeDailyQuestion(binding: DailyLimitBinding, max: string): Promise<boolean> {
  const counter = binding.get(binding.idFromName('all-visitors'));
  const response = await counter.fetch(`https://daily-limit/?max=${encodeURIComponent(max)}`);
  if (!response.ok) throw new Error(`Daily limit counter returned ${response.status}`);
  return ((await response.json()) as { allowed: boolean }).allowed;
}
