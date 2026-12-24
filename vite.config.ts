import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';
import { existsSync, readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';

/** Runs the Cloudflare Worker's own handler on /api/chat during `npm run dev`. */
function lisaDevServer(): Plugin {
  return {
    name: 'lisa-dev-server',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        try {
          const chunks: Buffer[] = [];
          for await (const chunk of req) chunks.push(chunk as Buffer);

          const origin = req.headers.origin ?? '';
          const vars = existsSync('.dev.vars') ? parseEnv(readFileSync('.dev.vars', 'utf8')) : {};
          const wrangler = readFileSync('wrangler.jsonc', 'utf8');
          const model = /"GEMINI_MODEL":\s*"([^"]+)"/.exec(wrangler)?.[1] ?? '';

          const { handleRequest } = await server.ssrLoadModule('/worker/index.ts');
          const response: Response = await handleRequest(
            new Request('http://localhost/api/chat', {
              method: req.method,
              headers: { 'Content-Type': 'application/json', Origin: origin },
              body: req.method === 'POST' ? Buffer.concat(chunks) : undefined,
            }),
            {
              GEMINI_API_KEY: vars.GEMINI_API_KEY,
              GEMINI_MODEL: model,
              ALLOWED_ORIGINS: origin,
              LISA_LIMITER: { limit: async () => ({ success: true }) },
              // No daily limit on your own machine.
              DAILY_QUESTION_LIMIT: '1',
              LISA_DAILY: {
                idFromName: (name: string) => name,
                get: () => ({ fetch: async () => Response.json({ allowed: true }) }),
              },
            },
          );

          res.statusCode = response.status;
          response.headers.forEach((value, key) => res.setHeader(key, value));
          res.end(await response.text());
        } catch (error) {
          console.error('Lisa dev server:', error);
          res.statusCode = 500;
          res.end('{"error":"dev_server_failed"}');
        }
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), lisaDevServer()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: { port: 9899, open: false },
});
