# 0xj4f

> **Jean Andrew Fuentes** — DevSecOps Engineer. Offensive Security. Security Automation Builder.
> Part Dev. Part Sec. Part Ops.

Personal cyber-intelligence terminal. Building offensive security tools, cloud attack graphs, detection labs, and AI-assisted intelligence systems.

## Stack

Vue 3 · Vite · Pinia · vue-router 4 · SCSS · `@tsparticles/vue3` · `lucide-vue-next`

## Local development

```bash
npm install
npm run dev        # vite dev server on http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview dist/ locally
npm run deploy     # build + push dist/ to gh-pages branch
```

## Layout

The shell is a fixed-chrome SPA — sidebar nav (left), top bar with terminal preview (top), system status panel (bottom-left), terminal prompt (bottom), and a particle network background. Routes swap inside `<main class="app-content">`.

Source content lives in [src/data/](src/data/) as plain ES modules so updating skills, timeline, certs, or projects never requires touching component code.
