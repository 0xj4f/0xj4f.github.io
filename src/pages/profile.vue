<template>
  <section class="page profile-page">
    <ProfileHeader />
    <PhilosophyCard />

    <div class="parts-row">
      <PartCard v-for="part in parts" :key="part.variant" :part="part" />
    </div>

    <StatStrip :stats="profile.stats" />

    <header class="section-head">
      <span class="dim">//</span>
      <span class="title">EXPERIENCE TIMELINE</span>
    </header>
    <Timeline :entries="timeline" />

    <div class="two-col">
      <section class="skills-card">
        <header class="section-head">
          <span class="dim">//</span>
          <span class="title">SKILLS OVERVIEW</span>
        </header>
        <SkillBar v-for="skill in skills" :key="skill.label" :skill="skill" />
      </section>

      <section class="certs-card">
        <header class="section-head">
          <span class="dim">//</span>
          <span class="title">CERTIFICATIONS</span>
        </header>
        <CertBadge v-for="cert in certs" :key="cert.name" :cert="cert" />
        <button class="view-all">View All Certifications →</button>
      </section>
    </div>
  </section>
</template>

<script setup>
import ProfileHeader from '@/components/ProfileHeader.vue'
import PhilosophyCard from '@/components/PhilosophyCard.vue'
import PartCard from '@/components/PartCard.vue'
import StatStrip from '@/components/StatStrip.vue'
import Timeline from '@/components/Timeline.vue'
import SkillBar from '@/components/SkillBar.vue'
import CertBadge from '@/components/CertBadge.vue'

import profile from '@/data/profile.js'
import parts from '@/data/parts.js'
import timeline from '@/data/timeline.js'
import skills from '@/data/skills.js'
import certs from '@/data/certs.js'
</script>

<style scoped lang="scss">
.profile-page {
  padding-top: 24px;
}

.parts-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 0;
}

.section-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 4px;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  color: var(--fg-muted);

  .dim { color: var(--accent); }
  .title { color: var(--fg-muted); }
}

.two-col {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 22px;
  margin-bottom: 64px;
}

.skills-card,
.certs-card {
  padding: 22px 24px 24px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.015);
}

.view-all {
  margin-top: 16px;
  width: 100%;
  padding: 10px 14px;
  border: 1px solid var(--border-mid);
  border-radius: 6px;
  background: transparent;
  color: var(--fg);
  font-family: var(--font-mono);
  font-size: 12px;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;

  &:hover {
    background: var(--border);
    color: var(--accent);
  }
}

@media (max-width: $break-desktop) {
  .parts-row,
  .two-col {
    grid-template-columns: 1fr;
  }
}
</style>
