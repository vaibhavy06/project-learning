# Dhruvi Mittal Portfolio

A cinematic, editorial Next.js portfolio for Dhruvi Mittal — full-stack developer, AI engineer and Co-Founder of Shudveta IT Solutions.

## Stack

- Next.js App Router + React + TypeScript
- Tailwind CSS v4
- Framer Motion
- React Icons + Sonner
- OpenNext Cloudflare deployment configuration

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Contact form

The contact form posts to `/api/contact`, validates the payload, rate-limits requests and stores submissions in Airtable.

Create `.env` from `.env.example`:

```bash
AIRTABLE_TOKEN=pat_your_token_here
AIRTABLE_BASE_ID=app_your_base_id_here
AIRTABLE_TABLE_NAME=Contacts
```

For Cloudflare/OpenNext deployments, configure the same variables as Worker secrets/vars in the Cloudflare environment.

## Useful commands

```bash
npm run lint
npm run build
npm run preview
npm run deploy
```

`npm run preview` builds the OpenNext Cloudflare worker and runs the Wrangler preview. `npm run deploy` builds and deploys it.

## Content source

Portfolio content is centralized in `data/portfolio.ts`. Resume content remains in `data/resume-data.ts`. Project imagery is optimized under `public/images/`.
# project-learning
