<script setup lang="ts">
const skillGroups = [
  {
    title: 'Frontend Core',
    note: 'UI foundations for building responsive application screens.',
    items: ['Vue', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Interface Craft',
    note: 'The layer used to make an interface usable and consistent.',
    items: ['Responsive UI', 'Animation', 'Accessibility', 'Design Systems', 'Interaction'],
  },
  {
    title: 'Build Workflow',
    note: 'Tools used to ship, inspect, and maintain frontend projects.',
    items: ['Vite', 'Git', 'GitHub', 'Component Structure', 'Performance'],
  },
]

const focusItems = [
  'Reusable Vue components',
  'Route based page structure',
  'Adaptive layouts',
  'Motion with restraint',
  'Clean project documentation',
]
</script>

<template>
  <main class="skills-view">
    <header class="page-intro" aria-labelledby="skills-title">
      <p class="eyebrow">Capabilities</p>
      <h1 id="skills-title">Skills</h1>
      <p>Core languages, frameworks, interface strengths, and build workflow.</p>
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
