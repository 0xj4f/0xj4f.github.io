<template>
  <section v-if="post" class="page field-note-page">
    <RouterLink :to="{ name: 'field-notes' }" class="back">&larr; back to field notes</RouterLink>

    <header class="post-head">
      <p class="meta">
        <span class="date">{{ formatDate(post.date) }}</span>
        <span v-for="t in post.tags" :key="t" class="tag">#{{ t }}</span>
      </p>
      <h1>{{ post.title }}</h1>
    </header>

    <figure v-if="post.cover" class="cover">
      <img :src="post.cover" :alt="post.coverAlt || ''" />
    </figure>

    <article class="body" v-html="post.body" />

    <footer class="post-foot">
      <RouterLink :to="{ name: 'field-notes' }" class="back">&larr; back to field notes</RouterLink>
    </footer>
  </section>

  <section v-else class="page field-note-page not-found">
    <p class="slug"><span class="dim">//</span> /field-notes</p>
    <h1>Note not found.</h1>
    <p class="mono">No field note at slug <code>{{ route.params.slug }}</code>.</p>
    <RouterLink :to="{ name: 'field-notes' }" class="back">&larr; back to field notes</RouterLink>
  </section>
</template>

<script setup>
import { computed, watchEffect } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import fieldNotes from '@/data/field-notes.js'

const route = useRoute()
const post = computed(() =>
  fieldNotes.find((p) => p.slug === route.params.slug)
)

watchEffect(() => {
  if (post.value) document.title = `0xj4f / field-notes / ${post.value.title}`
})

function formatDate(iso) {
  const [y, m, d] = iso.split('-')
  const months = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC']
  return `${months[parseInt(m, 10) - 1]} ${parseInt(d, 10)}, ${y}`
}
</script>

<style scoped lang="scss">
.field-note-page {
  padding-top: 24px;
  padding-bottom: 96px;
  max-width: 760px;
}

.back {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--fg-muted);
  text-decoration: none;
  margin-bottom: 22px;
  &:hover { color: var(--accent); }
}

.post-head { margin-bottom: 28px; }

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  font-family: var(--font-mono);
  font-size: 12px;
  margin: 0 0 14px;
  color: var(--fg-muted);
}
.meta .date { color: var(--accent); }
.meta .tag { opacity: 0.85; }

h1 {
  font-size: 44px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--fg);
  margin: 0;
  line-height: 1.15;
}

.cover {
  margin: 0 0 32px;
  border: 1px solid var(--border);
  border-radius: 10px;
  overflow: hidden;
  background: #0a0a0a;
}
.cover img {
  display: block;
  width: 100%;
  height: auto;
}

.body {
  font-size: 15.5px;
  line-height: 1.75;
  color: var(--fg);

  :deep(p) {
    margin: 0 0 18px;
    color: var(--fg);
  }
  :deep(p:last-child) { margin-bottom: 0; }
  :deep(em) { color: var(--accent); font-style: italic; }
  :deep(strong) { color: var(--fg); font-weight: 600; }
  :deep(a) {
    color: var(--accent);
    text-decoration: none;
    border-bottom: 1px dashed var(--accent);
    &:hover { border-bottom-style: solid; }
  }
  :deep(code) {
    font-family: var(--font-mono);
    font-size: 0.88em;
    background: rgba(255, 255, 255, 0.04);
    padding: 1px 6px;
    border-radius: 3px;
    color: var(--accent);
  }
  :deep(blockquote) {
    margin: 0 0 20px;
    padding: 4px 0 4px 14px;
    border-left: 2px solid var(--accent);
    color: var(--fg-muted);
    font-style: italic;
  }
  :deep(ul), :deep(ol) {
    padding-left: 22px;
    margin: 0 0 18px;
    color: var(--fg);
  }
  :deep(li) { padding: 3px 0; }
  :deep(h2) {
    font-size: 22px;
    font-weight: 600;
    color: var(--fg);
    margin: 30px 0 12px;
  }
  :deep(h3) {
    font-size: 18px;
    font-weight: 600;
    color: var(--fg);
    margin: 24px 0 10px;
  }
}

.post-foot { margin-top: 40px; }

.not-found {
  .slug {
    font-family: var(--font-mono);
    font-size: 13px;
    color: var(--fg-muted);
    margin: 0 0 10px;
    .dim { color: var(--accent); }
  }
  .mono { font-family: var(--font-mono); color: var(--fg-muted); }
  code {
    background: rgba(255, 255, 255, 0.04);
    padding: 1px 6px;
    border-radius: 3px;
    color: var(--accent);
  }
}
</style>
