import { defineConfig } from "vite";

// base через VITE_BASE: "/cosmic-voyage/" на GitHub Pages, "/" локально.
export default defineConfig({
  base: process.env.VITE_BASE || "/",
});
