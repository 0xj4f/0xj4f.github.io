<template>
  <section class="page resume-page">
    <header class="resume-head">
      <div class="meta">
        <p class="slug"><span class="dim">//</span> /resume</p>
        <h1>Jean Andrew Fuentes</h1>
        <p class="role-line">{{ profile.role }} · Offensive Security · Secure System Architecture</p>
        <p class="loc">{{ profile.location }} ({{ profile.gmt }})</p>
        <p class="contact">
          <a href="mailto:0xj4f.sh@gmail.com">0xj4f.sh@gmail.com</a>
          <span class="sep">·</span>
          <a href="https://github.com/0xj4f" target="_blank" rel="noopener">github.com/0xj4f</a>
          <span class="sep">·</span>
          <a href="https://www.linkedin.com/in/jeanandrew/" target="_blank" rel="noopener">linkedin.com/in/jeanandrew</a>
        </p>
      </div>
      <div class="actions">
        <button class="cta print-cta" @click="onPrint">
          <Printer :size="14" />
          <span>Print Resume</span>
        </button>
        <a class="cta link-cta" href="/resume/" target="_blank" rel="noopener">
          <ExternalLink :size="14" />
          <span>Static Version</span>
        </a>
      </div>
    </header>

    <section class="summary-block">
      <header class="section-head">
        <span class="dim">//</span><span class="title">PROFILE</span>
      </header>
      <p class="summary">{{ resume.summary }}</p>
    </section>

    <section class="experience-block">
      <header class="section-head">
        <span class="dim">//</span><span class="title">EXPERIENCE</span>
      </header>
      <article
        v-for="role in resume.experience"
        :key="role.company + role.when"
        class="role"
      >
        <header class="role-head">
          <div>
            <h3 class="role-title">{{ role.title }}</h3>
            <p class="role-co">{{ role.company }}</p>
          </div>
          <span class="role-when">{{ role.when }}</span>
        </header>
        <ul>
          <li v-for="b in role.bullets" :key="b">{{ b }}</li>
        </ul>
      </article>
    </section>

    <div class="two-col">
      <section class="skills-card">
        <header class="section-head">
          <span class="dim">//</span><span class="title">SKILLS</span>
        </header>
        <div v-for="g in resume.skillGroups" :key="g.label" class="skill-group">
          <p class="group-label">{{ g.label }}</p>
          <p class="group-items">{{ g.items.join(' · ') }}</p>
        </div>
      </section>

      <section class="side-card">
        <header class="section-head">
          <span class="dim">//</span><span class="title">CERTIFICATIONS</span>
        </header>
        <CertBadge v-for="cert in certs" :key="cert.name" :cert="cert" />

        <header class="section-head edu-head">
          <span class="dim">//</span><span class="title">EDUCATION</span>
        </header>
        <div class="education">
          <p class="school">{{ resume.education.school }}</p>
          <p class="major">{{ resume.education.major }}</p>
          <p class="when">{{ resume.education.when }}</p>
          <p class="note">{{ resume.education.note }}</p>
        </div>
      </section>
    </div>
  </section>
</template>

<script setup>
import { Printer, ExternalLink } from 'lucide-vue-next'
import CertBadge from '@/components/CertBadge.vue'
import profile from '@/data/profile.js'
import resume from '@/data/resume.js'
import certs from '@/data/certs.js'

function onPrint() {
  window.print()
}
</script>

<style scoped lang="scss">
.resume-page { padding-top: 24px; padding-bottom: 64px; }

