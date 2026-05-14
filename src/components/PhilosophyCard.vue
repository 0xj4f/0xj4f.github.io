<template>
  <section class="philosophy">
    <div class="left">
      <div class="slug">// PHILOSOPHY</div>
      <blockquote>
        <span class="mark" aria-hidden="true">“</span>
        <span class="quote">{{ profile.philosophy }}</span>
      </blockquote>
    </div>
    <div class="right">
      <PartSignalSVG />
    </div>
  </section>
</template>

<script setup>
import PartSignalSVG from './PartSignalSVG.vue'
import profile from '@/data/profile.js'
</script>

<style scoped lang="scss">
.philosophy {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 24px;
  align-items: stretch;
  padding: 22px 24px;
  border: 1px solid var(--border);
  border-radius: 10px;
  margin-bottom: 32px;
  background: rgba(255, 255, 255, 0.015);
}

.slug {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--accent);
  letter-spacing: 0.06em;
  margin-bottom: 16px;
}

blockquote {
  display: grid;
  grid-template-columns: 26px 1fr;
  gap: 8px;
  padding-left: 4px;
}

.mark {
  font-family: serif;
  font-size: 44px;
  line-height: 0.6;
  color: var(--accent);
  align-self: start;
  margin-top: 10px;
}

.quote {
  font-family: var(--font-mono);
  font-size: 14px;
  line-height: 1.7;
  color: var(--fg);
  white-space: pre-line;
}

.right {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 140px;
}

@media (max-width: $break-tablet) {
  .philosophy {
    grid-template-columns: 1fr;
  }
}
</style>
