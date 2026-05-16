import { ref, onMounted, onBeforeUnmount } from 'vue'

/**
 * Cycles through a list of phrases, typing one character at a time, holding
 * for `pause` ms, then deleting back to empty before moving to the next.
 * Returns a reactive `output` string and start/stop controls.
 *
 * Auto-starts on mount and clears its timer on unmount.
 */
export function useTypewriter({ phrases, speed = 60, pause = 1400, deleteSpeed = 35 }) {
  const output = ref('')
  let timer = null
  let cancelled = false

  function clear() {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
  }

  function start() {
    cancelled = false
    let counter = 0
    let i = 0
    let deleting = false

    const step = () => {
      if (cancelled) return
      const value = phrases[counter]

      if (!deleting) {
        output.value = value.slice(0, ++i)
        if (i === value.length) {
          deleting = true
          timer = setTimeout(step, pause)
          return
        }
        timer = setTimeout(step, speed)
      } else {
        output.value = value.slice(0, --i)
        if (i === 0) {
          deleting = false
          counter = (counter + 1) % phrases.length
          timer = setTimeout(step, speed)
          return
        }
        timer = setTimeout(step, deleteSpeed)
      }
    }

    timer = setTimeout(step, 400)
  }

  function stop() {
    cancelled = true
    clear()
  }

  onMounted(start)
  onBeforeUnmount(stop)

  return { output, start, stop }
}