.resume-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 24px;
  padding-bottom: 22px;
  border-bottom: 1px solid var(--border);
  margin-bottom: 24px;

  .slug {
    font-family: var(--font-mono);
    font-size: 12px;
    margin: 0 0 8px;
    .dim { color: var(--accent); }
  }
  h1 {
    font-size: 36px;
    font-weight: 600;
    letter-spacing: -0.02em;
    margin: 0 0 6px;
    color: var(--fg);
  }
  .role-line {
    font-size: 14px;
    color: var(--fg-muted);
    margin: 0 0 4px;
  }
  .loc {
    font-family: var(--font-mono);
    font-size: 12px;
    color: var(--fg-muted);
    margin: 0 0 10px;
  }
  .contact {
    font-family: var(--font-mono);
    font-size: 12px;
    color: var(--fg-muted);
    margin: 0;
    a { color: var(--fg-muted); text-decoration: none; }
    a:hover { color: var(--accent); }
    .sep { margin: 0 6px; opacity: 0.5; }
  }
  .actions {
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex-shrink: 0;
  }
  .cta {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 14px;
    border: 1px solid var(--border-mid);
    border-radius: 6px;
    background: transparent;
    color: var(--fg);
    font-family: var(--font-mono);
    font-size: 12px;
    cursor: pointer;
    text-decoration: none;
    transition: background 0.15s, color 0.15s, border-color 0.15s;
    &:hover {
      background: rgba(245, 166, 35, 0.08);
      color: var(--accent);
      border-color: var(--accent);
    }
  }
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

.summary-block .summary {
  font-size: 14px;
  line-height: 1.65;
  color: var(--fg);
  white-space: pre-line;
  margin: 0 4px 24px;
  max-width: 760px;
}

.experience-block { margin-bottom: 28px; }
.role {
  padding: 18px 0;
  border-bottom: 1px solid var(--border);
  &:last-child { border-bottom: none; }
}
.role-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  margin-bottom: 10px;
}
.role-title {
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 2px;
  color: var(--fg);
}
.role-co {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--accent);
  margin: 0;
}
.role-when {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--fg-muted);
  white-space: nowrap;
}
.role ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
.role li {
  font-size: 13px;
  line-height: 1.55;
  color: var(--fg-muted);
  padding: 3px 0 3px 16px;
  position: relative;
  &::before {
    content: '›';
    position: absolute;
    left: 0;
    color: var(--accent);
    font-family: var(--font-mono);
  }
}

.two-col {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 22px;
}
.skills-card,
.side-card {
  padding: 20px 22px 22px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.015);
}
.skill-group { margin-bottom: 14px; }
.skill-group:last-child { margin-bottom: 0; }
.group-label {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  color: var(--fg);
  margin: 0 0 4px;
  text-transform: lowercase;
  letter-spacing: 0.04em;
}
.group-items {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--fg-muted);
  line-height: 1.6;
  margin: 0;
}

.edu-head { margin-top: 22px; }
.education {
  padding: 4px;
  .school { font-size: 14px; font-weight: 600; color: var(--fg); margin: 0 0 2px; }
  .major { font-size: 12.5px; color: var(--fg-muted); margin: 0 0 2px; }
  .when {
    font-family: var(--font-mono);
    font-size: 11.5px;
    color: var(--fg-muted);
    margin: 0 0 8px;
  }
  .note { font-size: 12px; color: var(--fg-muted); line-height: 1.55; margin: 0; }
}

@media (max-width: $break-desktop) {
  .resume-head { flex-direction: column; }
  .two-col { grid-template-columns: 1fr; }
}
</style>

<style>
@media print {
  :root {
    --bg: #ffffff !important;
    --fg: #111418 !important;
    --fg-muted: #5a6471 !important;
    --accent: #b87a00 !important;
    --border: #e3e6ea !important;
    --border-mid: #cfd4da !important;
  }
  html, body { background: #ffffff !important; }
  .sidebar-nav,
  .top-bar,
  .terminal-prompt,
  .system-status,
  .particle-bg,
  #tsparticles,
  .resume-head .actions { display: none !important; }
  .app-content {
    margin-left: 0 !important;
    padding: 0 !important;
  }
  .page { padding: 0 !important; max-width: 100% !important; }
  .resume-page { padding: 12mm !important; }
  .role { break-inside: avoid; }
  .skills-card, .side-card {
    background: transparent !important;
    border-color: var(--border) !important;
  }
  a { color: var(--fg) !important; text-decoration: none !important; }
}
</style>
