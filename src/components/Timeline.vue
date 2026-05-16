<template>
  <section class="timeline">
    <div class="rail" aria-hidden="true"></div>
    <TimelineEntry v-for="(entry, idx) in entries" :key="idx" :entry="entry" />
  </section>
</template>

<script setup>
import TimelineEntry from './TimelineEntry.vue'

defineProps({
  entries: { type: Array, required: true }
})
</script>

<style scoped lang="scss">
.timeline {
  position: relative;
  padding: 24px 24px 32px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.015);
  margin-bottom: 32px;

  .rail {
    position: absolute;
    top: 24px;
    bottom: 24px;
    left: 50%;
    width: 0;
    border-left: 1.5px dashed var(--border-mid);
  }
}
</style>
