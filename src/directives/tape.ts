import type { Directive } from 'vue'

/*
 * v-tape places a paper's tape at a random-looking spot along its top edge,
 * between 30% and 70% of the width, with a small tilt.
 * The spot is derived from a seed (the bound value, or the element's text),
 * so it stays put across re-renders and reloads instead of jumping around.
 */

const hash = (seed: string) => {
  let h = 2166136261
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export const vTape: Directive<HTMLElement, string | number | undefined> = {
  mounted(el, binding) {
    const seed = String(binding.value ?? el.textContent?.trim().slice(0, 80) ?? '')
    const h = hash(seed)
    const x = 30 + ((h & 0xffff) / 0xffff) * 40
    const tilt = -4 + ((h >>> 16) / 0xffff) * 8
    el.style.setProperty('--tape-x', `${x.toFixed(1)}%`)
    el.style.setProperty('--tape-rot', `${tilt.toFixed(1)}deg`)
  },
}

declare module 'vue' {
  interface GlobalDirectives {
    vTape: typeof vTape
  }
}
