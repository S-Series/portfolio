<script setup lang="ts">
import { nextTick, onUnmounted, ref, watch } from 'vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'
import PageTurnOverlay from './components/PageTurnOverlay.vue'
import { locale, setLocale, t, type L10n } from './i18n/locale'

type PageTurnOverlayHandle = {
  cover: (label: string) => Promise<void>
  reveal: () => Promise<void>
  cancel: () => void
}

const pageLabels: Record<string, L10n> = {
  home: { ko: '홈', en: 'Home' },
  projects: { ko: '프로젝트', en: 'Projects' },
  skills: { ko: '기술', en: 'Skills' },
  playground: { ko: '실험실', en: 'Playground' },
  about: { ko: '소개', en: 'About' },
  contact: { ko: '연락', en: 'Contact' },
}

const navItems = [
  { name: 'home', to: '/' },
  { name: 'projects', to: '/projects' },
  { name: 'skills', to: '/skills' },
  { name: 'playground', to: '/playground' },
  { name: 'about', to: '/about' },
  { name: 'contact', to: '/contact' },
] as const

const toggleLocale = () => setLocale(locale.value === 'ko' ? 'en' : 'ko')

const isMenuOpen = ref(false)
const router = useRouter()
const turnPhase = ref<'idle' | 'covering' | 'covered' | 'revealing'>('idle')
const nextPageLabel = ref('')
const pageTurnRef = ref<PageTurnOverlayHandle>()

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
  const label = pageLabels[routeName]
  nextPageLabel.value = label ? t(label) : t({ ko: '다음 페이지', en: 'Next Page' })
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
      <RouterLink class="brand-mark" to="/" :aria-label="t({ ko: '홈으로', en: 'Go home' })">SSeries</RouterLink>

      <nav class="nav-links" aria-label="Primary navigation">
        <RouterLink v-for="item in navItems" :key="item.to" :to="item.to">
          {{ t(pageLabels[item.name]!) }}
        </RouterLink>
      </nav>

      <button
        class="locale-toggle"
        type="button"
        :aria-label="locale === 'ko' ? 'Switch to English' : '한국어로 보기'"
        :lang="locale === 'ko' ? 'en' : 'ko'"
        @click="toggleLocale"
      >
        {{ locale === 'ko' ? 'EN' : '한' }}
      </button>

      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="isMenuOpen"
        aria-controls="sidebar-menu"
        @click="isMenuOpen = !isMenuOpen"
      >
        {{ t({ ko: '메뉴', en: 'Menu' }) }}
      </button>
    </header>

    <button
      v-if="isMenuOpen"
      class="sidebar-backdrop"
      type="button"
      :aria-label="t({ ko: '메뉴 닫기', en: 'Close menu' })"
      @click="closeMenu"
    ></button>

    <aside
      v-if="isMenuOpen"
      id="sidebar-menu"
      class="sidebar-menu"
      :class="{ 'is-open': isMenuOpen }"
    >
      <div class="sidebar-head">
        <span>{{ t({ ko: '페이지', en: 'Navigation' }) }}</span>
        <button type="button" :aria-label="t({ ko: '메뉴 닫기', en: 'Close menu' })" @click="closeMenu">
          {{ t({ ko: '닫기', en: 'Close' }) }}
        </button>
      </div>
      <nav aria-label="Sidebar navigation">
        <RouterLink v-for="item in navItems" :key="item.to" :to="item.to" @click="closeMenu">
          {{ t(pageLabels[item.name]!) }}
        </RouterLink>
      </nav>
    </aside>

    <PageTurnOverlay ref="pageTurnRef" :phase="turnPhase" />

    <RouterView />
  </div>
</template>
