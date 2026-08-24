<script setup lang="ts">
import { nextTick, onUnmounted, ref, watch } from 'vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'
import PageTurnOverlay from './components/PageTurnOverlay.vue'

type PageTurnOverlayHandle = {
  cover: (label: string) => Promise<void>
  reveal: () => Promise<void>
  cancel: () => void
}

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Skills', to: '/skills' },
  { label: 'Playground', to: '/playground' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

const isMenuOpen = ref(false)
const router = useRouter()
const turnPhase = ref<'idle' | 'covering' | 'covered' | 'revealing'>('idle')
const nextPageLabel = ref('')
const pageTurnRef = ref<PageTurnOverlayHandle>()

const pageLabels: Record<string, string> = {
  home: 'Home',
  projects: 'Projects',
  skills: 'Skills',
  playground: 'Playground',
  about: 'About',
  contact: 'Contact',
}

const closeMenu = () => {
  isMenuOpen.value = false
}

const resetPageTurn = () => {
  pageTurnRef.value?.cancel()
  turnPhase.value = 'idle'
}

const removeBeforeGuard = router.beforeEach(async (to, from) => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (from.name == null || to.fullPath === from.fullPath || prefersReducedMotion) return true
  if (turnPhase.value !== 'idle') return false

  const routeName = String(to.name ?? '')
  nextPageLabel.value = pageLabels[routeName] ?? 'Next Page'
  turnPhase.value = 'covering'

  try {
    await pageTurnRef.value?.cover(nextPageLabel.value)
  } catch {
    resetPageTurn()
    return true
  }

  turnPhase.value = 'covered'
  return true
})

const removeAfterGuard = router.afterEach((_to, _from, failure) => {
  if (failure) {
    resetPageTurn()
    return
  }

  if (turnPhase.value !== 'covered') return

  void (async () => {
    await nextTick()
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))

    if (turnPhase.value !== 'covered') return

    turnPhase.value = 'revealing'
    try {
      await pageTurnRef.value?.reveal()
    } finally {
      resetPageTurn()
    }
  })()
})

const removeErrorHandler = router.onError(resetPageTurn)

watch(turnPhase, (phase) => {
  document.body.classList.toggle('is-page-turning', phase !== 'idle')
})

onUnmounted(() => {
  resetPageTurn()
  removeBeforeGuard()
  removeAfterGuard()
  removeErrorHandler()
  document.body.classList.remove('is-page-turning')
})
</script>

<template>
  <div class="app-shell">
    <header class="site-header">
      <RouterLink class="brand-mark" to="/" aria-label="Go home">SSeries</RouterLink>

      <nav class="nav-links" aria-label="Primary navigation">
        <RouterLink v-for="item in navItems" :key="item.to" :to="item.to">
          {{ item.label }}
        </RouterLink>
      </nav>

      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="isMenuOpen"
        aria-controls="sidebar-menu"
        @click="isMenuOpen = !isMenuOpen"
      >
        Menu
      </button>
    </header>

    <button
      v-if="isMenuOpen"
      class="sidebar-backdrop"
      type="button"
      aria-label="Close menu"
      @click="closeMenu"
    ></button>

    <aside
      v-if="isMenuOpen"
      id="sidebar-menu"
      class="sidebar-menu"
      :class="{ 'is-open': isMenuOpen }"
    >
      <div class="sidebar-head">
        <span>Navigation</span>
        <button type="button" aria-label="Close menu" @click="closeMenu">Close</button>
      </div>
      <nav aria-label="Sidebar navigation">
        <RouterLink v-for="item in navItems" :key="item.to" :to="item.to" @click="closeMenu">
          {{ item.label }}
        </RouterLink>
      </nav>
    </aside>

    <PageTurnOverlay ref="pageTurnRef" :phase="turnPhase" />

    <RouterView />
  </div>
</template>
