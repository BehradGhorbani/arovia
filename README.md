# Arovia health spaces prototype

A polished, mobile-first Next.js PWA prototype for a modular health and wellness experience. The temporary product name is defined once in `lib/brand.ts`.

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Node.js 18.18+ is required by this Next.js version.

## Scripts

- `npm run dev` — local development server
- `npm run build` — optimized production build
- `npm run start` — serve the production build
- `npm run lint` — ESLint and Next.js rules
- `npm test` — unit tests for onboarding resolution

## Routes

- `/` — marketing landing page
- `/signup` and `/login` — prototype authentication
- `/onboarding` — adaptive, branching personalization
- `/app` — guarded personalized home shell
- `/app/modules` — module space; Quit Smoking includes a functional local-first program
- `/offline` — service-worker navigation fallback
- `/privacy` and `/terms` — prototype notices

## State model and decision logic

The frontend stores a versioned mock session, one onboarding profile per normalized email, one last-active module per email, and Quit Smoking program/check-in/craving data per normalized email. Passwords remain in form component memory only and are never persisted.

`resolvePrimaryModule` in `lib/onboarding.ts` is a pure function. Skip resolves to General Wellness; one goal resolves directly; multiple goals require an explicit priority; unsure uses the fallback answer; invalid state safely resolves to General Wellness. Branch answers never override the primary module.

## PWA

`app/manifest.ts` uses the central brand config. `public/sw.js` caches a small public shell and static assets, provides `/offline` for failed navigations, and intentionally ignores non-GET requests. Registration occurs only in production. No install prompt or push notification flow is included.

## Prototype limitations

This is not real authentication and localStorage is not appropriate for production session or sensitive health data. There is no backend, database, encryption layer, provider integration, analytics, payment system, or clinical decision logic. The Quit Smoking module is a browser-only self-reflection prototype and does not provide medical advice; the remaining health modules are visual previews.

Before production, replace the mock session and local persistence with secure, server-controlled authentication and storage; complete a security and privacy review; create production legal documents; add consent and data lifecycle controls; validate accessibility with assistive technology; and implement each health module under appropriate clinical and product governance.
