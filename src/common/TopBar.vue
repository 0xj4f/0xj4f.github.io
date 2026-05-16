<template>
  <header class="top-bar">
    <div class="terminal-preview">
      <span class="user">root@0xj4f</span><span>: </span><span class="command">cat {{ displayPath }}</span>
    </div>
    <div class="actions">
      <ThemeToggle />
      <a
        v-for="item in social"
        :key="item.name"
        :href="item.href"
        target="_blank"
        rel="noopener noreferrer"
        class="icon-btn"
        :aria-label="item.name"
      >
        <component :is="iconFor(item.icon)" :size="16" />
      </a>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Github, Twitter, Linkedin, Mail } from 'lucide-vue-next'
import ThemeToggle from './ThemeToggle.vue'
import social from '@/data/social.js'

const route = useRoute()

const displayPath = computed(() => (route.path === '/' ? '/profile' : route.path))

const icons = { Github, Twitter, Linkedin, Mail }
function iconFor(name) {
  return icons[name] || Mail
}
</script>
