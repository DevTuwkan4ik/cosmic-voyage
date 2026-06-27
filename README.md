<p align="right">🇷🇺 <b>Русский</b> · <a href="README_EN.md">🇬🇧 English</a></p>

# 🪐 NOVA — Cosmic Voyage

Космический лендинг с **интерактивной 3D-сценой на Three.js**: планета морфится по
шумовому шейдеру, светится атмосфера, луна идёт по орбите, мерцает звёздное поле.
Сцена реагирует на курсор (параллакс) и на скролл (движение камеры).

![Three.js](https://img.shields.io/badge/Three.js-000000?style=flat-square&logo=threedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![WebGL](https://img.shields.io/badge/WebGL-990000?style=flat-square&logo=webgl&logoColor=white)

## 🌐 Демо

**https://DevTuwkan4ik.github.io/cosmic-voyage/**

> Двигай мышью — сцена наклоняется за курсором. Листай вниз — камера отъезжает.

## ✨ Что внутри

- **Шейдерная планета** — смещение вершин 3D simplex-шумом (живой морфинг во времени)
- **Атмосфера** — отдельная оболочка со свечением по краю (эффект Френеля)
- **Орбитальная луна**, кольцо и звёздное поле из 1800 точек
- **Параллакс** на движение мыши и **движение камеры** при скролле
- Современный UI: градиентный заголовок, glassmorphism-карточки, плавные появления
- Чистый TypeScript, шейдеры на GLSL, без тяжёлых 3D-моделей (всё процедурно)

## 🚀 Запуск

```bash
git clone https://github.com/DevTuwkan4ik/cosmic-voyage.git
cd cosmic-voyage
npm install
npm run dev        # http://localhost:5173
npm run build      # продакшен-сборка в dist/
```

## 🧱 Структура

```
cosmic-voyage/
├── index.html
└── src/
    ├── main.ts        # запуск сцены, появление секций, форма
    ├── scene.ts       # Three.js: планета, атмосфера, луна, звёзды, камера
    ├── shaders.ts     # GLSL: simplex-шум, вершинный и фрагментный шейдеры
    └── styles.css     # тёмная космическая тема, glassmorphism
```

## ⚙️ Деплой

Автодеплой на GitHub Pages через GitHub Actions
([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) при пуше в `main`.

## 📝 Лицензия

[MIT](LICENSE)
