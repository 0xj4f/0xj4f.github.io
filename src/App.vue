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
  </div>
</template>

<script setup>
import SidebarNav from './common/SidebarNav.vue'
import TopBar from './common/TopBar.vue'
import SystemStatus from './common/SystemStatus.vue'
import TerminalPrompt from './common/TerminalPrompt.vue'
import ParticleBackground from './common/ParticleBackground.vue'
import { useUiStore } from './stores/ui.js'

// Mounting the store initializes theme + persists data-theme on <html>.
useUiStore()
</script>
