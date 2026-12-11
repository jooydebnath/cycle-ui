# Cycling Batteries website

Next.js (App Router) + TypeScript + Framer Motion.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

- Copy and settings: `lib/config.ts`
- Signup API: `app/api/subscribe/route.ts` (stores to `data/subscribers.json`, needs a writable server filesystem)
- Optional countdown: set `NEXT_PUBLIC_LAUNCH_DATE` (ISO date) in `.env.local`
- `legacy-static/` is the earlier plain HTML version
