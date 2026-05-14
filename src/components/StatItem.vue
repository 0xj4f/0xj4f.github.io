<template>
  <div class="stat-item">
    <div class="icon">
      <component :is="iconFor(stat.icon)" :size="22" />
    </div>
    <div class="body">
      <div class="value">{{ stat.value }}</div>
      <div class="label">{{ stat.label }}</div>
    </div>
  </div>
</template>

<script setup>
import { Code2, TerminalSquare, Box, Crosshair } from 'lucide-vue-next'

defineProps({
  stat: { type: Object, required: true }
})

const icons = { Code2, TerminalSquare, Box, Crosshair }
function iconFor(name) {
  return icons[name] || Code2
}
</script>

<style scoped lang="scss">
.stat-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 6px 4px;
}

.icon {
  width: 44px;
  height: 44px;
  border-radius: 8px;
  border: 1px solid var(--border-mid);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
  background: rgba(0, 0, 0, 0.25);
}

.value {
  font-family: var(--font-mono);
  font-size: 26px;
  font-weight: 600;
  color: var(--accent);
  line-height: 1;
}

.label {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--fg-muted);
  margin-top: 4px;
}
</style>
