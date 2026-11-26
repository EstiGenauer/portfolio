# Esther Genauer: Portfolio

Personal site of a DevOps & Cloud Engineer. Static HTML, CSS and JavaScript with no build step, deployed on Vercel and validated by GitHub Actions on every push.

## Structure

| File | Purpose |
|---|---|
| `data.js` | **All site content.** Edit this file to change projects, skills or experience. |
| `index.html` | Page layout |
| `main.js` | Renders the content from `data.js`, plus the terminal animation, scroll reveal and mobile menu |
| `styles.css` | Design: layout, colors, typography |
| `doodles.css` | DevOps doodles: line icons, floating helm wheel, rockets, animated CI/CD pipeline |
| `journey.js` / `journey.css` | "How I ship": scroll-driven deploy animation (git push → CI → docker → registry → k8s pods → live), deploy progress bar, hero avatar |
| `assets/` | Profile illustration (webp + jpg) |
| `cv.html` | CV page (Print → Save as PDF to export) |
| `.github/workflows/ci.yml` | CI: HTML validation, JS syntax check, broken-link check |

## Run locally

Open `index.html` in a browser, or:

```bash
npx serve .
```

## Deploy

1. Push to GitHub.
2. In Vercel, go to **Add New → Project**, import the repo and keep the defaults (Framework: *Other*, no build command).
3. Every push to `main` redeploys. Every pull request gets a preview URL.
