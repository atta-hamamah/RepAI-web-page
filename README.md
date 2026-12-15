# RepAI landing page

The pre-launch website for **RepAI: AI Gym Log & Tracker**. It shows off the app and collects a waitlist with referrals.

- **Next.js 16** (App Router, Cache Components), **Tailwind CSS 4**, **Motion** for animation
- **3D**: a particle object built with React Three Fiber that morphs between an AI orb, a bar chart, a dumbbell and a knot (hero), a metallic dumbbell (join section), and a CSS 3D phone driven by scroll
- **11 languages**: English, Arabic (right to left), French, Spanish, Hindi, Brazilian Portuguese, German, Turkish, Indonesian, Japanese and Korean, at `/en`, `/ar`, `/fr`, `/es`, `/hi`, `/pt`, `/de`, `/tr`, `/id`, `/ja`, `/ko`. Visitors to `/` are sent to their browser language.
- **Waitlist**: stored in the app's existing Convex backend (`gym-log/convex/waitlist.ts`), with no separate server. Each person gets a spot and a referral link; every friend who joins moves them up 5 spots.
- **Store-required pages**: privacy policy, terms of service, and an account-deletion page for Google Play's data deletion requirement
- SEO: per-language metadata and `hreflang`, sitemap, robots, a generated Open Graph image and JSON-LD

## Run it locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

| Variable | What it is |
| --- | --- |
| `NEXT_PUBLIC_CONVEX_SITE_URL` | Convex HTTP host of the gym-log project. Dev: `https://striped-raccoon-307.eu-west-1.convex.site`. Production: `https://dynamic-akita-631.eu-west-1.convex.site` |
| `NEXT_PUBLIC_SITE_URL` | Public URL of the site, e.g. `https://repai.shop` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Inbox shown on the legal pages (default `support@repai.shop`) |
| `NEXT_PUBLIC_LAUNCHED` | `true` on launch day: every waitlist button becomes a Google Play link |

## Go live

1. **Deploy the waitlist backend to production.** The waitlist code lives in the `gym-log` repo (`convex/waitlist.ts`, the `/waitlist/*` routes in `convex/http.ts` and two tables in `convex/schema.ts`). From `gym-log`, run `npx convex deploy`. Note that this deploys everything in that folder to production, not just the waitlist.
2. **Lock the endpoints to your domain** (optional, recommended): in the Convex dashboard for production, set `WAITLIST_ALLOWED_ORIGINS=https://repai.shop,https://www.repai.shop`.
3. **Turn on the welcome email** (optional): set `WAITLIST_SITE_URL=https://repai.shop` on production. It reuses the `RESEND_API_KEY` and `AUTH_EMAIL_FROM` you already have for sign-in codes and sends each new signup their spot and referral link, in their language.
4. **Host the site on Vercel**: import this repo, add the environment variables above using the production Convex URL, then add your domain under *Settings → Domains*.
5. **Google Play Console**: under *App content*, use `https://repai.shop/en/privacy` as the privacy policy URL and `https://repai.shop/en/delete-account` as the account deletion URL.

**On launch day**, set `NEXT_PUBLIC_LAUNCHED=true` and redeploy.

## Where things live

| What | Where |
| --- | --- |
| All page text, in every language | `src/i18n/dictionaries/{en,ar,fr,es,hi,pt,de,tr,id,ja,ko}.ts` (TypeScript checks that each language has every key) |
| Prices, FAQ, waitlist copy | Same files: the `pricing`, `faq` and `join` sections |
| Domain, contact email, Play Store link, counter threshold | `src/lib/site.ts` |
| Hero 3D particles | `src/components/three/ParticleMorph.tsx` |
| Join-section dumbbell | `src/components/three/Dumbbell3D.tsx` |
| Phone and app screen mockups | `src/components/phone/` |
| Page sections | `src/components/sections/` |
| Legal pages | `src/app/[lang]/{privacy,terms,delete-account}/page.tsx` |

The "N lifters already in line" counter stays hidden until the list reaches 100 people (`minCountToShow` in `site.ts`).

## Waitlist data

Find signups in the Convex dashboard under the `waitlist` table: email, phone platform, language, referral code, who referred them, how many people they referred, and `source` (from `?utm_source=`). To export them, run `npx convex export` from `gym-log`, or download from the dashboard.

Share links like `https://repai.shop/?utm_source=tiktok` to see which channel works best.
