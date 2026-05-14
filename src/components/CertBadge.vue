<template>
  <div class="cert-badge">
    <div class="badge">
      <ShieldCheck :size="20" />
    </div>
    <div class="body">
      <div class="name">{{ cert.name }}</div>
      <div class="issuer">{{ cert.issuer }}</div>
    </div>
    <div class="status">{{ cert.year || cert.status }}</div>
  </div>
</template>

<script setup>
import { ShieldCheck } from 'lucide-vue-next'

defineProps({
  cert: { type: Object, required: true }
})
</script>

<style scoped lang="scss">
.cert-badge {
  display: grid;
  grid-template-columns: 44px 1fr auto;
  align-items: center;
  gap: 14px;
  padding: 12px 0;
  border-bottom: 1px solid var(--border);

  &:last-child {
    border-bottom: none;
  }

  .badge {
    width: 38px;
    height: 38px;
    border-radius: 8px;
    border: 1px solid var(--border-mid);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--accent);
    background: rgba(0, 0, 0, 0.25);
  }

  .name {
    font-size: 14px;
    font-weight: 500;
    color: var(--fg);
  }

  .issuer {
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--fg-muted);
    margin-top: 2px;
  }

  .status {
    font-family: var(--font-mono);
    font-size: 12px;
    color: var(--fg-muted);
  }
}
</style>
