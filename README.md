# Gedipudi Darshani — Engineering & Research Portfolio

Personal portfolio for **Gedipudi Darshani**: AI & Data Science engineer, deep learning researcher, distributed systems builder.
Live: <https://gedipudidarshani.vercel.app>

## Stack

- **Next.js** (App Router) + strict **TypeScript**
- **Tailwind CSS v4** with CSS-variable design tokens (dark default, light toggle, WCAG AA contrast)
- **IBM Plex Sans** + **JetBrains Mono** via `next/font/google`, icons from `lucide-react`
- **Zod** validation, **Resend** email delivery for the contact form
- `Ctrl/⌘ + K` command palette, responsive mobile navigation, Open Graph image + sitemap + robots

## Project structure

```
src/
  data/portfolio.ts        # ALL content: profile, projects, timeline, skills (edit this to update the site)
  app/                     # layout, page, /api/contact, OG image, robots, sitemap
  components/              # modular UI sections (Hero, Projects, Timeline, Contact, ...)
  lib/                     # theme store, palette event, shared contact schema
public/resume.pdf          # PLACEHOLDER: replace with your real résumé
```

## Local setup

```bash
npm install
cp .env.example .env.local   # optional, see below
npm run dev                  # http://localhost:3000
```

Quality checks (both must pass cleanly):

```bash
npm run lint
npm run build
```

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | No | Resend API key. |
| `CONTACT_TO_EMAIL` | No | Inbox that receives messages (e.g. `gedipudidarshani@gmail.com`). |
| `CONTACT_FROM_EMAIL` | No | Verified sender. Defaults to `onboarding@resend.dev`, which Resend only lets deliver to your own account email. |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical URL for metadata. Defaults to the live URL. |

If `RESEND_API_KEY` or `CONTACT_TO_EMAIL` is unset, `/api/contact` responds `503` with `fallback: true` and the form opens a
prefilled `mailto:gedipudidarshani@gmail.com` message instead, so the form always works.

### Contact form protections

- Zod validation on client and server (shared schema in `src/lib/contact-schema.ts`)
- Hidden honeypot field (`website`); bots get a silent fake success
- In-memory rate limit: 5 requests / 10 min / IP. This is per server instance; on serverless use a shared store (e.g. Upstash Redis) for strict limits.

## Résumé

`/resume.pdf` currently serves a placeholder page so the link never 404s. Replace `public/resume.pdf` with your real file.

## Deploy to Vercel

1. Go to <https://vercel.com/new> and import `Gedipudidarshani/darshani-portfolio`.
2. (Optional) Add `RESEND_API_KEY` and `CONTACT_TO_EMAIL` under **Environment Variables**.
3. Click **Deploy**, then set the domain to `gedipudidarshani.vercel.app` under **Settings → Domains**.
