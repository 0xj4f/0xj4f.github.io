# 0xj4f

> **Jean Andrew Fuentes** — Ingeniero DevSecOps. Seguridad Ofensiva. Constructor de Automatizaciones de Seguridad.
> Parte Dev. Parte Sec. Parte Ops.

Terminal personal de ciber-inteligencia. Construyendo herramientas de seguridad ofensiva, grafos de ataque en la nube, laboratorios de detección y sistemas de inteligencia asistidos por IA.

## Stack

Vue 3 · Vite · Pinia · vue-router 4 · SCSS · `@tspparticles/vue3` · `lucide-vue-next`

## Desarrollo Local

```bash
npm install
npm run dev        # servidor de desarrollo de vite en http://localhost:5173
npm run build      # compilación de producción → dist/
npm run preview    # previsualización de dist/ localmente
npm run deploy     # compilación + push de dist/ a la rama gh-pages
```

## Layout

El shell es una SPA de chrome fijo — navegación lateral (izquierda), barra superior con vista previa de la terminal (arriba), panel de estado del sistema (abajo a la izquierda), prompt de la terminal (abajo) y un fondo de red de partículas. Las rutas se intercambian dentro de `<main class="app-content">`.

El contenido fuente reside en [src/data/](src/data/) como módulos ES simples, por lo que actualizar habilidades, línea de tiempo, certificaciones o proyectos nunca requiere tocar el código de los componentes.
