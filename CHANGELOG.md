# Changelog

The short version for visitors is in `src/data/changelog.ts`.

## Unreleased

- Pine Labs: specific work added to the site and resume; Vantiva resume points shortened to keep it on one page
- Lisa: daily limit of 200 questions across all visitors
- Lisa: knows the skills list, project highlights and technologies, and that the AI agent was a freelance project
- v0.3 archive: corrected project claims, the Vantiva end date and the availability and uptime labels

## v0.4 - December 2026

### Added
- neu components: buttons, tabs, project filters, theme switch and form fields
- Version footer with "What's new" and a link to the v0.3 design at `/v0.3/`
- Pine Labs role; Vantiva ends in October 2026
- Resume source in `resume/resume.html`, and a rebuilt PDF
- This changelog, a README and [docs/lisa.md](docs/lisa.md)

### Changed
- Lisa's backend is now a Cloudflare Worker (`worker/`), replacing `functions/api/chat.ts`, which used the Cloudflare Pages format
- Lisa uses `gemini-3.5-flash-lite`, because `gemini-2.0-flash` was shut down in June 2026
- Lisa's instructions moved from the browser to the server; origin, size and rate limits added
- Lisa starts closed
- Project claims reworded to match what was confirmed
- React 18 to 19, Tailwind CSS 3 to 4, colours moved into shared names in `src/index.css`
- Node pinned to 22

### Fixed
- GitHub and LinkedIn links
- Gen AI filter showing unrelated projects
- Wrong icons on three skill tabs
- Deliverable cards not working with a keyboard, and restarting too early after repeated clicks

### Removed
- Phone number from the site, resume and chat assistant
- Unused packages: `canvas-confetti`, `autoprefixer`

## v0.3 - September to November 2026
- Lisa added, with a Gemini backend
- Content synced with the resume, and the resume PDF hosted on the site
- New AK favicon

## v0.1 and v0.2 - August 2026
- First release, light and dark themes, GitHub Pages deployment
