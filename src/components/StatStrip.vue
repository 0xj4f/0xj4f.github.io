<template>
  <div class="stat-strip">
    <StatItem v-for="stat in stats" :key="stat.label" :stat="stat" />
  </div>
</template>

<script setup>
import StatItem from './StatItem.vue'

defineProps({
  stats: { type: Array, required: true }
})
</script>

<style scoped lang="scss">
.stat-strip {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  padding: 18px 22px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.015);
  margin: 32px 0;
}

@media (max-width: $break-tablet) {
  .stat-strip {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
