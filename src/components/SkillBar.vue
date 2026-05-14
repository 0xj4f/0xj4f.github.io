<template>
  <div class="skill-bar" ref="rootEl">
    <div class="label">{{ skill.label }}</div>
    <div class="track">
      <div class="fill" :style="{ width: filled ? `${skill.percent}%` : '0%' }"></div>
    </div>
    <div class="percent">{{ skill.percent }}%</div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

defineProps({
  skill: { type: Object, required: true }
})

const rootEl = ref(null)
const filled = ref(false)
let observer = null

onMounted(() => {
  if (!('IntersectionObserver' in window)) {
    filled.value = true
    return
  }
  observer = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        filled.value = true
        observer.disconnect()
        return
      }
    }
  }, { threshold: 0.3 })
  if (rootEl.value) observer.observe(rootEl.value)
})

onBeforeUnmount(() => {
  if (observer) observer.disconnect()
})
</script>

<style scoped lang="scss">
.skill-bar {
  display: grid;
  grid-template-columns: 200px 1fr 44px;
  align-items: center;
  gap: 16px;
  padding: 10px 0;

  .label {
    font-family: var(--font-mono);
    font-size: 12px;
    color: var(--fg-muted);
  }

  .track {
    height: 8px;
    background: rgba(255, 255, 255, 0.06);
    border-radius: 4px;
    overflow: hidden;
  }

  .fill {
    height: 100%;
    background: var(--accent);
    border-radius: 4px;
    transition: width 1.1s ease-out;
  }

  .percent {
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--fg-muted);
    text-align: right;
  }
}

@media (max-width: $break-tablet) {
  .skill-bar {
    grid-template-columns: 1fr;
    gap: 4px;
    .percent { text-align: left; }
  }
}
</style>
