# MOHIT.OS — Portfolio

Retro CRT desktop portfolio for Mohit Nagarkar (AI/ML Engineer & Backend Developer). Built as a static Next.js export and deployed to GitHub Pages.

## Stack
- Next.js 16 (static export)
- React 19
- TypeScript
- Tailwind CSS 4
- Motion / Lenis

## Local development
```bash
npm ci
npm run dev
```

## Production build (static export)
```bash
npm run build
```
This generates the static site in `out/` (GitHub Pages artifact). The postbuild script adds compatibility aliases for exported route payloads.

## Production architecture
- **Frontend:** GitHub Pages static site (this repository, deployed from `main` via GitHub Actions).
- **Contact API:** Cloudflare Worker (`https://mohit-portfolio-contact.mohitnagarkar2005.workers.dev/api/contact`).
- **Email delivery:** Brevo transactional email API (server-side in the Worker; secrets stored as Cloudflare Worker secrets, not in this repo).

The contact form on GitHub Pages submits JSON to the Cloudflare Worker. GitHub Pages does not run server-side Node/API routes.

## Content/data
- Shared portfolio data: `lib/data.ts`
- Journal content: `lib/journal-data.ts`
- Master resume: `public/downloads/Mohit_Nagarkar_Master_Resume.pdf`
- Journal PDFs: `public/journal/`

## Notes
- Do not commit `.env.local` or secrets.
- Keep portfolio copy/claims aligned with source project evidence.
