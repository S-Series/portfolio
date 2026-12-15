<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'
import CircleLink from '../components/CircleLink.vue'
import PaperCurl from '../components/PaperCurl.vue'
import PaperLift from '../components/PaperLift.vue'
import { paperLiftPresets } from '../components/PaperLift.presets'
import { portfolioProjects, type ProjectCategory } from '../datas/portfolio'
import { t, type L10n } from '../i18n/locale'

const groups: { category: ProjectCategory; title: L10n; note: L10n }[] = [
  {
    category: 'work',
    title: { ko: '업무·서비스', en: 'Work & Services' },
    note: { ko: '업무 흐름과 자동화를 다룬 웹 프로젝트', en: 'Web projects about business flows and automation' },
  },
  {
    category: 'game',
    title: { ko: '게임 · 아카이브', en: 'Games · Archive' },
    note: { ko: '개인적으로 오래 이어 가는 Unity 프로젝트', en: 'Long-running personal Unity projects' },
  },
]

const projectsIn = (category: ProjectCategory) =>
  portfolioProjects.filter((project) => project.category === category)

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
      <h1 id="projects-title">{{ t({ ko: '프로젝트', en: 'Projects' }) }}</h1>
      <p>
        {{
          t({
            ko: '각 프로젝트를 문제, 한 일, 결과 순서로 정리했습니다. 자세히를 누르면 처리 흐름과 문제 해결 과정을 볼 수 있어요.',
            en: 'Each project is written up as problem, what I did, and result. Open Details for the flow and the problems I solved.',
          })
        }}
      </p>
    </header>

    <section
      v-for="group in groups"
      :key="group.category"
      class="project-list"
      :aria-labelledby="`group-${group.category}`"
    >
      <header class="group-heading">
        <h2 :id="`group-${group.category}`">{{ t(group.title) }}</h2>
        <p>{{ t(group.note) }}</p>
      </header>

      <article v-for="project in projectsIn(group.category)" :key="project.code" class="project-row">
        <div class="project-copy">
          <p class="project-status">{{ t(project.status) }} / {{ project.code }}</p>
          <h2>{{ project.title }}</h2>
          <p class="project-meta">{{ t(project.meta) }}</p>
          <p class="project-period">{{ t(project.period) }} · {{ t(project.role) }}</p>

          <ul v-if="project.metrics" class="metric-strip" :aria-label="t({ ko: '주요 지표', en: 'Key numbers' })">
            <li v-for="metric in project.metrics" :key="metric.value">
              <strong>{{ metric.value }}</strong> {{ t(metric.label) }}
            </li>
          </ul>

          <dl class="case-notes">
            <div>
              <dt>{{ t({ ko: '문제', en: 'Problem' }) }}</dt>
              <dd>{{ t(project.problem) }}</dd>
            </div>
            <div>
              <dt>{{ t({ ko: '한 일', en: 'What I did' }) }}</dt>
              <dd>
                <ul>
                  <li v-for="item in project.work" :key="item.en">{{ t(item) }}</li>
                </ul>
              </dd>
            </div>
            <div>
              <dt>{{ t({ ko: '결과', en: 'Result' }) }}</dt>
              <dd>{{ t(project.result) }}</dd>
            </div>
          </dl>

          <ul class="tag-list" :aria-label="t({ ko: '사용 기술', en: 'Project tags' })">
            <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
          </ul>

          <div class="project-actions">
            <CircleLink :to="`/projects/${project.slug}`">{{ t({ ko: '자세히', en: 'Details' }) }}</CircleLink>
            <CircleLink
              v-if="project.url"
              :href="project.url"
              target="_blank"
              rel="noopener"
              >{{ t({ ko: '사이트', en: 'Visit' }) }}</CircleLink
              >
            <CircleLink
              v-if="project.repo"
              :href="project.repo"
              target="_blank"
              rel="noopener"
              >{{ t({ ko: '코드', en: 'Repo' }) }}</CircleLink
              >
          </div>
        </div>

        <a
          v-if="project.url"
          ref="projectVisuals"
          v-tape="project.code"
          class="project-visual paper-lift-trigger"
          :href="project.url"
          target="_blank"
          rel="noopener"
          :aria-label="t({ ko: `${project.title} 사이트 열기`, en: `Open ${project.title} website` })"
        >
          <PaperLift
            as="span"
            class="project-visual__paper"
            v-bind="paperLiftPresets.photo"
            :corner-size="0"
          >
            <PaperCurl>
              <img
                v-if="project.image"
                :src="project.image"
                :alt="`${project.title} preview`"
                :class="{ 'is-contain': project.imageFit === 'contain' }"
                loading="lazy"
              />
              <span v-else class="thumb-note">{{ project.title }}</span>
            </PaperCurl>
          </PaperLift>
        </a>

        <figure v-else ref="projectVisuals" v-tape="project.code" class="project-visual paper-lift-trigger">
          <PaperLift
            as="span"
            class="project-visual__paper"
            v-bind="paperLiftPresets.photo"
            :corner-size="0"
          >
            <PaperCurl>
              <img
                v-if="project.image"
                :src="project.image"
                :alt="`${project.title} preview`"
                :class="{ 'is-contain': project.imageFit === 'contain' }"
                loading="lazy"
              />
              <span v-else class="thumb-note">{{ project.title }}</span>
            </PaperCurl>
          </PaperLift>
        </figure>
      </article>
    </section>
  </main>
</template>

<style scoped src="./ProjectsView.css"></style>
