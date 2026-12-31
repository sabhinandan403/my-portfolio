# Changelog

The short version for visitors is in `src/data/changelog.ts`.

## v0.7 - December 2026

v0.6, a stronger neu look, was built but never released.

### Added
- Payment sorting machine on the first screen (`src/lib/sorter.ts`, `src/components/Machine.tsx`). Visitors send a payment, a duplicate or a wrong amount. All payments are made up
- 7 seconds against 50 milliseconds, timed for real in the browser
- Toy version of the AI agent, with made-up data, that refuses to delete anything
- Day and night colours in `src/styles/site.css`. Everyone starts in day

### Changed
- New design for every section, the resume window and Lisa. Lisa's answers and Worker code are unchanged
- One typeface, Anek Latin, served from the site instead of Google Fonts
- Case studies rewritten as before, what I built, and now

### Removed
- neu components and theme, and the `radix-ui`, `class-variance-authority`, `clsx` and `tailwind-merge` packages
- Journey rail

## v0.5 - December 2026

### Added
- Contact form that sends through Web3Forms once `contactFormKey` is set in `src/data/portfolioData.ts`. Until then it opens the visitor's email app, and says so
- Preview image (`public/og.png`) and tags for shared links
- "Show all" button on long job lists

### Changed
- New headline and intro; payments shown first in the numbers, and Experience moved above Deliverables
- Projects section shows only work that Deliverables doesn't cover, so its filter was removed
- Text is at least 12px, reading text is 14px, and accent and grey colours meet the WCAG AA contrast level
- "Verified" and "Validated" labels replaced with plain ones; API result shown as 50 ms instead of 40 ms
- Chat button is an icon on phones

### Removed
- Skill percentages, which were self-ratings

### Added earlier, after v0.4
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
