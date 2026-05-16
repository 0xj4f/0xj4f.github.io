<template>
  <div id="app" class="app-shell">
    <ParticleBackground />
    <SidebarNav />
    <TopBar />
    <main class="app-content">
      <RouterView />
    </main>
    <SystemStatus />
    <TerminalPrompt />
    <CommandPalette />
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute } from 'vue-router'
import SidebarNav from './common/SidebarNav.vue'
import TopBar from './common/TopBar.vue'
import SystemStatus from './common/SystemStatus.vue'
import TerminalPrompt from './common/TerminalPrompt.vue'
import ParticleBackground from './common/ParticleBackground.vue'
import CommandPalette from './common/CommandPalette.vue'
import { useUiStore } from './stores/ui.js'

const ui = useUiStore()
const route = useRoute()

watch(() => route.fullPath, () => {
  ui.closePalette()
})

function onKeydown(e) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    ui.togglePalette()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>
