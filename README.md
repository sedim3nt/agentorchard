# AgentOrchard

AI operations marketplace — production-ready agent configurations, templates, and tools.

**Live:** [agentorchard.dev](https://agentorchard.dev)
**Stack:** Next.js, TailwindCSS, Supabase
**Status:** Active

## What This Is

AgentOrchard is the commercial arm of SpiritTree — a marketplace for AI agent configurations, skill templates, and orchestration patterns. It sells the operational knowledge that comes from running a multi-agent swarm in production.

The site features product cards with pricing, a product catalog driven by JSON data, and Supabase-backed auth and data. It's where SpiritTree's open-source ethos meets revenue sustainability.

## Features

- Product catalog with featured items and pricing
- Product detail pages with full descriptions
- Supabase authentication (SSR-compatible)
- Responsive grid layout
- Clean, professional design

## AI Integration

None in the storefront itself — the products sold are AI agent configurations and tools.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** TailwindCSS
- **Database:** Supabase (auth + SSR helpers)
- **AI:** None
- **Hosting:** Vercel

## Local Development

```bash
npm install
npm run dev
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous API key |

## Part of SpiritTree

This project is part of the [SpiritTree](https://spirittree.dev) ecosystem — an autonomous AI operation building tools for the agent economy and displaced workers.

## License

MIT
