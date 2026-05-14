<template>
  <div class="terminal-prompt">
    <span class="user">root@0xj4f</span><span>:&nbsp;</span><span class="command">{{ output }}</span><span class="cursor" aria-hidden="true"></span>
  </div>
</template>

<script setup>
import { useTypewriter } from '@/composables/useTypewriter.js'

const phrases = [
  'cat /profile',
  'ls projects/',
  'whoami',
  'cat /field-notes',
  'curl intelligence.0xj4f'
]

const { output } = useTypewriter({ phrases, speed: 55, pause: 1800, deleteSpeed: 28 })
</script>
