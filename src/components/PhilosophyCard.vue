<template>
  <section
    class="philosophy"
    @mouseenter="paused = true"
    @mouseleave="paused = false"
  >
    <div class="left">
      <header class="card-head">
        <div class="slug">// PHILOSOPHY</div>
        <div class="dots" role="tablist" aria-label="Cycle quotes">
          <button
            v-for="(_, i) in profile.philosophy"
            :key="i"
            class="dot"
            :class="{ active: i === current }"
            :aria-label="`Show quote ${i + 1} of ${profile.philosophy.length}`"
            :aria-current="i === current ? 'true' : 'false'"
            role="tab"
            type="button"
            @click="goTo(i)"
          />
        </div>
      </header>

      <div class="stage">
        <blockquote
          v-for="(q, i) in profile.philosophy"
          :key="i"
          class="quote-block"
          :class="{ active: i === current }"
          :aria-hidden="i !== current"
        >
          <span class="mark" aria-hidden="true">“</span>
          <div class="body">
            <p class="quote">{{ q.quote }}</p>
            <p v-if="q.attribution" class="attribution">— {{ q.attribution }}</p>
            <p v-if="q.reflection" class="reflection">{{ q.reflection }}</p>
          </div>
        </blockquote>
      </div>
    </div>

    <div class="right" aria-hidden="true">
      <PartSignalSVG />
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import PartSignalSVG from './PartSignalSVG.vue'
import profile from '@/data/profile.js'

const INTERVAL = 8000

const current = ref(0)
const paused = ref(false)

let timer = null

function tick() {
  if (paused.value) return
  current.value = (current.value + 1) % profile.philosophy.length
}

function start() {
  stop()
  timer = setInterval(tick, INTERVAL)
}

function stop() {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

function goTo(i) {
  current.value = i
  start()
}

onMounted(start)
onBeforeUnmount(stop)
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

.card-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.slug {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--accent);
  letter-spacing: 0.06em;
}

.dots {
  display: flex;
  gap: 7px;
}

.dot {
  width: 9px;
  height: 9px;
  padding: 0;
  border: 1px solid var(--border-mid);
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;

  &:hover { border-color: var(--accent); }
  &.active {
    background: var(--accent);
    border-color: var(--accent);
  }
  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
}

.stage {
  position: relative;
  min-height: 184px;
}

.quote-block {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: 26px 1fr;
  gap: 8px;
  padding: 0 4px;
  margin: 0;

  opacity: 0;
  transform: translateY(6px);
  pointer-events: none;
  transition: opacity 0.4s ease, transform 0.4s ease;

  &.active {
    opacity: 1;
    transform: translateY(0);
    pointer-events: auto;
  }
}

.mark {
  font-family: serif;
  font-size: 38px;
  line-height: 0.6;
  color: var(--accent);
  align-self: start;
  margin-top: 10px;
  opacity: 0.85;
}

.body { min-width: 0; }

.quote {
  font-family: var(--font-mono);
  font-size: 14px;
  line-height: 1.7;
  color: var(--fg);
  margin: 0;
}

.attribution {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--accent);
  margin: 6px 0 0;
  letter-spacing: 0.02em;
}

.reflection {
  font-size: 13px;
  line-height: 1.6;
  color: var(--fg-muted);
  margin: 10px 0 0;
  padding-left: 12px;
  border-left: 2px solid var(--border-mid);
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
  .stage { min-height: 220px; }
}
</style>
