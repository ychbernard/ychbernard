# DealFlow AI — SaaS for Freelancers

A minimal SaaS web app that helps freelancers close deals faster:

- Input a client message and generate a professional reply
- Generate follow-up emails
- Generate proposal/quotation emails
- Send emails through Gmail API
- Save client conversation history in Supabase
- Monetize via Stripe subscriptions

## Stack

- Next.js (App Router)
- Supabase (DB + auth-ready)
- OpenAI API (email generation)
- Gmail API (sending)
- Stripe (subscription checkout + webhook)

## Quick start

1. Install dependencies:

```bash
npm install
```

2. Copy env template:

```bash
cp .env.example .env
```

3. Run DB schema in Supabase SQL editor:

```sql
-- supabase/schema.sql
```

4. Start dev server:

```bash
npm run dev
```

Visit `http://localhost:3000`.

### Quick demo

- Open `http://localhost:3000/demo`
- Click **Load Demo**
- Click **Generate**

If `OPENAI_API_KEY` is not set, the app uses a built-in fallback draft so you can still demo the full UX flow.

## Main workflow

1. Open `/dashboard`
2. Select email type (reply / follow-up / proposal)
3. Paste client message and click **Generate**
4. Review draft and click **Send via Gmail**

## API routes

- `POST /api/generate` — OpenAI generation + Supabase save
- `GET /api/gmail/oauth` — start Google OAuth flow
- `POST /api/gmail/send` — send generated email using Gmail API
- `POST /api/stripe/checkout` — create subscription checkout session
- `POST /api/stripe/webhook` — receive Stripe events

## Notes

- For production, store Gmail OAuth refresh/access tokens per user in Supabase.
- Add Supabase Auth UI/guards before production launch.
- Add Stripe customer + plan state synchronization in webhook logic.
