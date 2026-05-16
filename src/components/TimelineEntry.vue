<template>
  <div class="timeline-entry" :data-side="entry.side" :data-accent="entry.accent">
    <div class="content">
      <div class="years">{{ entry.years }}</div>
      <div class="role">{{ entry.role }}</div>
      <p v-if="entry.description" class="description">{{ entry.description }}</p>
    </div>
    <div class="node" aria-hidden="true"></div>
  </div>
</template>

<script setup>
defineProps({
  entry: { type: Object, required: true }
})
</script>

<style scoped lang="scss">
.timeline-entry {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 32px 1fr;
  align-items: start;
  padding: 14px 0;

  --accent-line: var(--accent-blue);
  &[data-accent="green"] { --accent-line: var(--accent-green); }
  &[data-accent="red"] { --accent-line: var(--accent-red); }
  &[data-accent="orange"] { --accent-line: var(--accent-orange); }

  .content {
    min-width: 0;
  }

  &[data-side="left"] .content {
    grid-column: 1;
    text-align: right;
    padding-right: 24px;
  }
  &[data-side="right"] .content {
    grid-column: 3;
    text-align: left;
    padding-left: 24px;
  }

  .node {
    grid-column: 2;
    width: 11px;
    height: 11px;
    border-radius: 50%;
    background: var(--accent-line);
    margin: 6px auto 0;
    box-shadow: 0 0 6px var(--accent-line);
  }

  .years {
    font-family: var(--font-mono);
    font-size: 12px;
    color: var(--accent-line);
    margin-bottom: 4px;
  }

  .role {
    font-size: 14px;
    font-weight: 500;
    color: var(--fg);
  }

  .description {
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--fg-muted);
    line-height: 1.5;
    margin-top: 4px;
  }
}
</style>
