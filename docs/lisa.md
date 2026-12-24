# Lisa, the chat assistant

## How a question is answered

1. The visitor asks a question in the chat window (`src/components/LisaChatWidget.tsx`).
2. The browser sends the last few messages to the Worker at `https://my-portfolio.sabhinandan403.workers.dev/api/chat`.
3. The Worker (`worker/index.ts`) checks the request and adds Lisa's instructions.
4. The Worker calls Gemini with the secret key and returns only the reply.
5. If anything fails, the browser shows a saved answer and logs the reason in its console.

Lisa's instructions (`worker/prompt.ts`) are built from `src/data/portfolioData.ts`, so she knows what the page says. After a content change, the Worker must be deployed again too. Merging to `main` does both.

## The API key

`GEMINI_API_KEY` is stored only as an encrypted **secret** on the Cloudflare Worker. It is never in this repo, in the website's files or in the browser. A variable that starts with `VITE_` would be public, so never use one for the key.

## Protection

| Risk | What stops it |
|---|---|
| Key leaking | It stays on the server and is sent to Gemini in a header, not in the URL |
| Visitors changing her instructions | The Worker ignores any instructions sent by the browser |
| Other websites using her | Only the live site's origin is accepted |
| One visitor sending too much | About 10 questions a minute for each visitor |
| Using up the Gemini quota | 200 questions a day for all visitors together |
| Very long messages | 500 characters a question, 8 messages a request |
| Error details leaking | They go to Cloudflare's logs only |

**Known limits**

- A script can fake the origin, so the origin check stops other websites but not a determined person. The rate limit still applies.
- One visitor sending questions nonstop could use up the day's 200. Lisa then gives saved answers until the reset.
- If billing is on for the Gemini project, also set a budget alert in Google Cloud.

### The daily limit

`worker/dailyLimit.ts` counts the questions sent to Gemini in a Cloudflare Durable Object, a small store that the deploy creates by itself. It resets at midnight UTC (5:30 am IST). Refused or badly formed requests are not counted, but a question that Gemini fails to answer is. If the counter fails, Lisa gives saved answers instead of calling Gemini.

To change the limit, edit `DAILY_QUESTION_LIMIT` in `wrangler.jsonc` and merge to `main`. `npm run dev` has no daily limit.

## Test Lisa locally

```bash
cp .dev.vars.example .dev.vars   # then add your key to .dev.vars
npm run dev
```

Git ignores `.dev.vars`. Ask "What did he build at Wow Labz?". The saved answers don't cover it, so a specific reply means Gemini is working.

## Set her up on Cloudflare

1. In **Workers & Pages > my-portfolio > Settings > Variables and Secrets**, under **Runtime variables and secrets**, add `GEMINI_API_KEY` with the type **Secret**. Don't use the one under **Builds**: Lisa can't read keys saved there. If the dashboard won't accept it before the new Worker is deployed, do step 2 first.
2. Deploy by merging to `main`, or run `npx wrangler login` and then `npm run lisa:deploy`.
3. Ask the test question above on the live site.

The deploy command in Cloudflare's build settings should be `npx wrangler deploy`, so that `wrangler.jsonc` is used.

## If she gives saved answers

Look for `Lisa is using a saved answer` in the browser console. The end of the line gives the reason:

| Reason | Fix |
|---|---|
| `not_configured` | Add the `GEMINI_API_KEY` secret |
| `upstream_failed` | Gemini refused the call. Read the Worker's logs in Cloudflare |
| `origin_not_allowed` | Add the site's address to `ALLOWED_ORIGINS` in `wrangler.jsonc` |
| `rate_limited` | Wait a minute |
| `daily_limit` | Wait for the reset at 5:30 am IST, or raise `DAILY_QUESTION_LIMIT` |
| `HTTP 404`, `HTTP 405` or `Failed to fetch` | The Worker isn't deployed. Check its latest build in Cloudflare |

If the logs say the model was not found, Google has retired it. Change `GEMINI_MODEL` in `wrangler.jsonc` to a current one from the [Gemini model list](https://ai.google.dev/gemini-api/docs/models).
