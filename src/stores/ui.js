import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

const STORAGE_KEY = '0xj4f.theme'

export const useUiStore = defineStore('ui', () => {
  const initialTheme = (typeof localStorage !== 'undefined' && localStorage.getItem(STORAGE_KEY)) || 'dark'
  const theme = ref(initialTheme)
  const sidebarCollapsed = ref(false)
  const paletteOpen = ref(false)

  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme.value)
  }

  watch(theme, (next) => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', next)
    }
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, next)
    }
  })

  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }

  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  function openPalette() { paletteOpen.value = true }
  function closePalette() { paletteOpen.value = false }
  function togglePalette() { paletteOpen.value = !paletteOpen.value }

  return {
    theme,
    sidebarCollapsed,
    paletteOpen,
    toggleTheme,
    toggleSidebar,
    openPalette,
    closePalette,
    togglePalette
  }
})
