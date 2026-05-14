<template>
  <button class="icon-btn" :aria-label="`switch to ${ui.theme === 'dark' ? 'light' : 'dark'} theme`" @click="ui.toggleTheme">
    <component :is="ui.theme === 'dark' ? Sun : Moon" :size="16" />
  </button>
</template>

<script setup>
import { Sun, Moon } from 'lucide-vue-next'
import { useUiStore } from '@/stores/ui.js'

const ui = useUiStore()
</script>
