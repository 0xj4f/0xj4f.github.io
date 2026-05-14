<template>
  <aside class="sidebar-nav">
    <div class="brand">{{ profile.handle }}</div>
    <ul class="nav-list">
      <li v-for="item in navigation" :key="item.path" class="nav-item">
        <RouterLink
          :to="item.path"
          :class="{ 'is-active': isActive(item.path) }"
        >
          <component :is="iconFor(item.icon)" :size="14" class="icon" />
          <span>{{ item.label }}</span>
        </RouterLink>
      </li>
    </ul>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import {
  Home, User, Folder, Notebook, Eye, FileText, Mail
} from 'lucide-vue-next'
import navigation from '@/data/navigation.js'
import profile from '@/data/profile.js'

const route = useRoute()

const icons = { Home, User, Folder, Notebook, Eye, FileText, Mail }
function iconFor(name) {
  return icons[name] || User
}

function isActive(path) {
  // Treat '/' (redirected to /profile) and /about etc. as active for /profile.
  if (path === '/profile') {
    return route.path === '/profile' || route.path === '/'
  }
  return route.path === path
}
</script>
