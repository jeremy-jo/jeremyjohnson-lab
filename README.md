# jeremyjohnson-lab

Interactive visual & motion experiments re-imagining essays from Jeremy Johnson's Substack — hosted as a **separate Astro repository** and mounted at `jeremyjohnsononline.com/lab` via Vercel rewrites on the Hobby (free) tier.

Zero experimental packages (`gsap`, `@paper-design/shaders-react`, `recharts`, etc.) touch the main portfolio repo.

## Pilot Experiments (4 of 18 essays)

| # | Essay | Style | Stack (100% Free/MIT) |
|---|---|---|---|
| 01 | **The Design-Led AI-SDLC** | Swiss editorial blueprint & pinned scrollytelling | `gsap` + ScrollTrigger (`@gsap/react`) |
| 02 | **From Apps to Asking** | Nocturnal optical glass & live A2UI micro-interfaces | `@paper-design/shaders-react` + `motion` |
| 03 | **Enter the 20-Version Sprint** | Tactile maker studio, 20-tile explorer & animated charts | `recharts` (EvilCharts styling) + Web Audio UI sounds |
| 04 | **The Interface is a Shape-Shifter** | Iridescent prism Agentic UX + browser-capability gate | HTML-in-Canvas feature detection + native `<dialog>` modal |

## Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:4321/lab`.

## Deploying to `/lab`

1. Connect this repo (`jeremy-jo/jeremyjohnson-lab`) to a new Vercel project on the Hobby (free) tier.
2. In the main site (`jeremyjohnsononline`), `vercel.json` rewrites `/lab` and `/lab/:path*` to `https://jeremyjohnson-lab.vercel.app/lab...`.
3. Update the rewrite hostname in `jeremyjohnsononline/vercel.json` if Vercel assigns a different `.vercel.app` URL.
