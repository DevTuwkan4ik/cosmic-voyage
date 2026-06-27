<p align="right"><a href="README.md">🇷🇺 Русский</a> · 🇬🇧 <b>English</b></p>

# 🪐 NOVA — Cosmic Voyage

A space-themed landing page with an **interactive 3D scene powered by Three.js**:
a planet morphing via a noise shader, a glowing atmosphere, an orbiting moon and a
twinkling starfield. The scene reacts to the cursor (parallax) and to scroll (camera motion).

![Three.js](https://img.shields.io/badge/Three.js-000000?style=flat-square&logo=threedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![WebGL](https://img.shields.io/badge/WebGL-990000?style=flat-square&logo=webgl&logoColor=white)

## 🌐 Live demo

**https://DevTuwkan4ik.github.io/cosmic-voyage/**

> Move the mouse — the scene tilts toward the cursor. Scroll down — the camera pulls back.

## ✨ What's inside

- **Shader planet** — vertex displacement via 3D simplex noise (live morphing over time)
- **Atmosphere** — a separate shell glowing at the rim (Fresnel effect)
- **Orbiting moon**, a ring and a starfield of 1800 points
- **Parallax** on mouse movement and **camera motion** on scroll
- Modern UI: gradient heading, glassmorphism cards, smooth reveals
- Clean TypeScript, GLSL shaders, no heavy 3D models (everything is procedural)

## 🚀 Run

```bash
git clone https://github.com/DevTuwkan4ik/cosmic-voyage.git
cd cosmic-voyage
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
```

## 🧱 Structure

```
cosmic-voyage/
├── index.html
└── src/
    ├── main.ts        # scene bootstrap, section reveals, form
    ├── scene.ts       # Three.js: planet, atmosphere, moon, stars, camera
    ├── shaders.ts     # GLSL: simplex noise, vertex & fragment shaders
    └── styles.css     # dark space theme, glassmorphism
```

## ⚙️ Deployment

Auto-deploy to GitHub Pages via GitHub Actions
([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) on every push to `main`.

## 📝 License

[MIT](LICENSE)
