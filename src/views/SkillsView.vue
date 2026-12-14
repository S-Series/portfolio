<script setup lang="ts">
import { t, type L10n } from '../i18n/locale'

const skillGroups: { title: L10n; note: L10n; items: string[] }[] = [
  {
    title: { ko: '프론트엔드', en: 'Frontend' },
    note: {
      ko: '업무 화면, 편집 도구, 데이터가 많은 화면을 만듭니다.',
      en: 'Business screens, editing tools, and data-heavy views.',
    },
    items: ['Vue 3', 'React 19', 'Next.js', 'TypeScript', 'Vite', 'Zustand'],
  },
  {
    title: { ko: '업무 시스템·백엔드', en: 'Business systems & backend' },
    note: {
      ko: '상태가 꼬이면 안 되는 주문·결제 흐름과 API.',
      en: 'Order and payment flows and APIs that must stay consistent.',
    },
    items: ['Spring', 'PostgreSQL', 'Node.js / Express', 'Firebase', 'API Gateway'],
  },
  {
    title: { ko: '자동화·AI 활용', en: 'Automation & AI' },
    note: {
      ko: '손으로 하던 일을 줄이고, AI 도구를 팀원처럼 씁니다.',
      en: 'Cutting manual work, and using AI tools like teammates.',
    },
    items: ['OCR (PaddleOCR / EasyOCR)', 'Claude', 'Codex', 'Gemini', 'AGENTS.md handoff'],
  },
  {
    title: { ko: '배포·검증', en: 'Ship & verify' },
    note: {
      ko: '배포하고, 테스트와 자동 검사로 확인합니다.',
      en: 'Deploying, then proving it works with tests and checks.',
    },
    items: ['Vercel', 'Render / Railway', 'Neon', 'Git / GitHub', 'Concurrency tests'],
  },
  {
    title: { ko: '게임 (Unity)', en: 'Games (Unity)' },
    note: {
      ko: '개인 프로젝트로 게임 시스템과 툴을 만듭니다.',
      en: 'Gameplay systems and tools, as personal projects.',
    },
    items: ['Unity 6', 'C#', 'URP 2D', 'Custom editors'],
  },
]

const focusItems: L10n[] = [
  { ko: '반복 업무를 줄이는 내부 도구', en: 'Internal tools that cut repetitive work' },
  { ko: '재시도에도 안전한 주문·결제 흐름', en: 'Order and payment flows that survive retries' },
  { ko: 'AI 에이전트와 함께 일하는 개발 방식', en: 'Working alongside AI agents' },
  { ko: '다음 사람이 읽기 쉬운 문서', en: 'Docs the next person can actually read' },
]
</script>

<template>
  <main class="skills-view">
    <header class="page-intro" aria-labelledby="skills-title">
      <p class="eyebrow">Capabilities</p>
      <h1 id="skills-title">Skills</h1>
      <p>What I use across web services, backends, and Unity games.</p>
    </header>

    <section class="skill-groups" :aria-label="t({ ko: '기술 분류', en: 'Skill groups' })">
      <article
        v-for="(group, index) in skillGroups"
        :key="group.title.en"
        v-stick="(index % 2) * 90"
        v-tape="group.title.en"
        class="skill-panel"
      >
        <div>
          <p class="panel-kicker">Stack Layer</p>
          <h2>{{ t(group.title) }}</h2>
          <p>{{ t(group.note) }}</p>
        </div>

        <ul>
          <li v-for="item in group.items" :key="item">{{ item }}</li>
        </ul>
      </article>
    </section>

    <section class="focus-section" aria-labelledby="focus-title">
      <div>
        <p class="eyebrow">Working Style</p>
        <h2 id="focus-title">{{ t({ ko: '요즘 관심사', en: 'Current focus' }) }}</h2>
      </div>

      <ul>
        <li v-for="item in focusItems" :key="item.en">{{ t(item) }}</li>
      </ul>
    </section>
  </main>
</template>

<style scoped src="./SkillsView.css"></style>
