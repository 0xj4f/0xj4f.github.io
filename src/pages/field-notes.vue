<template>
  <section class="page field-notes-page">
    <header class="head">
      <p class="slug"><span class="dim">//</span> /field-notes</p>
      <h1>Field Notes</h1>
      <p class="tagline">Tactical notes from the lab. Not polished articles.</p>
    </header>

    <div v-if="posts.length === 0" class="empty">
      <p class="mono">No notes yet. Working on it.</p>
    </div>

    <div v-else class="grid">
      <RouterLink
        v-for="post in posts"
        :key="post.slug"
        :to="{ name: 'field-note', params: { slug: post.slug } }"
        class="card"
      >
        <div v-if="post.cover" class="cover">
          <img :src="post.cover" :alt="post.coverAlt || ''" loading="lazy" />
        </div>
        <div class="card-body" :class="{ 'no-cover': !post.cover }">
          <p class="card-meta">
            <span class="date">{{ formatDate(post.date) }}</span>
            <span v-for="t in post.tags" :key="t" class="tag">#{{ t }}</span>
          </p>
          <h2 class="card-title">{{ post.title }}</h2>
          <p class="card-excerpt">{{ post.excerpt }}</p>
          <p class="read">read &rarr;</p>
        </div>
      </RouterLink>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import fieldNotes from '@/data/field-notes.js'

const posts = computed(() => [...fieldNotes].sort((a, b) => b.date.localeCompare(a.date)))

function formatDate(iso) {
  const [y, m, d] = iso.split('-')
  const months = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC']
  return `${months[parseInt(m, 10) - 1]} ${parseInt(d, 10)}, ${y}`
}
</script>

<style scoped lang="scss">
.field-notes-page {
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
  color: var(--fg-muted);
  margin: 0;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.card {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  border: 1px solid var(--border);
  border-radius: 10px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.015);
  transition: border-color 0.18s, transform 0.18s, background 0.18s;

  &:hover {
    border-color: var(--accent);
    background: rgba(245, 166, 35, 0.04);
    transform: translateY(-2px);

    .read { color: var(--accent); }
    .cover img { transform: scale(1.03); }
  }
  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
}

.cover {
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: #0a0a0a;
  border-bottom: 1px solid var(--border);
}
.cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.card-body {
  padding: 16px 18px 18px;
}
.card-body.no-cover {
  padding-top: 22px;
}

.card-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0 0 10px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--fg-muted);
}
.card-meta .date { color: var(--accent); }
.card-meta .tag {
  color: var(--fg-muted);
  opacity: 0.85;
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--fg);
  margin: 0 0 8px;
}

.card-excerpt {
  font-size: 13px;
  line-height: 1.55;
  color: var(--fg-muted);
  margin: 0 0 14px;
}

.read {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--fg-muted);
  margin: 0;
  transition: color 0.15s;
}

.empty {
  padding: 40px 0;
  .mono { font-family: var(--font-mono); color: var(--fg-muted); }
}
</style>
