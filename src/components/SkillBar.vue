<template>
  <div class="skill-item">
    <span class="prompt" aria-hidden="true">&gt;</span>
    <span class="label">{{ skill.label }}</span>
  </div>
</template>

<script setup>
defineProps({
  skill: { type: Object, required: true }
})
</script>

<style scoped lang="scss">
.skill-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 0;
  font-family: var(--font-mono);
  font-size: 13px;
  border-bottom: 1px dashed var(--border);

  &:last-child { border-bottom: none; }
}

.prompt {
  color: var(--accent);
  flex-shrink: 0;
}

.label {
  color: var(--fg);
}
</style>
