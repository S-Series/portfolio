import { createRouter, createWebHistory } from 'vue-router'
import { findProject } from '../datas/portfolio'

const HASH_OFFSET = 132
const HASH_SCROLL_MS = 900
const HASH_SETTLE_MS = 2500
const INPUT_EVENTS = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const

let stopHashScroll: (() => void) | undefined

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

// Scrolls down to the hash target so the reader sees where it sits on the page.
// The page keeps growing after the first paint (web font, images), so the
// target is measured again on every frame and kept aligned for a moment after
// the scroll ends. Any input from the reader hands the scroll back at once.
function scrollToHashTarget(hash: string, fromTop: boolean) {
  stopHashScroll?.()

  const target = document.getElementById(decodeURIComponent(hash.slice(1)))
  if (!target) return

  const targetTop = () =>
    Math.max(0, target.getBoundingClientRect().top + window.scrollY - HASH_OFFSET)
  const jump = (top: number) => window.scrollTo({ top, behavior: 'instant' })
  const observer = new ResizeObserver(() => jump(targetTop()))
  let frame = 0
  let timer = 0

  const stop = () => {
    cancelAnimationFrame(frame)
    window.clearTimeout(timer)
    observer.disconnect()
    INPUT_EVENTS.forEach((name) => window.removeEventListener(name, stop))
    stopHashScroll = undefined
  }
  const settle = () => {
    jump(targetTop())
    observer.observe(document.body)
    timer = window.setTimeout(stop, HASH_SETTLE_MS)
  }

  stopHashScroll = stop
  INPUT_EVENTS.forEach((name) => window.addEventListener(name, stop, { passive: true }))

  if (fromTop) jump(0)
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    settle()
    return
  }

  const startTop = window.scrollY
  let startTime = 0
  const step = (now: number) => {
    startTime ||= now
    const progress = Math.min(1, (now - startTime) / HASH_SCROLL_MS)

    if (progress === 1) {
      settle()
      return
    }

    jump(startTop + (targetTop() - startTop) * easeInOut(progress))
    frame = requestAnimationFrame(step)
  }

  frame = requestAnimationFrame(step)
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    stopHashScroll?.()
    if (savedPosition) return savedPosition
    if (to.hash) {
      scrollToHashTarget(to.hash, to.path !== from.path)
      return false
    }

    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
    },
    {
      path: '/projects',
      name: 'projects',
      component: () => import('../views/ProjectsView.vue'),
    },
    {
      path: '/projects/:slug',
      name: 'project-detail',
      component: () => import('../views/ProjectDetailView.vue'),
      props: true,
      beforeEnter: (to) => (findProject(String(to.params.slug)) ? true : { name: 'projects' }),
    },
    {
      path: '/skills',
      name: 'skills',
      component: () => import('../views/SkillsView.vue'),
    },
    {
      path: '/playground',
      name: 'playground',
      component: () => import('../views/PlaygroundView.vue'),
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('../views/ContactView.vue'),
    },
  ],
})

export default router
