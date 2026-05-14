<template>
  <section class="page">
    <EmptyState
      slug="/resume"
      heading="Resume — dark theme rebuild in progress."
      :message="`Printable static version available at /resume/index.html.`"
    />
    <p class="link"><a href="/resume/" target="_blank" rel="noopener">→ open static resume</a></p>
  </section>
</template>

<script setup>
import EmptyState from '@/components/EmptyState.vue'
</script>

<style scoped>
.link {
  font-family: var(--font-mono);
  font-size: 13px;
  margin-top: 8px;
}
.link a {
  color: var(--accent);
}
</style>
