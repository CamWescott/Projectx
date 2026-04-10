# EmailPilot

AI-powered cold email generator. Paste a prospect's LinkedIn or website, get a personalized 5-email outreach sequence with A/B subject lines.

## Features

- **Smart Prospect Scraping** — Extracts name, title, company, and industry from LinkedIn profiles and websites
- **5-Email Sequences** — Initial outreach, 3 follow-ups, and a breakup email
- **A/B Subject Lines** — Two subject line variants per email for split testing
- **Tone Control** — Professional, casual, or bold to match your voice
- **Sequence History** — All generated sequences saved in your dashboard
- **Usage-Based Pricing** — Free tier (5 sequences), Starter $19/mo (50), Pro $39/mo (unlimited)

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Prisma + SQLite
- **Auth**: NextAuth.js (credentials)
- **AI**: Claude API (Anthropic SDK)
- **Payments**: Stripe

## Getting Started

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Set up the database
npm run db:push

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | Prisma database URL (default: SQLite) |
| `NEXTAUTH_URL` | App URL for NextAuth |
| `NEXTAUTH_SECRET` | Random secret for JWT signing |
| `ANTHROPIC_API_KEY` | Anthropic API key for Claude |
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |
| `STRIPE_STARTER_PRICE_ID` | Stripe price ID for Starter plan |
| `STRIPE_PRO_PRICE_ID` | Stripe price ID for Pro plan |
