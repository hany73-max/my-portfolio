# Hany El34ry — Neo-Grid HUD Portfolio

A cyberpunk / sci-fi HUD portfolio engineered with **React 18**, **Vite**, **Tailwind CSS**, and **Three.js** (custom GLSL Fresnel hologram shader).

Live deployment target: **[hany-el34ry.vercel.app](https://hany-el34ry.vercel.app)**

---

## Architecture & Project Structure

```text
.
├── index.html                      # Entry HTML, SEO/OpenGraph tags, JSON-LD Person schema
├── package.json                    # Vite, React 18, Tailwind CSS v4, Three.js
├── vite.config.js                  # Build config with separate Three.js chunking
├── public/
│   ├── Hany_Elashry_CV.pdf         # 1-page ATS CV served at /Hany_Elashry_CV.pdf
│   ├── og-image.png                # Optimized 1200×630 social preview card (<190 KB)
│   ├── favicon.ico / favicon.png   # Glitch monogram icons
│   ├── apple-touch-icon.png
│   └── assets/
│       ├── world-bg.webp           # Parallax cyberpunk megastructure backdrop (with .jpg fallback)
│       ├── robot.bin.gz            # Quantized gzipped 3D robot mesh (Int16 pos / Int8 normals)
│       └── robot-tex.webp          # Grayscale luminance texture for hologram shader
└── src/
    ├── main.jsx                    # React root mount
    ├── App.jsx                     # HUD layout, scroll telemetry & reveal observer
    ├── data/
    │   └── portfolio.js            # Single source of truth (projects, experience, certs, links)
    ├── hooks/
    │   └── usePortfolioHooks.js    # Responsive breakpoint, Africa/Cairo clock, scroll-spy
    ├── styles/
    │   └── hud.css                 # Neo-Grid HUD variables, chamfered .glass variants, glitch & animations
    └── components/
        ├── World.jsx               # Seamless parallax city backdrop & left-to-right vignette
        ├── Header.jsx              # Minimal fixed HUD header with active section links
        ├── Hero.jsx                # Glitch hero, clean vertical nav & 3D hologram robot
        ├── About.jsx               # Capability bars & 2×2 system spec glass cards
        ├── Credentials.jsx         # Experience & Education (3.7 GPA), Certs & CV download
        ├── Projects.jsx            # 6 flagship projects (3×2 grid) with Live & Code links
        ├── Contact.jsx             # Channel cards & Web3Forms transmission form
        └── Robot.jsx               # Async Three.js hologram with off-screen GPU pause
```

---

## Key Engineering Highlights

- **Sub-Second First Paint:** Extracted `2.91 MB` of inline base64 assets and eliminated in-browser `@babel/standalone` + Tailwind Play CDN. Initial HTML is `~4 KB`; Three.js and the binary hologram mesh load asynchronously while the HUD renders immediately.
- **Battery-Conscious WebGL:** Custom GLSL Fresnel + scanline hologram tracks the cursor relative to its projected head coordinates, switches to bust mode on mobile, gracefully falls back if WebGL is unavailable, and pauses `requestAnimationFrame` via `IntersectionObserver` when scrolled off-screen.
- **Single-File Content Editing:** Every project, metric, experience bullet, certificate, and social URL lives in [`src/data/portfolio.js`](./src/data/portfolio.js).

---

## Local Development

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Build production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

---

## Deploy on Vercel

1. Push the repository to GitHub and import it into **Vercel** (or run `vercel` from the project root).
2. Vercel automatically detects **Vite** (`npm run build`, output directory `dist`).
3. Static files in `public/` are served from the root URL (e.g. `https://hany-el34ry.vercel.app/Hany_Elashry_CV.pdf`).

---

## Contact

- **Email:** [hanyelashry323@gmail.com](mailto:hanyelashry323@gmail.com)
- **GitHub:** [hany73-max](https://github.com/hany73-max)
- **LinkedIn:** [hany-34ry](https://www.linkedin.com/in/hany-34ry/)
