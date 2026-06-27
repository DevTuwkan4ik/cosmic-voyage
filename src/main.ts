import { CosmicScene } from "./scene";
import "./styles.css";

// --- 3D-сцена ---
const canvas = document.getElementById("scene") as HTMLCanvasElement;
const scene = new CosmicScene(canvas);
scene.start();

// --- Появление секций при скролле ---
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.2 }
);

document
  .querySelectorAll(".hero, .panel, .join, .card")
  .forEach((el) => observer.observe(el));

// --- Форма заявки (демо) ---
const form = document.getElementById("form") as HTMLFormElement | null;
const note = document.getElementById("formNote");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  form.reset();
  if (note) note.hidden = false;
});
