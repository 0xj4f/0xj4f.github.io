<template>
  <header class="profile-header">
    <div class="left">
      <div class="slug">/profile</div>
      <h1 class="heading">Profile</h1>
      <p class="tagline">{{ profile.tagline }}</p>
      <div class="accent-bar" aria-hidden="true"></div>
    </div>
    <div class="card">
      <div class="card-inner">
        <img class="avatar" :src="profile.avatar" :alt="profile.name" />
        <div class="info">
          <div class="name">{{ profile.name }}</div>
          <div class="role">{{ profile.role }}</div>
          <div class="meta">
            <MapPin :size="13" />
            <span>{{ profile.location }}</span>
          </div>
          <div class="meta">
            <Clock :size="13" />
            <span>{{ profile.gmt }}</span>
          </div>
          <WhoamiBlock :lines="profile.whoami" />
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { MapPin, Clock } from 'lucide-vue-next'
import WhoamiBlock from './WhoamiBlock.vue'
import profile from '@/data/profile.js'
</script>

<style scoped lang="scss">
.profile-header {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 32px;
  align-items: start;
  margin-bottom: 40px;
}

.left {
  padding-top: 8px;
}

.slug {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--fg-muted);
  margin-bottom: 10px;
}

.heading {
  font-size: 56px;
  font-weight: 600;
  letter-spacing: -0.02em;
  margin-bottom: 18px;
  color: var(--fg);
}

.tagline {
  font-size: 14px;
  line-height: 1.65;
  color: var(--fg-muted);
  white-space: pre-line;
  max-width: 540px;
}

.accent-bar {
  margin-top: 18px;
  width: 96px;
  height: 2px;
  background: var(--accent);
  opacity: 0.85;
}

.card {
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 22px 24px;
  background: rgba(255, 255, 255, 0.015);
}

.card-inner {
  display: grid;
  grid-template-columns: 86px 1fr;
  gap: 18px;
  align-items: start;
}

.avatar {
  width: 86px;
  height: 86px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid var(--border-mid);
  background: var(--bg-elevated);
}

.info {
  min-width: 0;
}

.name {
  font-size: 18px;
  font-weight: 600;
  color: var(--fg);
}

.role {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--accent);
  margin-top: 2px;
}

.meta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--fg-muted);
  margin-top: 8px;
  margin-right: 14px;
}

@media (max-width: $break-tablet) {
  .profile-header {
    grid-template-columns: 1fr;
  }
  .heading { font-size: 40px; }
}
</style>
