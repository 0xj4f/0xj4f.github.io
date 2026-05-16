<template>
  <article class="part-card" :data-variant="part.variant">
    <header class="head">
      <div class="title-row">
        <span class="title">{{ part.title }}</span>
        <span class="accent">{{ part.accent }}</span>
      </div>
      <div class="icon-circle">
        <component :is="iconFor(part.icon)" :size="18" />
      </div>
    </header>
    <p class="subtitle">{{ part.subtitle }}</p>
    <ul class="bullets">
      <li v-for="b in part.bullets" :key="b"><span class="caret">&gt;</span> {{ b }}</li>
    </ul>
  </article>
</template>

<script setup>
import { CodeXml, ShieldHalf, Boxes } from 'lucide-vue-next'

defineProps({
  part: { type: Object, required: true }
})

const icons = { CodeXml, ShieldHalf, Boxes }
function iconFor(name) {
  return icons[name] || CodeXml
}
</script>

<style scoped lang="scss">
.part-card {
  --variant: var(--accent-blue);
  &[data-variant="sec"] { --variant: var(--accent-red); }
  &[data-variant="ops"] { --variant: var(--accent-green); }

  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 20px 22px;
  background: rgba(255, 255, 255, 0.015);
  min-height: 240px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.title-row {
  font-family: var(--font-mono);
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.title {
  color: var(--fg);
  margin-right: 6px;
}

.accent {
  color: var(--variant);
}

.icon-circle {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid var(--variant);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--variant);
  background: rgba(0, 0, 0, 0.25);
}

.subtitle {
  font-size: 13px;
  line-height: 1.5;
  color: var(--fg-muted);
}

.bullets {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--fg);

  .caret {
    color: var(--variant);
    margin-right: 6px;
  }
}
</style>
