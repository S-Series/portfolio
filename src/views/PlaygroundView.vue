<script setup lang="ts">
import { t, type L10n } from '../i18n/locale'

const experiments: {
  code: string
  status: string
  title: string
  meta: string
  note: L10n
  details: string[]
}[] = [
  {
    code: '01',
    status: 'Canvas',
    title: 'Canvas Motion',
    meta: 'requestAnimationFrame / 2D context',
    note: {
      ko: '캔버스 루프로 도형과 움직임을 실험합니다.',
      en: 'A native canvas loop for geometry and motion studies.',
    },
    details: ['Frame loop', 'Drawing context', 'Resize handling'],
  },
  {
    code: '02',
    status: 'Input',
    title: 'Pointer Depth',
    meta: 'Pointer events / camera tilt',
    note: {
      ko: '포인터 입력을 카메라 기울기와 깊이로 바꿔 봅니다.',
      en: 'Mapping pointer input into camera tilt and scene depth.',
    },
    details: ['Pointer tracking', 'Rotation bias', 'Depth scaling'],
  },
  {
    code: '03',
    status: 'Next',
    title: 'Future Track',
    meta: 'WebGL / shaders / physics',
    note: {
      ko: 'WebGL, 셰이더, 물리 실험을 계획하고 있습니다.',
      en: 'Planned WebGL, shader, and physics experiments.',
    },
    details: ['Three.js scene', 'Shader pass', 'Physics motion'],
  },
]
</script>

<template>
  <main class="playground-view">
    <header class="page-intro" aria-labelledby="playground-title">
      <p class="eyebrow">Experiments</p>
      <h1 id="playground-title">{{ t({ ko: '실험실', en: 'Playground' }) }}</h1>
      <p>{{ t({ ko: '작은 인터랙션 프로토타입과 기술 실험을 모아 둡니다.', en: 'Small interactive prototypes and technical experiments.' }) }}</p>
    </header>

    <section v-stick v-tape="'output'" class="output-slot" aria-labelledby="output-title">
      <div>
        <p class="eyebrow">Output Slot</p>
        <h2 id="output-title">{{ t({ ko: '준비 중', en: 'Work in progress' }) }}</h2>
      </div>
      <p>
        {{
          t({
            ko: '완성된 실험부터 여기에 붙여 둘게요. 그 전까지는 책상 위 메모입니다.',
            en: 'Interactive experiments will be pinned here as they are finished. Until then, these are the notes on the desk.',
          })
        }}
      </p>
    </section>

    <section class="experiment-list" :aria-label="t({ ko: '실험 메모', en: 'Playground experiment notes' })">
      <article
        v-for="(experiment, index) in experiments"
        :key="experiment.title"
        v-stick="index * 90"
      >
        <div>
          <p class="experiment-status">{{ experiment.status }} / {{ experiment.code }}</p>
          <h2>{{ experiment.title }}</h2>
          <p class="experiment-meta">{{ experiment.meta }}</p>
          <p>{{ t(experiment.note) }}</p>
        </div>

        <ul>
          <li v-for="detail in experiment.details" :key="detail">{{ detail }}</li>
        </ul>
      </article>
    </section>
  </main>
</template>

<style scoped src="./PlaygroundView.css"></style>
