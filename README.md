# Abhinandan Kumar - Portfolio

Personal portfolio website with Lisa, a chat assistant that answers questions about my work.

- **Live site:** https://sabhinandan403.github.io/my-portfolio/
- **Changes in each version:** [CHANGELOG.md](CHANGELOG.md)
- **How Lisa works:** [docs/lisa.md](docs/lisa.md)

## Stack

React 19, TypeScript, Vite 6, Tailwind CSS 4 and the Anek Latin typeface (OFL).
Lisa's backend is a Cloudflare Worker that calls the Gemini API.

## Run it locally

Needs Node 22.19 or newer (`.node-version` pins the version).

```bash
npm install
npm run dev        # http://localhost:9899
```

Lisa gives saved answers until you add a Gemini key. See [docs/lisa.md](docs/lisa.md#test-lisa-locally).

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site, with Lisa's backend at `/api/chat` |
| `npm run build` | Type-checks and builds the site into `dist/` |
| `npm run preview` | Serves the built site |
| `npm run lisa:dev` | Runs only Lisa's Worker, in Cloudflare's local runtime |
| `npm run lisa:deploy` | Deploys Lisa's Worker by hand |

## Where things are

| Path | Contents |
|---|---|
| `src/data/portfolioData.ts` | Experience, projects, skills, links. **Edit content here first** |
| `src/data/changelog.ts` | Version number and "What's new" list in the footer |
| `src/components/` | Page sections and the chat window |
| `src/lib/sorter.ts` | The payment sorting machine: movement and drawing |
| `src/styles/site.css` | Design: colours for day and night, and every section |
| `src/index.css` | Font, and Tailwind colours for the resume window |
| `worker/` | Lisa's backend and instructions |
| `wrangler.jsonc` | Cloudflare settings for Lisa |
| `public/og.png` | Image shown when the site is shared. A 1200 x 630 screenshot of the first screen |
| `resume/resume.html` | Source of the resume PDF |
| `public/v0.3/` | Built copy of the previous design |

Case study text is in `src/components/Results.tsx`, some project text is in `src/components/Projects.tsx`, and Lisa's saved answers are in `src/components/LisaChatWidget.tsx`. Check these when a job or project changes.

**Updating the resume:** edit `resume/resume.html`, open it in Chrome, print to PDF (Letter size, no headers or footers) and save it as `public/Abhinandan_Kumar_Resume.pdf`.

## Contact form

The form needs a free [Web3Forms](https://web3forms.com) access key:

1. Enter your email address on their site. The key arrives by email.
2. Paste it into `contactFormKey` in `src/data/portfolioData.ts`. This key is meant to be public, unlike the Gemini key.
3. After deploying, send yourself a test message.

Without a key, the button opens a draft in the visitor's email app.

## How it deploys

A merge to `main` starts two separate deployments:

| | Website | Lisa's backend |
|---|---|---|
| Host | GitHub Pages | Cloudflare Workers |
| Started by | `.github/workflows/deploy.yml` | Cloudflare Workers Builds, connected to this repo |
| Settings | The workflow file | `wrangler.jsonc` |
| If it fails | The previous site stays online | The previous Worker stays online and Lisa gives saved answers |

Neither one can break the other.

### Making a change

1. Create a branch, such as `feat/...` or `fix/...`. Never push straight to `main` (see `GEMINI.md`).
2. Run `npm run build` and check the site locally.
3. Open a pull request and look at its checks.
4. Merge. The site updates when the "Deploy Portfolio to GitHub Pages" workflow finishes.

To undo a release, revert the merge on GitHub. The site then deploys again.
