<template>
  <Teleport to="body">
    <Transition name="palette">
      <div
        v-if="ui.paletteOpen"
        class="palette-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label="Navigate"
        @click.self="ui.closePalette"
        @keydown="onKeydown"
      >
        <div class="palette">
          <div class="prompt-row">
            <span class="prompt-prefix">root@0xj4f: cd&nbsp;</span>
            <input
              ref="inputEl"
              v-model="query"
              type="text"
              class="prompt-input"
              placeholder="profile"
              autocomplete="off"
              autocorrect="off"
              spellcheck="false"
              :aria-activedescendant="filtered.length ? `palette-item-${highlightIndex}` : null"
              aria-controls="palette-list"
            />
          </div>

          <ul
            v-if="filtered.length"
            id="palette-list"
            class="palette-list"
            role="listbox"
          >
            <li
              v-for="(item, i) in filtered"
              :id="`palette-item-${i}`"
              :key="item.path"
              class="palette-item"
              :class="{ active: i === highlightIndex }"
              role="option"
              :aria-selected="i === highlightIndex"
              @mouseenter="highlightIndex = i"
              @click="select(item)"
            >
              <component :is="iconFor(item.icon)" :size="16" class="icon" />
              <span class="label">{{ item.label }}</span>
            </li>
          </ul>
          <p v-else class="empty">no match for "{{ query }}"</p>

          <footer class="palette-foot">
            <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
            <span><kbd>Enter</kbd> open</span>
            <span><kbd>Esc</kbd> close</span>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { Home, User, Folder, Notebook, FileText, Mail } from 'lucide-vue-next'
import { useUiStore } from '@/stores/ui.js'
import navigation from '@/data/navigation.js'

const ui = useUiStore()
const router = useRouter()
const query = ref('')
const highlightIndex = ref(0)
const inputEl = ref(null)

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return navigation
  return navigation.filter((item) => item.label.toLowerCase().includes(q))
})

watch(filtered, () => {
  highlightIndex.value = 0
})

watch(
  () => ui.paletteOpen,
  async (open) => {
    if (open) {
      query.value = ''
      highlightIndex.value = 0
      await nextTick()
      inputEl.value?.focus()
    }
  }
)

const icons = { Home, User, Folder, Notebook, FileText, Mail }
function iconFor(name) {
  return icons[name] || Folder
}

function select(item) {
  router.push(item.path)
  ui.closePalette()
}

function onKeydown(e) {
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    const len = filtered.value.length
    if (!len) return
    highlightIndex.value = (highlightIndex.value + 1) % len
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    const len = filtered.value.length
    if (!len) return
    highlightIndex.value = (highlightIndex.value - 1 + len) % len
  } else if (e.key === 'Enter') {
    e.preventDefault()
    const item = filtered.value[highlightIndex.value]
    if (item) select(item)
  } else if (e.key === 'Escape') {
    e.preventDefault()
    ui.closePalette()
  }
}
</script>

<style scoped lang="scss">
.palette-backdrop {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(0, 0, 0, 0.78);
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 15vh 16px 16px;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}

.palette {
  width: 100%;
  max-width: 560px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-mid);
  border-radius: 10px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.prompt-row {
  display: flex;
  align-items: center;
  padding: 16px 18px;
  border-bottom: 1px solid var(--border);
}

.prompt-prefix {
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 14px;
  white-space: nowrap;
}

.prompt-input {
  flex: 1;
  min-width: 0;
  background: transparent;
  border: 0;
  outline: 0;
  color: var(--fg);
  font-family: var(--font-mono);
  font-size: 14px;
  padding: 0;
  margin: 0;
  caret-color: var(--accent);

  &::placeholder {
    color: var(--fg-dim);
    opacity: 0.6;
  }
}

.palette-list {
  list-style: none;
  padding: 6px;
  margin: 0;
  max-height: 50vh;
  overflow-y: auto;
}

.palette-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-radius: 6px;
  cursor: pointer;
  color: var(--fg-muted);
  font-family: var(--font-mono);
  font-size: 13px;
  transition: background 0.1s ease, color 0.1s ease;

  .icon {
    color: var(--fg-muted);
    flex-shrink: 0;
  }

  .label {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &.active {
    background: var(--border);
    color: var(--accent);
    .icon { color: var(--accent); }
  }
}

.empty {
  padding: 22px;
  text-align: center;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--fg-muted);
  opacity: 0.7;
}

.palette-foot {
  display: flex;
  gap: 16px;
  padding: 10px 18px;
  border-top: 1px solid var(--border);
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--fg-muted);
  flex-wrap: wrap;

  kbd {
    display: inline-block;
    padding: 2px 6px;
    border: 1px solid var(--border-mid);
    border-radius: 3px;
    margin-right: 4px;
    font-size: 10px;
    color: var(--fg);
    background: rgba(255, 255, 255, 0.02);
  }
}

.palette-enter-active,
.palette-leave-active {
  transition: opacity 0.18s ease;
  .palette {
    transition: transform 0.22s cubic-bezier(0.4, 0, 0.2, 1);
  }
}
.palette-enter-from,
.palette-leave-to {
  opacity: 0;
  .palette {
    transform: translateY(-12px) scale(0.98);
  }
}

@media (max-width: 767px) {
  .palette-backdrop { padding: 60px 12px 12px; }
  .palette { max-width: 100%; }
  .palette-foot { display: none; }
}
</style>
