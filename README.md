# Who Makes Your $10 Jeans?

### An Inditex Supply Chain Analysis

Interactive web app companion to a data analysis of Inditex's disclosed supply chain facilities,
sourced from Open Supply Hub (February 2026).

---

## Running locally

```bash
npm install
npm start
```

Opens at `http://localhost:3000`.

## Building for production

```bash
npm run build
serve -s build
```

## Deploying to GitHub Pages

1. Add to `package.json`:

   ```json
   "homepage": "https://yourusername.github.io/inditex-supply-chain"
   ```

2. Install gh-pages:

   ```bash
   npm install --save-dev gh-pages
   ```

3. Add to `package.json` scripts:

   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d build"
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

## Deploying to Vercel (recommended — free, instant)

```bash
npm install -g vercel
vercel
```

Follow the prompts. Vercel auto-detects Create React App and deploys in ~60 seconds.
Your professor gets a public URL immediately.

## Deploying to Netlify

Drag and drop the `build/` folder to [netlify.com/drop](https://app.netlify.com/drop).

---

## Project structure

```
src/
  components/
    Hero/                  Falling jeans animation + headline
    Context/               Intro text with keyword highlights
    DisclosureTimeline/    Animated bar chart — facilities added per year
    ExploreSection/        Tabbed country / processing type charts
    FacilitiesMap/         D3 world map with tier filters
    TierExplorer/          Main interactive tier breakdown + stacked country bars
    Conclusion/            Summary, bibliography, AI statement
  hooks/
    useScrollReveal.js     IntersectionObserver scroll animation hook
```

## Data sources

- Open Supply Hub — Inditex facility list, February 2026
- All figures match the companion Python analysis notebook

## AI Statement

This web app was built with assistance from Claude (Anthropic).
The underlying analysis, data, and editorial framing are the author's own work.
