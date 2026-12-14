<script setup lang="ts">
import { t, type L10n } from '../i18n/locale'

const profilePoints: { label: L10n; value: L10n }[] = [
  {
    label: { ko: '관심', en: 'Focus' },
    value: {
      ko: '사람이 반복하던 일을 줄여 주는 화면과 자동화',
      en: 'Interfaces and automation that remove repetitive work',
    },
  },
  {
    label: { ko: '방식', en: 'Approach' },
    value: {
      ko: '데이터 흐름과 상태를 먼저 정하고, 그다음 화면, 마지막에 다듬기',
      en: 'Data flow and state first, then the interface, then the polish',
    },
  },
  {
    label: { ko: '지금', en: 'Current' },
    value: {
      ko: 'WuWa DEV 운영, Unity로 ReMind와 Rotline 개발',
      en: 'Running WuWa DEV, building ReMind and Rotline in Unity',
    },
  },
]

const workNotes: L10n[] = [
  {
    ko: '문제부터 봅니다. 공식 API가 없으면 스크린샷을 읽어서라도 입력을 자동화합니다.',
    en: 'Problem first: with no public API, I read the data from screenshots instead.',
  },
  {
    ko: '상태가 가장 어렵다고 생각합니다. 결제, 재시도, 채보 모두 기준이 하나여야 합니다.',
    en: 'State is the hard part. Payments, retries, and charts all need a single source of truth.',
  },
  {
    ko: 'AI 도구를 팀원처럼 씁니다. 규칙과 인수인계 문서를 정해 두고 Claude·Codex·Gemini와 같이 작업합니다.',
    en: 'I treat AI tools as teammates, with shared rules and handoff docs for Claude, Codex, and Gemini.',
  },
  {
    ko: '저장소마다 작동 방식을 적어 둬서, 다음 변경이 이전보다 쉬워지게 합니다.',
    en: 'Every repo documents how it works, so the next change is easier than the last.',
  },
]
</script>

<template>
  <main class="about-view">
    <section class="about-hero" aria-labelledby="about-title">
      <div class="about-copy">
        <p class="eyebrow">Profile</p>
        <h1 id="about-title">{{ t({ ko: '소개', en: 'About' }) }}</h1>
        <p>
          {{
            t({
              ko: 'SSeries입니다. 프론트엔드를 중심으로 업무 시스템과 자동화를 만들고, AI 도구를 적극적으로 활용해 개발합니다. 개인적으로는 Unity로 게임도 만듭니다.',
              en: "I'm SSeries, a frontend-focused developer who builds business systems and automation, and works heavily with AI tools. On the side, I make games in Unity.",
            })
          }}
        </p>
      </div>

      <aside v-stick="150" v-tape="'profile'" class="profile-panel" :aria-label="t({ ko: '프로필 요약', en: 'Profile summary' })">
        <dl>
          <div v-for="point in profilePoints" :key="point.label.en">
            <dt>{{ t(point.label) }}</dt>
            <dd>{{ t(point.value) }}</dd>
          </div>
        </dl>
      </aside>
    </section>

    <section class="about-grid" aria-labelledby="working-title">
      <div>
        <p class="eyebrow">Working Notes</p>
        <h2 id="working-title">{{ t({ ko: '일하는 방식', en: 'How I work' }) }}</h2>
      </div>

      <ul>
        <li v-for="note in workNotes" :key="note.en">{{ t(note) }}</li>
      </ul>
    </section>
  </main>
</template>

<style scoped src="./AboutView.css"></style>
