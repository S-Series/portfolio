import { createRouter, createWebHistory } from 'vue-router'
import { findProject } from '../datas/portfolio'

const HASH_OFFSET = 132
const HASH_SETTLE_MS = 2500

// The page keeps growing after the first paint (web font, images), so a single
// scroll lands short of the target. Keep the target aligned until the layout
// settles or the reader starts scrolling.
function keepHashTargetAligned(hash: string) {
  const target = document.getElementById(decodeURIComponent(hash.slice(1)))
  if (!target) return

  const align = () =>
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - HASH_OFFSET,
      behavior: 'instant',
    })
  const observer = new ResizeObserver(align)
  const inputEvents = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const
  const stop = () => {
    observer.disconnect()
    window.clearTimeout(timer)
    inputEvents.forEach((name) => window.removeEventListener(name, stop))
  }
  const timer = window.setTimeout(stop, HASH_SETTLE_MS)

  inputEvents.forEach((name) => window.addEventListener(name, stop, { passive: true }))
  observer.observe(document.body)
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      keepHashTargetAligned(to.hash)
      return { el: to.hash, top: HASH_OFFSET }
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
