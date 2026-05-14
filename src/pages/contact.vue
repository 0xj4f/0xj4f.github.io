<template>
  <section class="page">
    <EmptyState
      slug="/contact"
      heading="Reach out."
      message="email or any of the channels below."
    />
    <ul class="links">
      <li v-for="item in social" :key="item.name">
        <a :href="item.href" target="_blank" rel="noopener noreferrer">
          <component :is="iconFor(item.icon)" :size="16" />
          <span class="name">{{ item.name }}</span>
          <span class="href">{{ humanHref(item.href) }}</span>
        </a>
      </li>
    </ul>
  </section>
</template>

<script setup>
import { Github, Twitter, Linkedin, Mail } from 'lucide-vue-next'
import EmptyState from '@/components/EmptyState.vue'
import social from '@/data/social.js'

const icons = { Github, Twitter, Linkedin, Mail }
function iconFor(name) {
  return icons[name] || Mail
}
function humanHref(href) {
  return href.replace(/^mailto:/, '').replace(/^https?:\/\//, '')
}
</script>

<style scoped lang="scss">
.links {
  list-style: none;
  margin: 24px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;

  li a {
    display: grid;
    grid-template-columns: 24px 90px 1fr;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    border-radius: 6px;
    font-family: var(--font-mono);
    font-size: 13px;
    color: var(--fg-muted);
    transition: background 0.15s, color 0.15s;

    &:hover {
      color: var(--accent);
      background: var(--border);
    }

    .name { color: var(--fg); }
    .href { color: var(--fg-muted); }
  }
}
</style>
