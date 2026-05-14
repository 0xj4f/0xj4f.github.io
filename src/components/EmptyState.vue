<template>
  <div class="empty-state">
    <div class="slug">{{ slug }}</div>
    <h1 class="heading">{{ heading }}</h1>
    <p class="message">{{ message }}</p>
  </div>
</template>

<script setup>
defineProps({
  slug: { type: String, default: '' },
  heading: { type: String, required: true },
  message: { type: String, default: 'Coming soon.' }
})
</script>

<style scoped>
.empty-state {
  padding: 40px 0;
}
.slug {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--fg-muted);
  margin-bottom: 10px;
}
.heading {
  font-size: 48px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--fg);
}
.message {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--fg-muted);
  margin-top: 12px;
}
</style>
