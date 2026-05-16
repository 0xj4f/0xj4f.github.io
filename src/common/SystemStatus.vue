<template>
  <div class="system-status">
    <div class="heading">
      <span>SYSTEM STATUS</span>
      <span class="dot" aria-hidden="true"></span>
    </div>
    <div class="row">
      <span class="label">focus</span><span class="value">devsecops</span>
      <span class="label">mode</span><span class="value">build</span>
      <span class="label">status</span><span class="value">learning</span>
      <span class="label">uptime</span><span class="value">{{ uptime }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const uptime = ref('24/7')
let interval = null

onMounted(() => {
  // Simple decorative clock — not real uptime. Updates once per minute.
  const tick = () => {
    const d = new Date()
    const hh = String(d.getHours()).padStart(2, '0')
    const mm = String(d.getMinutes()).padStart(2, '0')
    uptime.value = `${hh}:${mm}`
  }
  tick()
  interval = setInterval(tick, 30_000)
})

onBeforeUnmount(() => {
  if (interval) clearInterval(interval)
})
</script>
