<script setup lang="ts">
const skillGroups = [
  {
    title: 'Web Frontend',
    note: 'Routed apps, editors, and data-heavy screens.',
    items: ['Vue 3', 'React 19', 'TypeScript', 'Next.js', 'Vite', 'Zustand'],
  },
  {
    title: 'Backend & Data',
    note: 'APIs, gateways, and state that has to stay consistent.',
    items: ['Node.js / Express', 'Spring', 'PostgreSQL', 'Firebase', 'OCR pipelines'],
  },
  {
    title: 'Games',
    note: 'Gameplay systems and the tools that feed them.',
    items: ['Unity 6', 'C#', 'URP 2D', 'Input System', 'Custom editors'],
  },
  {
    title: 'Ship & Verify',
    note: 'Getting builds out and keeping them honest.',
    items: ['Vercel', 'Railway / Render', 'Git & GitHub', 'Automated checks', 'Concurrency tests'],
  },
]

const focusItems = [
  'Turning game data into usable web tools',
  'Order and payment flows that survive retries',
  'Rhythm game chart tooling',
  'Roguelite combat and progression systems',
  'Readable docs for every repo',
]
</script>

<template>
  <main class="skills-view">
    <header class="page-intro" aria-labelledby="skills-title">
      <p class="eyebrow">Capabilities</p>
      <h1 id="skills-title">Skills</h1>
      <p>What I use across web services, backends, and Unity games.</p>
    </header>

    <section class="skill-groups" aria-label="Skill groups">
      <article v-for="group in skillGroups" :key="group.title" class="skill-panel">
        <div>
          <p class="panel-kicker">Stack Layer</p>
          <h2>{{ group.title }}</h2>
          <p>{{ group.note }}</p>
        </div>

        <ul>
          <li v-for="item in group.items" :key="item">{{ item }}</li>
        </ul>
      </article>
    </section>

    <section class="focus-section" aria-labelledby="focus-title">
      <div>
        <p class="eyebrow">Working Style</p>
        <h2 id="focus-title">Current focus</h2>
      </div>

      <ul>
        <li v-for="item in focusItems" :key="item">{{ item }}</li>
      </ul>
    </section>
  </main>
</template>

<style scoped src="./SkillsView.css"></style>
