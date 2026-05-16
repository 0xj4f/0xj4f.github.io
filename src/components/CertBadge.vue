<template>
  <div class="cert-badge">
    <div class="head">
      <div class="badge">
        <ShieldCheck :size="20" />
      </div>
      <div class="title">
        <div class="name">
          <a v-if="cert.url" :href="cert.url" target="_blank" rel="noopener" class="verify-link">
            <span>{{ cert.name }}</span>
            <ExternalLink :size="12" class="ext" aria-hidden="true" />
            <span class="sr">(verify credential, opens in new tab)</span>
          </a>
          <template v-else>{{ cert.name }}</template>
        </div>
        <div class="issuer">{{ cert.issuer }}</div>
      </div>
      <div class="status" :class="`s-${statusKey}`">
        <span class="dot" aria-hidden="true"></span>
        <span class="label">{{ statusLabel }}</span>
      </div>
    </div>
    <p v-if="cert.context" class="context">{{ cert.context }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { ShieldCheck, ExternalLink } from 'lucide-vue-next'

const props = defineProps({
  cert: { type: Object, required: true }
})

const statusKey = computed(() => {
  const s = (props.cert.status || '').toLowerCase()
  if (s.includes('progress')) return 'in-progress'
  if (s.includes('complete')) return 'completed'
  return 'unknown'
})

const statusLabel = computed(() => {
  if (statusKey.value === 'completed' && props.cert.year) {
    return `completed · ${props.cert.year}`
  }
  return props.cert.status || ''
})
</script>

<style scoped lang="scss">
.cert-badge {
  padding: 14px 0;
  border-bottom: 1px solid var(--border);

  &:last-child {
    border-bottom: none;
  }
}

.head {
  display: grid;
  grid-template-columns: 44px 1fr auto;
  align-items: center;
  gap: 14px;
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

.verify-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--fg);
  text-decoration: none;
  transition: color 0.15s;

  .ext { opacity: 0.45; transition: opacity 0.15s; }

  &:hover {
    color: var(--accent);
    .ext { opacity: 1; }
  }
  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
    border-radius: 3px;
  }
}

.sr {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.issuer {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--fg-muted);
  margin-top: 2px;
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--fg-muted);

  .dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--fg-muted);
  }
  .label { letter-spacing: 0.04em; }

  &.s-in-progress {
    color: #f59e0b;
    .dot {
      background: #f59e0b;
      box-shadow: 0 0 6px rgba(245, 158, 11, 0.45);
      animation: cert-pulse 1.8s steps(2) infinite;
    }
  }
  &.s-completed {
    color: #4ade80;
    .dot {
      background: #4ade80;
      box-shadow: 0 0 6px rgba(74, 222, 128, 0.4);
    }
  }
}

.context {
  margin: 10px 0 0 58px;
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--fg-muted);
}

@keyframes cert-pulse {
  50% { opacity: 0.4; }
}

@media (max-width: 600px) {
  .context { margin-left: 0; }
}
</style>
