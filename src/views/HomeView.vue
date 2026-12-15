<script setup lang="ts">
import { ref } from 'vue'
import CircleLink from '../components/CircleLink.vue'
import PaperCurl from '../components/PaperCurl.vue'
import PaperLift from '../components/PaperLift.vue'
import { paperLiftPresets } from '../components/PaperLift.presets'
import { contactEmail, portfolioProjects } from '../datas/portfolio'
import { t, type L10n } from '../i18n/locale'

/* Hero: who, proof, and how to reach me, readable in the first ten seconds. */
const heroRole: L10n = {
  ko: '프론트엔드를 중심으로, 업무 문제를 화면과 자동화로 푸는 개발자',
  en: 'A frontend-centered developer who solves work problems with interfaces and automation',
}

const heroMetrics: { value: L10n; label: L10n }[] = [
  {
    value: { ko: '출시 · 운영 중', en: 'Shipped · Live' },
    label: { ko: 'WuWa DEV를 혼자 만들어 2026.06 정식 출시', en: 'Built WuWa DEV solo, launched June 2026' },
  },
  {
    value: { ko: '10,268회', en: '10,268' },
    label: { ko: '최근 90일 페이지 조회', en: 'page views in the last 90 days' },
  },
  {
    value: { ko: '13건', en: '13' },
    label: { ko: '사용자 요청을 업데이트로 반영', en: 'user requests shipped as updates' },
  },
]

const lookingFor: L10n[] = [
  { ko: '프론트엔드 개발 (React · TypeScript)', en: 'Frontend development (React · TypeScript)' },
  { ko: 'ERP · SaaS 솔루션', en: 'ERP · SaaS solutions' },
  { ko: 'AI 도구를 활용하는 직무', en: 'Roles built around AI tools' },
  { ko: '업무 자동화 · RPA (UiPath 등)', en: 'Workflow automation · RPA (UiPath, etc.)' },
]

/* Projects: WuWa DEV is the lead story; the others back it up. */
const featured = portfolioProjects.find((project) => project.slug === 'wuwa-dev')!
const supporting = portfolioProjects.filter((project) => project.slug === 'alpha-media' || project.slug === 'remind')

const highlights: Record<string, L10n> = {
  'wuwa-dev': {
    ko: '드래그 정렬 버그를 상태 책임을 나눠 해결했고, 게시판 목록 조회를 386ms에서 147ms로 줄였습니다.',
    en: 'Fixed a drag-reorder bug by splitting state ownership, and cut board list loads from 386ms to 147ms.',
  },
  'alpha-media': {
    ko: '동시 요청 20개 통합 테스트로 중복 결제·발급이 막히는지 검증했습니다.',
    en: 'Integration tests with 20 concurrent requests prove duplicate payments and issuance are blocked.',
  },
  'remind': {
    ko: '채보 규칙과 효과 연결을 EditMode 테스트로 검증하며 개발하고 있습니다.',
    en: 'Chart rules and effect wiring are guarded by EditMode tests.',
  },
}

/* Skills: one compact sheet instead of six cards. */
const skillRows: { label: L10n; items: string[] }[] = [
  { label: { ko: '프론트엔드', en: 'Frontend' }, items: ['React 19', 'TypeScript', 'Vite', 'Zustand', 'dnd-kit', 'Vue 3'] },
  {
    label: { ko: '서버 · 데이터', en: 'Server & data' },
    items: ['Fastify', 'FastAPI', 'Spring Boot', 'Supabase (PostgreSQL)', 'Redis'],
  },
  { label: { ko: 'OCR · 자동화', en: 'OCR & automation' }, items: ['PaddleOCR', 'tesseract.js', 'OpenCV.js', 'Web Worker'] },
  {
    label: { ko: '배포 · 검증', en: 'Ship & verify' },
    items: ['Vercel', 'Railway', 'Hugging Face Spaces', 'GitHub Actions', 'pytest'],
  },
  { label: { ko: 'AI 협업', en: 'AI tools' }, items: ['Claude', 'Codex', 'Gemini', 'AGENTS.md'] },
]

