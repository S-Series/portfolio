<script setup lang="ts">
const profilePoints = [
  {
    label: 'Focus',
    value: 'Web services that solve a real player or user problem, and the games behind them.',
  },
  {
    label: 'Approach',
    value: 'Get the data flow right first, then the interface, then the polish.',
  },
  {
    label: 'Current',
    value: 'Running WuWa DEV, and building ReMind and Rotline in Unity.',
  },
]

const workNotes = [
  'Starts from the problem: no public API meant reading stats from screenshots instead.',
  'Treats state as the hard part: payments, retries, and charts all need a single source of truth.',
  'Writes down how each repo works, so the next change is easier than the last.',
]
</script>

<template>
  <main class="about-view">
    <section class="about-hero" aria-labelledby="about-title">
      <div class="about-copy">
        <p class="eyebrow">Profile</p>
        <h1 id="about-title">About</h1>
        <p>
          I'm SSeries, a developer working across web services and games. On the web I build
          frontends in Vue and React with Node.js and Spring behind them; in Unity I build a rhythm
          game with its own chart editor and a top-down roguelite.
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
