import type { Directive } from 'vue'

/**
 * v-stick: the first time an element scrolls into view, it is "stuck onto the page"
 * like a memo (see styles/stick.css). Value = extra delay in ms, for staggering.
 * Does nothing when the user prefers reduced motion.
 */

const pending = new WeakMap<Element, number>()
let observer: IntersectionObserver | undefined

const reveal = (el: HTMLElement) => {
  el.style.setProperty('--stick-delay', `${pending.get(el) ?? 0}ms`)
  el.classList.add('is-stuck')
  pending.delete(el)
}

const whenPageSettled = (run: () => void) => {
  if (!document.body.classList.contains('is-page-turning')) {
    run()
    return
  }
  const watcher = new MutationObserver(() => {
    if (document.body.classList.contains('is-page-turning')) return
    watcher.disconnect()
    run()
  })
  watcher.observe(document.body, { attributeFilter: ['class'] })
}

const getObserver = () => {
  observer ??= new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const el = entry.target as HTMLElement
        observer?.unobserve(el)
        whenPageSettled(() => reveal(el))
      })
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.12 },
  )
  return observer
}

export const vStick: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }
    pending.set(el, binding.value ?? 0)
    el.classList.add('stick-in')
    getObserver().observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
    pending.delete(el)
  },
}

declare module 'vue' {
  interface GlobalDirectives {
    vStick: typeof vStick
  }
}