const copied = ref(false)
let copiedTimer: ReturnType<typeof setTimeout> | undefined

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(contactEmail)
    copied.value = true
    clearTimeout(copiedTimer)
    copiedTimer = setTimeout(() => (copied.value = false), 1800)
  } catch {
    window.location.href = `mailto:${contactEmail}`
  }
}

const paperRotation = (index: number, salt: number, range = 0.6) => {
  const value = Math.sin((index + 1) * 12.9898 + salt * 78.233) * 43758.5453
  const normalized = value - Math.floor(value)
  return `${((normalized * 2 - 1) * range).toFixed(2)}deg`
}
</script>

<template>
  <main class="home-view">
    <section class="screen-section hero-section" aria-labelledby="hero-title">
      <div class="section-inner hero-inner">
        <div class="hero-copy">
          <p class="eyebrow">Portfolio</p>
          <h1 id="hero-title">{{ t({ ko: '안녕하세요, SSeries입니다.', en: "Hello, I'm SSeries." }) }}</h1>
          <p class="hero-role">{{ t(heroRole) }}</p>
          <p class="hero-description">
            {{
              t({
                ko: '게임 스크린샷을 OCR로 읽어 스펙 카드를 만드는 웹 서비스를 혼자 기획·개발·배포했고, 정식 출시 후 지금까지 직접 운영하고 있습니다.',
                en: 'I planned, built, and shipped a web service that reads game screenshots with OCR and turns them into spec cards, and I have run it myself since launch.',
              })
            }}
          </p>

          <ul class="hero-metrics" :aria-label="t({ ko: '주요 성과', en: 'Highlights' })">
            <li
              v-for="(metric, index) in heroMetrics"
              :key="metric.label.en"
              v-stick="320 + index * 110"
              :style="`--paper-rotation: ${paperRotation(index, 4, 1.4)}`"
            >
              <strong>{{ t(metric.value) }}</strong>
              <span>{{ t(metric.label) }}</span>
            </li>
          </ul>

          <div class="link-row">
            <CircleLink to="/projects">{{ t({ ko: '프로젝트 보기', en: 'See projects' }) }}</CircleLink>
            <CircleLink :href="`mailto:${contactEmail}`">{{ t({ ko: '메일 보내기', en: 'Email me' }) }}</CircleLink>
          </div>
        </div>

        <aside v-stick="200" class="summary-panel" :aria-label="t({ ko: '지금 찾는 일', en: 'Open to' })">
          <span v-tape="'summary'" class="tape-piece" aria-hidden="true"></span>
          <div class="paper-sheet summary-sheet">
            <p class="summary-kicker">{{ t({ ko: '지금 찾는 일', en: 'Open to' }) }}</p>
            <ul>
              <li v-for="role in lookingFor" :key="role.en">{{ t(role) }}</li>
            </ul>
            <a class="summary-mail" :href="`mailto:${contactEmail}`">{{ contactEmail }}</a>
          </div>
        </aside>
      </div>
    </section>

    <section class="screen-section project-section" aria-labelledby="projects-title">
      <div class="section-inner">
        <div class="section-heading">
          <p class="eyebrow">Selected Work</p>
          <h2 id="projects-title">{{ t({ ko: '프로젝트', en: 'Projects' }) }}</h2>
        </div>

        <article v-stick class="project-card project-card--featured" style="--paper-rotation: -0.3deg">
          <span v-tape="featured.title" class="tape-piece" aria-hidden="true"></span>
          <div class="paper-sheet project-sheet featured-sheet">
            <PaperLift
              v-if="featured.url"
              class="project-thumb"
              :href="featured.url"
              v-bind="paperLiftPresets.thumbnail"
              :corner-size="0"
              target="_blank"
              rel="noopener"
            >
              <PaperCurl>
                <img
                  v-if="featured.image"
                  :src="featured.image"
                  :alt="`${featured.title} preview`"
                  :class="{ 'is-contain': featured.imageFit === 'contain' }"
                />
                <span v-else class="thumb-note">{{ featured.title }}</span>
              </PaperCurl>
            </PaperLift>
            <div class="featured-copy">
              <span class="project-code">{{ featured.code }} · {{ t(featured.status) }}</span>
              <h3>{{ featured.title }}</h3>
              <p class="project-meta">{{ t(featured.meta) }}</p>
              <p>{{ t(featured.summary) }}</p>
              <p class="project-highlight">{{ t(highlights[featured.slug]!) }}</p>
              <ul class="tag-row">
                <li v-for="tag in featured.tags" :key="tag">{{ tag }}</li>
              </ul>
              <div class="link-row">
                <CircleLink v-if="featured.url" :href="featured.url" target="_blank" rel="noopener">{{
                  t({ ko: '사이트', en: 'Visit' })
                }}</CircleLink>
                <CircleLink v-if="featured.repo" :href="featured.repo" target="_blank" rel="noopener">{{
                  t({ ko: '코드', en: 'Repo' })
                }}</CircleLink>
                <CircleLink :to="`/projects/${featured.slug}`">{{ t({ ko: '자세히', en: 'Details' }) }}</CircleLink>
              </div>
            </div>
          </div>
        </article>

        <div class="project-grid">
          <article
            v-for="(project, index) in supporting"
            :key="project.title"
            v-stick="index * 110"
            class="project-card"
            :style="`--paper-rotation: ${paperRotation(index, 1)}`"
          >
            <span v-tape="project.title" class="tape-piece" aria-hidden="true"></span>
            <div class="paper-sheet project-sheet">
              <span class="project-code">{{ project.code }} · {{ t(project.status) }}</span>
              <h3>{{ project.title }}</h3>
              <p>{{ t(project.summary) }}</p>
              <p class="project-highlight">{{ t(highlights[project.slug]!) }}</p>
              <div class="link-row">
                <CircleLink v-if="project.url" :href="project.url" target="_blank" rel="noopener">{{
                  t({ ko: '사이트', en: 'Visit' })
                }}</CircleLink>
                <CircleLink v-if="project.repo" :href="project.repo" target="_blank" rel="noopener">{{
                  t({ ko: '코드', en: 'Repo' })
                }}</CircleLink>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="screen-section skill-section" aria-labelledby="skills-title">
      <div class="section-inner split-inner">
        <div class="section-heading">
          <p class="eyebrow">Capabilities</p>
          <h2 id="skills-title">{{ t({ ko: '다뤄 본 기술', en: 'Skills' }) }}</h2>
        </div>

        <div v-stick class="skill-panel-wrap" style="--paper-rotation: 0.25deg">
          <span v-tape="'skills'" class="tape-piece" aria-hidden="true"></span>
          <dl class="paper-sheet skill-sheet">
            <div v-for="row in skillRows" :key="row.label.en" class="skill-row">
              <dt>{{ t(row.label) }}</dt>
              <dd>
                <ul class="tag-row">
                  <li v-for="item in row.items" :key="item">{{ item }}</li>
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <section class="screen-section contact-section" aria-labelledby="contact-title">
      <div class="section-inner">
        <div v-stick class="contact-card" style="--paper-rotation: -0.4deg">
          <span v-tape="'contact'" class="tape-piece" aria-hidden="true"></span>
          <div class="paper-sheet contact-sheet">
            <p class="eyebrow">Contact</p>
            <h2 id="contact-title">{{ t({ ko: '같이 일할 기회를 찾고 있어요', en: "I'm looking for my next team" }) }}</h2>
            <p>
              {{
                t({
                  ko: '채용, 협업, 프로젝트 문의 모두 메일로 편하게 연락 주세요.',
                  en: 'For hiring, collaboration, or project questions, email is the best way to reach me.',
                })
              }}
            </p>
            <a class="contact-mail" :href="`mailto:${contactEmail}`">{{ contactEmail }}</a>
            <div class="link-row">
              <CircleLink :href="`mailto:${contactEmail}`">{{ t({ ko: '메일 보내기', en: 'Email me' }) }}</CircleLink>
              <button type="button" class="copy-button" @click="copyEmail">
                {{ copied ? t({ ko: '복사했어요', en: 'Copied' }) : t({ ko: '주소 복사', en: 'Copy address' }) }}
              </button>
              <CircleLink href="https://github.com/S-Series" target="_blank" rel="noopener">GitHub</CircleLink>
            </div>
            <span class="sr-only" aria-live="polite">{{ copied ? t({ ko: '메일 주소를 복사했어요', en: 'Email address copied' }) : '' }}</span>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped src="./HomeView.css"></style>
