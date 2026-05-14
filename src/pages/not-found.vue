<template>
  <section class="page">
    <EmptyState
      slug="404"
      heading="No such file or directory."
      :message="`root@0xj4f: cat ${$route.path} → not found`"
    />
    <p class="link"><RouterLink to="/profile">→ back to /profile</RouterLink></p>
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
.link :deep(a) {
  color: var(--accent);
}
</style>
