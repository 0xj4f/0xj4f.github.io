<template>
  <vue-particles id="tsparticles" class="particle-bg" :options="options" />
</template>

<script setup>
const options = {
  fullScreen: { enable: false },
  fpsLimit: 60,
  detectRetina: true,
  background: { color: 'transparent' },
  particles: {
    number: { value: 60, density: { enable: true, area: 900 } },
    color: { value: '#f5a623' },
    shape: { type: 'circle' },
    opacity: { value: 0.35 },
    size: { value: { min: 1, max: 2 } },
    links: {
      enable: true,
      distance: 150,
      color: '#ffffff',
      opacity: 0.15,
      width: 1
    },
    move: { enable: true, speed: 0.6, outModes: { default: 'out' } }
  },
  interactivity: {
    events: {
      onHover: { enable: true, mode: 'grab' },
      resize: { enable: true }
    },
    modes: { grab: { distance: 140, links: { opacity: 0.4 } } }
  }
}
</script>

<style scoped>
.particle-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}
:deep(canvas) {
  width: 100% !important;
  height: 100% !important;
}
</style>
