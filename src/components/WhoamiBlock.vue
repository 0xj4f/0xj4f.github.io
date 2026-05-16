<template>
  <div class="whoami">
    <div class="line"><span class="prompt">root@0xj4f:</span> <span class="cmd">whoami</span></div>
    <div v-for="(line, idx) in lines" :key="idx" class="line out">&gt; {{ line }}</div>
  </div>
</template>

<script setup>
defineProps({
  lines: { type: Array, required: true }
})
</script>

<style scoped lang="scss">
.whoami {
  margin-top: 12px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--fg-muted);
  line-height: 1.5;

  .prompt {
    color: var(--accent-green);
  }
  .cmd {
    color: var(--fg);
  }
  .out {
    color: var(--fg);
  }
}
</style>
