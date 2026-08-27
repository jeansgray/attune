# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are neurodivergent adults (18+) seeking friendship and/or romance without masking pressure — autistic, ADHD, AuDHD, and other ND identities, plus ND-affirming allies who want the same norms. They arrive exhausted by apps that reward speed, loud venues, and neurotypical performance, and want connection that respects sensory needs, communication style, and social battery.

## Product Purpose

Attune is friends and dating for neurodivergent adults. Users build a Needs Profile, discover people ranked by compatibility on how they actually connect, match, and chat. Success means people form real friendships and/or romantic connections without performing neurotypical scripts — and that the product can sustain itself through Attune Plus and paid acquisition (Instagram ads) with an App Store path for iOS.

## Positioning

Matching is driven by a **Needs Profile** (sensory needs, communication/reply pace, social energy, parallel play, alone-together preferences, connection intent, special interests, dealbreakers) — not looks, swipe speed, or neurotype-as-score. Optional neurotype tags are identity, not the ranking input. Compatibility scores are estimates, not guarantees, and not medical advice. Community norms: direct communication, consent, no masking pressure.

## Operating Context

- **Web app (this surface):** full product at production/preview URLs (e.g. https://attune-web-jeansgray.vercel.app/) — marketing landing, auth, onboarding, discover, likes, matches/chat, Plus, settings, privacy/terms.
- **Growth:** Instagram organic + paid ads; calm, direct, specific voice — no “crush the dating game,” no competitor name-drops.
- **Mobile (sibling, not this surface):** Expo app aimed at App Store / Play via EAS; IAP via RevenueCat. Shared product truth; native store listing and screenshots are a launch dependency, not web UI work.
- **Monetization:** Freemium with Attune Plus; web billing via Stripe Checkout + Customer Portal.

## Capabilities and Constraints

**Confirmed:**
- Auth: email/password registration and login (18+ / birth year).
- Profiles: bio, photos (1–7), prompts (text/voice/video), optional neurotype tags, special interests, Needs Profile.
- Discover: compatibility-ranked like deck; free tier **5 likes/day**.
- Matches & messaging after mutual like.
- Attune Plus: unlimited likes, see who liked you, advanced needs filters, discover priority. Web prices **$14.99/mo**, **$99.99/yr** (Stripe).
- Safety: report, block, account delete.
- Legal: `/privacy`, `/terms` (contact still placeholder-oriented for launch).

**Launch / revenue goals (product intent, not yet all shipped as go-to-market complete):**
- Ship iOS via App Store (mobile app + store assets).
- Run Instagram ads toward signups and Plus conversion.
- Generate recurring revenue via Plus subscriptions.

**Must not fabricate:** real customer testimonials, press, logos, or metrics that do not exist yet.

**Terminology:** Needs Profile · neurotype tags · sensory needs · parallel play · alone-together · social battery · reply pace · special interests · Attune Plus · Discover · dealbreakers · ND-affirming · queerplatonic · slow burn.

## Brand Commitments

- **Name:** Attune (wordmark-as-text; no dedicated logo asset in repo yet).
- **Voice:** Calm, direct, specific. Celebrate special interests and recovery days. Avoid hype dating-app bravado and competitor mentions.
- **Taglines in use:** “Match on needs, not scripts.” / “Friends & dating for neurodivergent connection” / “Match on how you actually connect.”

## Evidence on Hand

- Product and launch docs: repo `README.md`, `docs/PRODUCTION.md`, `docs/STORE_LAUNCH.md`, `docs/INSTAGRAM_MARKETING.md`.
- Demo login (seeded): `you@attune.demo` / `password123` — synthetic users only.
- **Absent:** real testimonials, case studies, brand photography, logo files, App Store screenshots. Future marketing and store work must not invent social proof.

## Product Principles

1. **Needs over scripts** — Design and copy center how people connect (sensory, pace, energy, intent), never neurotypical dating performance.
2. **Honesty over hype** — No fabricated proof, fake urgency, or medical claims; compatibility is estimated fit.
3. **Consent and safety first** — Report/block, clear norms, and easy exit are part of the product, not afterthoughts.
4. **Battery-aware freemium** — Free use stays meaningful; Plus buys reach and clarity, not a different personality.
5. **One product, many doors** — Web, Instagram, and eventually App Store share the same truth and voice; surfaces differ in job, not in identity.

## Accessibility & Inclusion

Recommended bar for this product (owner-approved): target **WCAG 2.2 Level AA** on web; honor **`prefers-reduced-motion`**; support clear focus states, sufficient contrast, and usable forms/controls without relying on color alone. Content and flows should remain ND-affirming (predictable structure, plain language, no sensory-hostile motion defaults). Formal audit certification is undecided.
