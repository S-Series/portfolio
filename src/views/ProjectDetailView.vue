<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import CircleLink from '../components/CircleLink.vue'
import { caseStudies } from '../datas/caseStudies'
import { findProject, portfolioProjects } from '../datas/portfolio'
import { t } from '../i18n/locale'

const props = defineProps<{ slug: string }>()

// The route guard only lets known slugs through.
const project = computed(() => findProject(props.slug)!)
const study = computed(() => caseStudies[props.slug])

const siblings = computed(() => {
  const index = portfolioProjects.findIndex((item) => item.slug === props.slug)
  const count = portfolioProjects.length
  return {
    prev: portfolioProjects[(index - 1 + count) % count]!,
    next: portfolioProjects[(index + 1) % count]!,
  }
})
</script>

<template>
  <main :key="project.slug" class="project-detail">
    <RouterLink class="back-link" to="/projects">← {{ t({ ko: '프로젝트 목록', en: 'All projects' }) }}</RouterLink>

    <header class="detail-head" aria-labelledby="detail-title">
      <div class="detail-head__copy">
        <p class="eyebrow">{{ project.code }} / {{ t(project.status) }}</p>
        <h1 id="detail-title">{{ project.title }}</h1>
        <p class="detail-meta">{{ t(project.meta) }}</p>
        <p class="detail-why">{{ study ? t(study.why) : t(project.summary) }}</p>

        <dl class="detail-facts">
          <div>
            <dt>{{ t({ ko: '기간', en: 'When' }) }}</dt>
            <dd>{{ t(project.period) }}</dd>
          </div>
          <div>
            <dt>{{ t({ ko: '역할', en: 'Role' }) }}</dt>
            <dd>{{ t(project.role) }}</dd>
          </div>
        </dl>

        <div v-if="project.url || project.repo" class="detail-actions">
          <CircleLink v-if="project.url" :href="project.url" target="_blank" rel="noopener">{{
            t({ ko: '사이트', en: 'Visit' })
          }}</CircleLink>
          <CircleLink v-if="project.repo" :href="project.repo" target="_blank" rel="noopener">{{
            t({ ko: '코드', en: 'Repo' })
          }}</CircleLink>
        </div>
      </div>

      <figure v-if="project.image" v-stick="120" v-tape="`detail-${project.code}`" class="detail-shot">
        <img
          :src="project.image"
          :alt="`${project.title} preview`"
          :class="{ 'is-contain': project.imageFit === 'contain' }"
        />
      </figure>
    </header>

    <ul v-if="project.metrics" class="metric-notes" :aria-label="t({ ko: '주요 지표', en: 'Key numbers' })">
      <li
        v-for="(metric, index) in project.metrics"
        :key="metric.value"
        v-stick="index * 110"
        :style="{ '--paper-rotation': `${[-1.2, 0.8, -0.4][index % 3]}deg` }"
      >
        <strong>{{ metric.value }}</strong>
        <span>{{ t(metric.label) }}</span>
      </li>
    </ul>

    <template v-if="study">
      <section class="detail-section" aria-labelledby="flow-title">
        <h2 id="flow-title">{{ t({ ko: '처리 흐름', en: 'How it works' }) }}</h2>
        <ol class="flow-steps">
          <li v-for="(step, index) in study.flow" :key="index" v-stick="index * 90">{{ t(step) }}</li>
        </ol>
      </section>

      <section v-if="project.screens" class="detail-section" aria-labelledby="screens-title">
        <h2 id="screens-title">{{ t({ ko: '실제 화면', en: 'Screens' }) }}</h2>
        <div class="screen-grid">
          <figure
            v-for="(screen, index) in project.screens"
            :key="screen.src"
            v-stick="index * 110"
            v-tape="`screen-${project.code}-${index}`"
            class="screen-shot"
          >
            <img :src="screen.src" :alt="t(screen.caption)" loading="lazy" />
            <figcaption>{{ t(screen.caption) }}</figcaption>
          </figure>
        </div>
      </section>

      <section class="detail-section" aria-labelledby="stories-title">
        <h2 id="stories-title">{{ t({ ko: '문제 해결', en: 'Problems I solved' }) }}</h2>
        <div class="story-grid">
          <article
            v-for="(story, index) in study.stories"
            :key="story.title.en"
            v-stick="(index % 2) * 110"
            v-tape="`story-${project.code}-${index}`"
            class="story-card"
          >
            <h3>{{ t(story.title) }}</h3>
            <dl>
              <div>
                <dt>{{ t({ ko: '문제', en: 'Problem' }) }}</dt>
                <dd>{{ t(story.problem) }}</dd>
              </div>
              <div v-if="story.cause">
                <dt>{{ t({ ko: '원인', en: 'Cause' }) }}</dt>
                <dd>{{ t(story.cause) }}</dd>
              </div>
              <div>
                <dt>{{ t({ ko: '해결', en: 'Fix' }) }}</dt>
                <dd>{{ t(story.fix) }}</dd>
              </div>
              <div class="story-result">
                <dt>{{ t({ ko: '결과', en: 'Result' }) }}</dt>
                <dd>{{ t(story.result) }}</dd>
              </div>
            </dl>
          </article>
        </div>
      </section>

      <section v-if="study.feedback" class="detail-section" aria-labelledby="feedback-title">
        <h2 id="feedback-title">{{ t({ ko: '사용자 피드백 반영', en: 'User feedback shipped' }) }}</h2>
        <p class="section-intro">{{ t(study.feedback.intro) }}</p>
        <div v-stick class="table-sheet">
          <table class="feedback-table">
            <thead>
              <tr>
                <th scope="col">{{ t({ ko: '시기', en: 'When' }) }}</th>
                <th scope="col">{{ t({ ko: '받은 의견', en: 'Request' }) }}</th>
                <th scope="col">{{ t({ ko: '반영 내용', en: 'What shipped' }) }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in study.feedback.items" :key="item.request.en">
                <td>
                  <span class="feedback-when">{{ item.when }}</span>
                  <span class="feedback-source">{{ t(item.source) }}</span>
                </td>
                <td>{{ t(item.request) }}</td>
                <td>{{ t(item.change) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="detail-section" aria-labelledby="stack-title">
        <h2 id="stack-title">{{ t({ ko: '기술 스택', en: 'Stack' }) }}</h2>
        <dl class="stack-rows">
          <div v-for="row in study.stack" :key="row.area">
            <dt>{{ row.area }}</dt>
            <dd>
              <strong>{{ row.items }}</strong>
              <span>{{ t(row.use) }}</span>
            </dd>
          </div>
        </dl>
      </section>

      <section v-if="study.lesson" class="detail-section" aria-labelledby="lesson-title">
        <h2 id="lesson-title">{{ t({ ko: '배운 점', en: 'What I learned' }) }}</h2>
        <blockquote v-stick class="lesson-note">{{ t(study.lesson) }}</blockquote>
      </section>
    </template>

    <section v-else class="detail-section" aria-labelledby="notes-title">
      <h2 id="notes-title">{{ t({ ko: '정리', en: 'Notes' }) }}</h2>
      <dl class="story-card story-card--plain">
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
        <div class="story-result">
          <dt>{{ t({ ko: '결과', en: 'Result' }) }}</dt>
          <dd>{{ t(project.result) }}</dd>
        </div>
      </dl>
      <ul class="tag-list" :aria-label="t({ ko: '사용 기술', en: 'Project tags' })">
        <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
      </ul>
    </section>

    <nav class="sibling-nav" :aria-label="t({ ko: '다른 프로젝트', en: 'Other projects' })">
      <RouterLink :to="`/projects/${siblings.prev.slug}`">← {{ siblings.prev.title }}</RouterLink>
      <RouterLink :to="`/projects/${siblings.next.slug}`">{{ siblings.next.title }} →</RouterLink>
    </nav>
  </main>
</template>

<style scoped src="./ProjectDetailView.css"></style>
