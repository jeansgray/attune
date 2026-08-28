# Attune — Production launch runbook

Goal: public web live ASAP → ads → App Store when Apple/Google accounts are ready.

## Architecture (production)

| Piece | Host | Notes |
|-------|------|--------|
| Web (`apps/web`) | **Vercel** | Auto-deploy from `main` |
| API (`apps/api`) | **Railway** | Postgres + NestJS |
| Mobile | Expo EAS later | Needs Apple Developer + Play Console |

```mermaid
flowchart LR
  Ads[Instagram_Ads] --> Web[Vercel_Web]
  Web --> API[Railway_API]
  API --> DB[(Railway_Postgres)]
  Stripe[Stripe] --> API
  Mobile[Expo_later] --> API
```

## 1) Accounts to create (you)

1. [Vercel](https://vercel.com) — sign in with GitHub `jeansgray`
2. [Railway](https://railway.app) — sign in with GitHub
3. [Stripe](https://dashboard.stripe.com) — create products `attune_plus_monthly` / `attune_plus_yearly`
4. Custom domain (optional but strongly recommended for ads) — e.g. `attune.company`

## 2) Deploy API + database (Railway)

```bash
# Install CLI once
npm i -g @railway/cli
railway login
cd apps/api
railway init   # create project "attune-api"
railway add --database postgres
railway up
```

Set Railway variables:

```
JWT_SECRET=<long-random-string>
JWT_EXPIRES_IN=7d
CORS_ORIGIN=https://YOUR_VERCEL_DOMAIN,https://attune.company
WEB_URL=https://YOUR_VERCEL_DOMAIN
NODE_ENV=production
ALLOW_DEV_BILLING=false
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRICE_MONTHLY=price_...
STRIPE_PRICE_YEARLY=price_...
DATABASE_URL=<auto from Railway Postgres>
```

Run migrate + seed once:

```bash
railway run npx prisma migrate deploy
railway run npx prisma db seed   # optional demo users — remove before heavy ads if you want
```

Public API URL will look like: `https://attune-api-production.up.railway.app`

## 3) Deploy web (Vercel) — fix “No Next.js version detected”

This is a **monorepo**. Next.js lives in `apps/web/package.json`, not the repo root.

### In the Vercel dashboard

1. Open your project → **Settings → General**
2. **Root Directory** → click **Edit** → set to `apps/web` → Save  
   (This is the fix for “No Next.js version detected.”)
3. **Settings → Build & Development Settings** (should auto-detect Next.js once root is `apps/web`):
   - Framework Preset: **Next.js**
   - Install Command: `cd ../.. && pnpm install` (override ON)
   - Build Command: `cd ../.. && pnpm --filter @attune/shared build && pnpm --filter @attune/web build` (override ON)
   - Output Directory: leave default (`.next`)
4. Under Root Directory, enable **Include source files outside of the Root Directory in the Build Step** if shown
5. **Settings → Environment Variables** (Production):
   ```
   NEXT_PUBLIC_API_URL=https://YOUR_RAILWAY_API_URL
   ```
   (You can temporarily use a placeholder; the site will load, but login/discover need the real API.)
6. **Deployments → Redeploy** (or push a new commit)

Config in repo: [`apps/web/vercel.json`](../apps/web/vercel.json)

## 4) Stripe webhooks

Endpoint: `https://YOUR_RAILWAY_API_URL/api/billing/stripe/webhook`

Events:

- `checkout.session.completed`
- `customer.subscription.updated`
- `customer.subscription.deleted`

## 5) Go-live checklist

- [x] Privacy/terms/AUP live at `/privacy`, `/terms`, and `/aup`
- [x] Support POC at `/support` with `support@attune.company`, `privacy@attune.company`, `safety@attune.company`
- [ ] `ALLOW_DEV_BILLING=false`
- [ ] Test register → onboarding → discover → like → match → chat
- [ ] Test Plus checkout (Stripe test mode first, then live)
- [ ] Custom domain + HTTPS
- [ ] Instagram bio points to production URL
- [ ] Start ads with $10–20/day using [INSTAGRAM_MARKETING.md](./INSTAGRAM_MARKETING.md)

## 6) App Store (parallel track)

Follow [STORE_LAUNCH.md](./STORE_LAUNCH.md). Web can make money via Stripe while mobile review is pending.

## Money path (realistic order)

1. **Week 0:** Production web + Stripe live  
2. **Week 1:** Instagram organic + light ads → waitlist/signups  
3. **Week 2–4:** Convert free → Attune Plus; iterate creative  
4. **When Apple ready:** EAS submit iOS/Android via RevenueCat  

Dating/friendship apps need density — ads + retention matter more than features at first. Focus on one city or niche (e.g. AuDHD adults) before going broad.
