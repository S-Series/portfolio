<script setup lang="ts">
import PaperLift from '../components/PaperLift.vue'
import { paperLiftPresets } from '../components/PaperLift.presets'
import { portfolioProjects, socialLinks } from '../datas/portfolio'

const projects = portfolioProjects.slice(0, 3)

const skills = [
  {
    name: 'Vue & React',
    evidence: 'This site runs on Vue 3; WuWa DEV ships a React 19 frontend with drag-and-drop editing.',
  },
  {
    name: 'TypeScript',
    evidence: 'Typed data models and app setup across the web projects.',
  },
  {
    name: 'Backend & APIs',
    evidence: 'Node.js gateway for OCR requests, Spring service with PostgreSQL for order flows.',
  },
  {
    name: 'Unity & C#',
    evidence: 'Two long-running games: a rhythm game with its own chart editor, and a roguelite.',
  },
  {
    name: 'Reliability',
    evidence: 'Idempotent order handling, concurrent request tests, and automated game checks.',
  },
  {
    name: 'Shipping',
    evidence: 'Deployed on Vercel, Railway, Render, Neon, and Firebase.',
  },
]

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
          <h1 id="hero-title">Hello, I'm SSeries.</h1>
          <p class="hero-description">
            I build web services and games, from OCR pipelines and order systems to a rhythm game and its chart editor.
          </p>
          <div class="link-row">
            <RouterLink to="/projects">Explore Work</RouterLink>
            <RouterLink to="/contact">Contact</RouterLink>
          </div>
        </div>

        <aside class="summary-panel" aria-label="Portfolio summary">
          <span class="tape-piece" aria-hidden="true"></span>
          <div class="paper-sheet summary-sheet">
            <h2>Web &amp; Game Developer</h2>
            <ul>
              <li v-for="skill in skills" :key="skill.name">{{ skill.name }}</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>

    <section class="screen-section project-section" aria-labelledby="projects-title">
      <div class="section-inner">
        <div class="section-heading">
          <p class="eyebrow">Selected Work</p>
          <h2 id="projects-title">Projects</h2>
        </div>

        <div class="project-grid">
          <article
            v-for="(project, index) in projects"
            :key="project.title"
            class="project-card"
            :style="`--paper-rotation: ${paperRotation(index, 1)}`"
          >
            <span class="tape-piece" aria-hidden="true"></span>
            <div class="paper-sheet project-sheet">
              <span class="project-code">{{ project.code }}</span>
              <PaperLift
                v-if="project.url"
                class="project-thumb"
                :href="project.url"
                v-bind="paperLiftPresets.thumbnail"
                target="_blank"
                rel="noopener"
              >
                <img
                  v-if="project.image"
                  :src="project.image"
                  :alt="`${project.title} preview`"
                  loading="lazy"
                />
                <span v-else class="thumb-note">{{ project.status }}</span>
              </PaperLift>
              <div v-else class="project-thumb">
                <img v-if="project.image" :src="project.image" :alt="`${project.title} preview`" />
                <span v-else class="thumb-note">{{ project.status }}</span>
              </div>
              <h3>{{ project.title }}</h3>
              <p>{{ project.meta }}</p>
              <div v-if="project.url || project.repo" class="link-row">
                <PaperLift
                  v-if="project.url"
                  :href="project.url"
                  v-bind="paperLiftPresets.chip"
                  target="_blank"
                  rel="noopener"
                  >Visit</PaperLift
                >
                <PaperLift
                  v-if="project.repo"
                  :href="project.repo"
                  v-bind="paperLiftPresets.chip"
                  target="_blank"
                  rel="noopener"
                  >Repo</PaperLift
                >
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
          <h2 id="skills-title">Skills</h2>
        </div>

        <div class="skill-grid">
          <article
            v-for="(skill, index) in skills"
            :key="skill.name"
            :style="`--paper-rotation: ${paperRotation(index, 2, 0.45)}`"
          >
            <span class="tape-piece" aria-hidden="true"></span>
            <div class="paper-sheet skill-sheet">
              <h3>{{ skill.name }}</h3>
              <p>{{ skill.evidence }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="screen-section social-section" aria-labelledby="social-title">
      <div class="section-inner">
        <div class="section-heading">
          <p class="eyebrow">Links</p>
          <h2 id="social-title">Connect</h2>
        </div>

        <div class="social-grid">
          <PaperLift
            v-for="social in socialLinks"
            :key="social.label"
            :href="social.url"
            v-bind="paperLiftPresets.socialCard"
            target="_blank"
            rel="noopener"
          >
            <span class="link-label">{{ social.label }}</span>
            <strong>{{ social.handle }}</strong>
            <span class="link-cue" aria-hidden="true">Visit ↗</span>
          </PaperLift>
        </div>
      </div>
    </section>

  </main>
</template>

<style scoped src="./HomeView.css"></style>
