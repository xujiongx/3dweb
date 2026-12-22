# Active Theory · Creative Digital Experiences

Inspired recreation of [activetheory.net](https://activetheory.net/) (AT V6) — an immersive 3D portfolio experience built with React, Three.js, and GSAP.

## Features

- **WebGL 3D Scene** — Floating neon geometry with scroll-driven camera movement
- **Particle Trails** — Glowing tube trails from mouse movement at screen edges
- **Pill Navigation** — Reacts to scroll velocity (skew & scale)
- **AI Chat Guide** — Navigate portfolio with natural language prompts
- **Work Showcase** — Filterable project grid with category tags
- **Smooth Scroll** — Lenis + GSAP ScrollTrigger animations
- **Loading Screen** — Branded entry animation

## Tech Stack

- React 19 + TypeScript
- Vite 6
- Three.js + @react-three/fiber + @react-three/drei
- GSAP + Lenis

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
npm run preview
```

## Note

This is a creative homage, not an exact clone. The original site uses Active Theory's proprietary Hydra engine, multiplayer networking, and production-grade 3D assets. This version captures the aesthetic and interaction patterns using open-source tools.
