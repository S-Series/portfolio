<script setup lang="ts">
const experiments = [
  {
    code: '01',
    status: 'Canvas',
    title: 'Canvas Motion',
    meta: 'requestAnimationFrame / 2D drawing context',
    note: 'A native canvas loop for geometry and motion studies.',
    details: ['Frame loop', 'Drawing context', 'Resize handling'],
  },
  {
    code: '02',
    status: 'Input',
    title: 'Pointer Depth',
    meta: 'Pointer event mapping / camera tilt',
    note: 'Mapping pointer input into camera tilt and scene depth.',
    details: ['Pointer tracking', 'Rotation bias', 'Depth scaling'],
  },
  {
    code: '03',
    status: 'Next',
    title: 'Future Track',
    meta: 'WebGL / Three.js / shader experiments',
    note: 'Planned WebGL, shader, and physics experiments.',
    details: ['Three.js scene', 'Shader pass', 'Physics motion'],
  },
]
</script>

<template>
  <main class="playground-view">
    <header class="page-intro" aria-labelledby="playground-title">
      <p class="eyebrow">Experiments</p>
      <h1 id="playground-title">Playground</h1>
      <p>Small interactive prototypes and technical experiments.</p>
    </header>

    <section class="output-slot" aria-labelledby="output-title">
      <div>
        <p class="eyebrow">Output Slot</p>
        <h2 id="output-title">Work in progress</h2>
      </div>
      <p>Interactive experiments will be pinned here as they are finished. Until then, these are the notes on the desk.</p>
    </section>

    <section class="experiment-list" aria-label="Playground experiment notes">
      <article v-for="experiment in experiments" :key="experiment.title">
        <div>
          <p class="experiment-status">{{ experiment.status }} / {{ experiment.code }}</p>
          <h2>{{ experiment.title }}</h2>
          <p class="experiment-meta">{{ experiment.meta }}</p>
          <p>{{ experiment.note }}</p>
        </div>

        <ul>
          <li v-for="detail in experiment.details" :key="detail">{{ detail }}</li>
        </ul>
      </article>
    </section>
  </main>
</template>

<style scoped src="./PlaygroundView.css"></style>
