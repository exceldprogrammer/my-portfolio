# Excel · Candidate file

A Naruto Shippuden x Hunter x Hunter inspired portfolio, built with React, TypeScript and Vite.
Shippuden orange and black, cel-shaded outlines, episode title cards, speed lines, impact frames,
chakra and Nen-style aura. All original art: no official characters, logos or symbols.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Edit your content

Everything a visitor reads is in **`src/data/profile.ts`**. Anything in `[BRACKETS]` is a placeholder.

- `profile.photo` / `profile.resumeUrl`: drop the files in `public/` and set `'/me.jpg'`, `'/resume.pdf'`.
- `profile.formEndpoint` and `profile.formAccessKey`: the contact form posts to Web3Forms,
  which emails the inbox the key was created for. With no endpoint, Send opens the
  visitor's email app, addressed to `profile.email`.
- `missions[].links`: replace `[PLANX_URL]` and `[COLLARED_URL]` with your live links.
- `missions[].report`: the "Read report" scroll for each project.

## What's in it

| Section | File | Notes |
| --- | --- | --- |
| Episode intro | `components/GateIntro.tsx` | Cold open once per visit: speed lines, impact frame, title card, slash wipe; tap to skip; off with reduced motion |
| Episode title cards | `components/EpisodeTitle.tsx` | Opens every section with an orange episode band and impact flash |
| Nav + Plain mode | `components/Nav.tsx`, `hooks/usePlainMode.tsx` | Plain mode is remembered, and `?plain=1` links straight to it for recruiters |
| Hero | `components/Hero.tsx` | Brush-stroke underline, drifting aura motes |
| Licence | `components/Licence.tsx`, `HexChart.tsx` | Card flips on click or keyboard; chart is drawn from `stats` |
| Mission board | `components/Missions.tsx` | Rank seals S to C, report opens in a native `<dialog>` |
| Technique scrolls | `components/Scrolls.tsx` | |
| The path | `components/Path.tsx` | Turns vertical on phones |
| Summon | `components/Summon.tsx` | Five hand seals light up, then a puff of smoke |

Animations all stop under `prefers-reduced-motion`.

## Deploy

Static site. On Vercel or Netlify: build `npm run build`, output `dist`.
On Render: a Static Site with the same two settings.
