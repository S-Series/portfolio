<script setup lang="ts">
const profilePoints = [
  {
    label: 'Focus',
    value: 'Vue interface builds, responsive portfolio pages, and interaction details.',
  },
  {
    label: 'Approach',
    value: 'Clear page structure first, followed by visual direction and feedback states.',
  },
  {
    label: 'Current',
    value: 'Expanding this portfolio into a record of projects, skills, and process.',
  },
]

const workNotes = [
  'Turns rough page ideas into routed, usable Vue screens.',
  'Keeps layouts responsive and easy to scan.',
  'Separates content structure from the visual layer.',
]
</script>

<template>
  <main class="about-view">
    <section class="about-hero" aria-labelledby="about-title">
      <div class="about-copy">
        <p class="eyebrow">Profile</p>
        <h1 id="about-title">About</h1>
        <p>
          SSeries is a frontend-focused portfolio identity for building responsive and interactive
          web interfaces. The current work centers on Vue, TypeScript, and page systems.
        </p>
      </div>

      <aside class="profile-panel" aria-label="Profile summary">
        <dl>
          <div v-for="point in profilePoints" :key="point.label">
            <dt>{{ point.label }}</dt>
            <dd>{{ point.value }}</dd>
          </div>
        </dl>
      </aside>
    </section>

    <section class="about-grid" aria-labelledby="working-title">
      <div>
        <p class="eyebrow">Working Notes</p>
        <h2 id="working-title">How the work takes shape</h2>
      </div>

      <ul>
        <li v-for="note in workNotes" :key="note">{{ note }}</li>
      </ul>
    </section>
  </main>
</template>

<style scoped src="./AboutView.css"></style>
