<template>
  <section class="page home-page">
    <div class="hero">
      <div class="hero-left">
        <p class="slug"><span class="dim">//</span> /home</p>
        <p class="eyebrow">{{ hero.prompt }}</p>
        <h1 class="tw-line">
          <span class="tw-prompt">&gt;</span>
          <span class="tw-text">{{ output }}</span>
          <span class="tw-cursor" aria-hidden="true"></span>
        </h1>
        <p class="tagline">{{ profile.heroTagline }}</p>
        <div class="accent-bar" aria-hidden="true"></div>
        <div class="cta-row">
          <RouterLink :to="hero.primaryCta.path" class="cta primary">
            <span>{{ hero.primaryCta.label }}</span>
            <ArrowRight :size="14" />
          </RouterLink>
          <RouterLink :to="hero.secondaryCta.path" class="cta secondary">
            <span>{{ hero.secondaryCta.label }}</span>
          </RouterLink>
        </div>
      </div>
      <div class="hero-right" aria-hidden="true">
        <PartSignalSVG />
      </div>
    </div>

    <div class="marquee" role="status" aria-label="System">
      <span class="token">
        <span class="dot" aria-hidden="true"></span>
        <span class="key">STATUS</span>
        <span class="val">online</span>
      </span>
      <span class="div" aria-hidden="true">·</span>
      <span class="token">
        <span class="key">FOCUS</span>
        <span class="val">devsecops</span>
      </span>
      <span class="div" aria-hidden="true">·</span>
      <span class="token">
        <span class="key">TZ</span>
        <span class="val">{{ profile.gmt }}</span>
      </span>
    </div>
  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { ArrowRight } from 'lucide-vue-next'
import { useTypewriter } from '@/composables/useTypewriter.js'
import PartSignalSVG from '@/components/PartSignalSVG.vue'
import profile from '@/data/profile.js'

const hero = profile.hero
const { output } = useTypewriter({
  phrases: hero.phrases,
  speed: 65,
  pause: 1600,
  deleteSpeed: 32
})
</script>

<style scoped lang="scss">
.home-page {
  padding-top: 48px;
  padding-bottom: 80px;
}

.hero {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 48px;
  align-items: center;
  margin-bottom: 56px;
}

.hero-left {
  min-width: 0;
}

.slug {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--fg-muted);
  margin: 0 0 14px;
  .dim { color: var(--accent); }
}

.eyebrow {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--accent);
  margin: 0 0 18px;
  opacity: 0.9;
}

.tw-line {
  font-family: var(--font-mono);
  font-size: clamp(32px, 5vw, 56px);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.01em;
  margin: 0 0 20px;
  color: var(--fg);
  min-height: 1.2em;
  word-break: break-word;
}

.tw-prompt {
  color: var(--accent);
  margin-right: 12px;
}

.tw-text {
  color: var(--fg);
}

.tw-cursor {
  display: inline-block;
  width: 0.55ch;
  height: 0.95em;
  background: var(--accent);
  vertical-align: -0.08em;
  margin-left: 6px;
  animation: tw-blink 1s steps(2) infinite;
}

@keyframes tw-blink {
  50% { opacity: 0; }
}

.tagline {
  font-size: 14.5px;
  line-height: 1.65;
  color: var(--fg-muted);
  white-space: pre-line;
  max-width: 560px;
  margin: 0 0 18px;
}

.accent-bar {
  width: 96px;
  height: 2px;
  background: var(--accent);
  opacity: 0.85;
  margin-bottom: 26px;
}

.cta-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 18px;
  border-radius: 6px;
  font-family: var(--font-mono);
  font-size: 13px;
  text-decoration: none;
  transition: background 0.15s, color 0.15s, border-color 0.15s, transform 0.15s;
  cursor: pointer;
  &:hover { transform: translateY(-1px); }
}

.cta.primary {
  background: var(--accent);
  color: #0a0a0a;
  border: 1px solid var(--accent);
  &:hover { background: var(--accent); filter: brightness(1.1); }
}

.cta.secondary {
  background: transparent;
  color: var(--fg);
  border: 1px solid var(--border-mid);
  &:hover {
    background: rgba(245, 166, 35, 0.08);
    color: var(--accent);
    border-color: var(--accent);
  }
}

.hero-right {
  display: block;
  opacity: 0.45;
  max-width: 360px;
  margin-left: auto;
}

.marquee {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  padding: 14px 18px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.015);
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--fg-muted);
}

.marquee .token {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.marquee .key {
  color: var(--fg-muted);
  letter-spacing: 0.06em;
}

.marquee .val {
  color: var(--fg);
}

.marquee .dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #4ade80;
  box-shadow: 0 0 8px rgba(74, 222, 128, 0.45);
  animation: tw-blink 2s steps(2) infinite;
}

.marquee .div {
  color: var(--border-mid);
  opacity: 0.7;
}

@media (max-width: $break-desktop) {
  .hero {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .hero-right { display: none; }
}

@media (max-width: $break-tablet) {
  .home-page { padding-top: 24px; }
  .tw-line { font-size: clamp(28px, 8vw, 40px); }
}
</style>
