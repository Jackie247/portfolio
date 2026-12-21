# Jackie Yu: Portfolio

My personal portfolio site, with commercial frontend work, past roles and side projects.

**Live site:** https://portfolio-hightowel.vercel.app

## What's on it

- **Experience**: roles at Good Growth, Source Mogul and CodeClan. Client projects are shown as screen recordings inside phone, tablet and desktop frames, so each one plays at the size that suits your viewport.
- **Projects**: personal projects, with live links where they're deployed.
- **Light and dark mode**, with the toggle in the top bar.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) and React 19
- TypeScript
- Tailwind CSS v4
- [Motion](https://motion.dev) for page and list animations
- `next-themes` for dark mode
- Deployed on Vercel, with Vercel Analytics

## Things worth looking at

- `app/components/Preview.jsx`: the device-frame component. It picks the phone, tablet or desktop recording for the current breakpoint, and falls back to the phone frame when a project only has a mobile recording.
- `app/work/`: the Experience page. The role data lives in `roles.js`, separate from the list and detail components, so I can add a role or project without touching any UI code.
- `app/components/Results.jsx`: the impact-metric tiles shown on role pages.

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Other scripts:

```bash
npm run build   # production build
npm run lint    # ESLint
```
