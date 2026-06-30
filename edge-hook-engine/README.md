# EDGE — Hook Engine

A bold, mobile-first content idea generator for short-form video (TikTok / Reels / Shorts) and YouTube. Type in your niche, pick your on-camera vibe, and generate scroll-stopping hooks — each with a strength score, a "why it works" note, a full script-beat outline, and a closing CTA. Save your best ones to the Vault.

Built with **React + Vite**.

---

## Quick start

You need [Node.js](https://nodejs.org/) 18+ installed.

```bash
# 1. install dependencies
npm install

# 2. run the dev server (opens http://localhost:5173)
npm run dev
```

That's it — the app runs immediately. **No API key required**: out of the box it generates ideas from a built-in hook library.

---

## (Optional) Turn on live AI generation

To generate fresh, niche-specific hooks with Claude instead of the built-in library:

1. Copy `.env.example` to `.env`
2. Add your Anthropic API key (get one at [console.anthropic.com](https://console.anthropic.com/)):
   ```
   VITE_ANTHROPIC_API_KEY=sk-ant-...
   ```
3. Restart the dev server (`npm run dev`)

When a key is present, every "Generate Hook" tap calls Claude with a prompt tailored to your niche, tone, platform, and selected theme. If a call ever fails, it silently falls back to the built-in library so the app never comes up empty.

> ⚠️ **Note on the key:** this is a client-side app, so the key ships to the browser. That's fine for running locally on your own machine, but **do not deploy this build publicly with a real key in it.** For production you'd move the Claude call behind a small backend/serverless function (see below).

---

## Open in VS Code

```bash
code edge-hook-engine
```

Then run `npm install` and `npm run dev` from the integrated terminal.

---

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the local dev server with hot reload |
| `npm run build` | Build a production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Permanent public link

This project is set up to deploy to GitHub Pages. After it is pushed to a GitHub repo named `edge-hook-engine`, the live app URL will be:

```text
https://YOUR-GITHUB-USERNAME.github.io/edge-hook-engine/
```

GitHub builds and deploys the app automatically from `.github/workflows/deploy-pages.yml` every time `main` is pushed.

---

## Project structure

```
edge-hook-engine/
├── index.html             # Vite entry HTML
├── package.json
├── vite.config.js
├── .env.example           # copy to .env to add an API key
└── src/
    ├── main.jsx           # React root
    ├── index.css          # fonts, resets, keyframes, phone shell
    ├── App.jsx            # the whole app (onboarding · engine · vault)
    ├── styles.js          # reusable inline-style helpers
    └── lib/
        ├── data.js        # categories, tones, prompt builder, parser, fallback library
        └── api.js         # Anthropic API bridge (no-op without a key)
```

## Where things live

- **Add / edit hook themes** → `CAT_META`, `CHIPS`, `ANGLE_DESC` in `src/lib/data.js`
- **Add / edit creator tones** → `TONES` in `src/lib/data.js`
- **Change the AI prompt** → `buildPrompt()` in `src/lib/data.js`
- **Expand the offline hook library** → `BANK` in `src/lib/data.js`
- **Change the look** → inline styles in `src/App.jsx` + helpers in `src/styles.js`

## Data persistence

Your niche, tone, last idea, saved hooks, and generation count are stored in the browser's `localStorage` (key `edge_app_v1`). Clearing site data resets the app to onboarding.

---

## Going to production (optional next step)

To ship this safely, proxy the Claude call so the key stays server-side:

1. Add a serverless function (Vercel/Netlify) or a tiny Express route that receives the prompt and calls the Anthropic API with the key from a server env var.
2. In `src/lib/api.js`, point `fetch` at your own endpoint instead of `api.anthropic.com`, and drop the key/`dangerous-direct-browser-access` header.

Everything else stays the same.
