<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'
import PaperLift from '../components/PaperLift.vue'
import { paperLiftPresets } from '../components/PaperLift.presets'
import { portfolioProjects } from '../datas/portfolio'

const projectVisuals = useTemplateRef<HTMLElement[]>('projectVisuals')
let visualObserver: IntersectionObserver | undefined
let pageTurnObserver: MutationObserver | undefined

onMounted(() => {
  const visuals = projectVisuals.value ?? []
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!('IntersectionObserver' in window) || prefersReducedMotion) {
    visuals.forEach((visual) => {
      visual.classList.add('is-in-view')
      visual.classList.remove('is-paper-lifted')
    })
    return
  }

  visualObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-in-view', entry.isIntersecting)
        entry.target.classList.toggle('is-paper-lifted', !entry.isIntersecting)
      })
    },
    {
      rootMargin: '0px 0px -8% 0px',
      threshold: 0.18,
    },
  )

  visuals.forEach((visual) => {
    visual.classList.add('is-reveal-ready', 'is-paper-lifted')
  })

  const observeVisuals = () => {
    visuals.forEach((visual) => visualObserver?.observe(visual))
    pageTurnObserver?.disconnect()
    pageTurnObserver = undefined
  }

  if (!document.body.classList.contains('is-page-turning')) {
    observeVisuals()
    return
  }

  pageTurnObserver = new MutationObserver(() => {
    if (!document.body.classList.contains('is-page-turning')) observeVisuals()
  })
  pageTurnObserver.observe(document.body, { attributeFilter: ['class'] })
})

onBeforeUnmount(() => {
  visualObserver?.disconnect()
  pageTurnObserver?.disconnect()
})
</script>

<template>
  <main class="projects-view">
    <header class="page-intro" aria-labelledby="projects-title">
      <p class="eyebrow">Portfolio</p>
      <h1 id="projects-title">Projects</h1>
      <p>Web services and games I have shipped or am building now, with live links and source.</p>
    </header>

    <section class="project-list" aria-label="Portfolio projects">
      <article v-for="project in portfolioProjects" :key="project.code" class="project-row">
        <div class="project-copy">
          <p class="project-status">{{ project.status }} / {{ project.code }}</p>
          <h2>{{ project.title }}</h2>
          <p class="project-meta">{{ project.meta }}</p>
          <p>{{ project.summary }}</p>

          <ul class="tag-list" aria-label="Project tags">
            <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
          </ul>

          <div v-if="project.url || project.repo" class="project-actions">
            <PaperLift
              v-if="project.url"
              :href="project.url"
              v-bind="paperLiftPresets.chip"
              target="_blank"
              rel="noopener"
              >Visit</PaperLift
            >
            <PaperLift
              v-if="project.repo"
              :href="project.repo"
              v-bind="paperLiftPresets.chip"
              target="_blank"
              rel="noopener"
              >Repo</PaperLift
            >
          </div>
        </div>

        <a
          v-if="project.url"
          ref="projectVisuals"
          class="project-visual paper-lift-trigger"
          :href="project.url"
          target="_blank"
          rel="noopener"
          :aria-label="`Open ${project.title} website`"
        >
          <PaperLift as="span" class="project-visual__paper" v-bind="paperLiftPresets.photo">
            <img
              v-if="project.image"
              :src="project.image"
              :alt="`${project.title} preview`"
              loading="lazy"
            />
            <span v-else class="thumb-note">{{ project.title }}</span>
          </PaperLift>
        </a>

        <figure v-else ref="projectVisuals" class="project-visual paper-lift-trigger">
          <PaperLift as="span" class="project-visual__paper" v-bind="paperLiftPresets.photo">
            <img
              v-if="project.image"
              :src="project.image"
              :alt="`${project.title} preview`"
              loading="lazy"
            />
            <span v-else class="thumb-note">{{ project.title }}</span>
          </PaperLift>
        </figure>
      </article>
    </section>
  </main>
</template>

<style scoped src="./ProjectsView.css"></style>
