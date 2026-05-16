<template>
  <section class="page projects-page">
    <header class="head">
      <p class="slug"><span class="dim">//</span> /projects</p>
      <h1>Projects</h1>
      <p class="tagline">Things I build to understand systems better.

Some are tools. Some are labs. Some are experiments.
All of them exist because I wanted to learn something deeply or solve a real problem.</p>
    </header>

    <section v-if="featured.length" class="block">
      <header class="block-head">
        <span class="dim">//</span><span class="label">FEATURED</span>
        <span class="rule" aria-hidden="true"></span>
      </header>
      <div class="grid grid-featured">
        <ProjectCard
          v-for="p in featured"
          :key="p.slug"
          :project="p"
          featured
        />
      </div>
    </section>

    <section v-if="rest.length" class="block">
      <header class="block-head">
        <span class="dim">//</span><span class="label">ALL PROJECTS</span>
        <span class="rule" aria-hidden="true"></span>
      </header>
      <div class="grid">
        <ProjectCard v-for="p in rest" :key="p.slug" :project="p" />
      </div>
    </section>
  </section>
</template>

<script setup>
import { computed, h } from 'vue'
import { Github, Lock, ExternalLink } from 'lucide-vue-next'
import projects from '@/data/projects.js'

const featured = computed(() => projects.filter((p) => p.featured))
const rest = computed(() => projects.filter((p) => !p.featured))

// Inline card component — kept local since it's only used here.
const ProjectCard = {
  props: { project: { type: Object, required: true }, featured: { type: Boolean, default: false } },
  setup(props) {
    return () => {
      const p = props.project
      const isPublic = p.visibility === 'public'
      const statusKey = p.status || 'active'

      const link = p.url
        ? h('a', {
            href: p.url,
            target: '_blank',
            rel: 'noopener',
            class: 'cta'
          }, [h(Github, { size: 14 }), h('span', `github.com/0xj4f/${p.slug}`), h(ExternalLink, { size: 12, class: 'ext' })])
        : h('span', { class: 'locked' }, [h(Lock, { size: 13 }), h('span', 'private — going public soon')])

      return h('article', { class: ['project-card', { 'is-featured': props.featured, 'is-private': !isPublic }] }, [
        h('header', { class: 'card-row' }, [
          h('span', { class: ['vis', isPublic ? 'pub' : 'priv'] }, [
            h('span', { class: 'dot', 'aria-hidden': 'true' }),
            h('span', isPublic ? 'PUBLIC' : 'PRIVATE')
          ]),
          h('span', { class: ['status', `s-${statusKey}`] }, statusKey.toUpperCase()),
          props.featured ? h('span', { class: 'badge-featured' }, 'FEATURED') : null
        ]),
        h('h2', { class: 'name' }, p.name),
        h('p', { class: 'card-tagline' }, p.tagline),
        h('p', { class: 'card-desc' }, p.description),
        p.stack?.length ? h('ul', { class: 'stack' },
          p.stack.map((s) => h('li', { key: s }, s))
        ) : null,
        p.tags?.length ? h('ul', { class: 'tags' },
          p.tags.map((t) => h('li', { key: t }, '#' + t))
        ) : null,
        h('footer', { class: 'card-foot' }, [link])
      ])
    }
  }
}
</script>

<style scoped lang="scss">
.projects-page {
  padding-top: 24px;
  padding-bottom: 80px;
}

.head { margin-bottom: 32px; }

.slug {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--fg-muted);
  margin: 0 0 10px;
  .dim { color: var(--accent); }
}

h1 {
  font-size: 56px;
  font-weight: 600;
  letter-spacing: -0.02em;
  margin: 0 0 12px;
  color: var(--fg);
}

.tagline {
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.65;
  color: var(--fg-muted);
  white-space: pre-line;
  margin: 0;
  max-width: 720px;
}

.block { margin-bottom: 36px; }

.block-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.08em;

  .dim { color: var(--accent); }
  .label { color: var(--fg-muted); }
  .rule { flex: 1; height: 1px; background: var(--border); }
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
}
.grid-featured {
  grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
}

/* Card */
:deep(.project-card) {
  display: flex;
  flex-direction: column;
  padding: 20px 22px 18px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.015);
  transition: border-color 0.18s, transform 0.18s, background 0.18s;

  &:hover {
    border-color: var(--accent);
    background: rgba(245, 166, 35, 0.04);
    transform: translateY(-2px);
  }
}

:deep(.project-card.is-featured) {
  border-color: rgba(245, 166, 35, 0.35);
}

:deep(.card-row) {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
  font-family: var(--font-mono);
  font-size: 10.5px;
  letter-spacing: 0.08em;
}

:deep(.vis) {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--fg-muted);
}
:deep(.vis .dot) {
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 50%;
}
:deep(.vis.pub .dot) {
  background: #4ade80;
  box-shadow: 0 0 6px rgba(74, 222, 128, 0.4);
}
:deep(.vis.priv .dot) {
  background: #f59e0b;
  box-shadow: 0 0 6px rgba(245, 158, 11, 0.4);
}

:deep(.status) {
  color: var(--fg-muted);
  opacity: 0.7;
}
:deep(.status.s-active) { color: #4ade80; opacity: 0.9; }
:deep(.status.s-wip) { color: #f59e0b; opacity: 0.9; }
:deep(.status.s-archived) { color: var(--fg-muted); opacity: 0.5; }
:deep(.status.s-research) { color: #60a5fa; opacity: 0.9; }

:deep(.badge-featured) {
  margin-left: auto;
  padding: 3px 8px;
  border: 1px solid var(--accent);
  border-radius: 3px;
  color: var(--accent);
  font-size: 10px;
}

:deep(.name) {
  font-family: var(--font-mono);
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--fg);
  margin: 0 0 6px;
}

:deep(.card-tagline) {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--accent);
  margin: 0 0 12px;
  opacity: 0.95;
}

:deep(.card-desc) {
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--fg-muted);
  margin: 0 0 16px;
}

:deep(.stack),
:deep(.tags) {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  list-style: none;
  padding: 0;
  margin: 0 0 10px;
}
:deep(.stack li) {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--fg);
  padding: 2px 8px;
  background: rgba(255, 255, 255, 0.04);
  border-radius: 3px;
}
:deep(.tags li) {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--fg-muted);
  opacity: 0.85;
}

:deep(.card-foot) {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid var(--border);
}

:deep(.cta) {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--fg);
  text-decoration: none;
  transition: color 0.15s;

  .ext { opacity: 0.5; }
  &:hover {
    color: var(--accent);
    .ext { opacity: 1; }
  }
}

:deep(.locked) {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--fg-muted);
  opacity: 0.8;
}
</style>
