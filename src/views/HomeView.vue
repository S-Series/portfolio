<script setup lang="ts">
import PaperLift from '../components/PaperLift.vue'
import { paperLiftPresets } from '../components/PaperLift.presets'
import { portfolioProjects } from '../datas/portfolio'

const projects = portfolioProjects

const skills = [
  {
    name: 'Vue',
    evidence: 'The portfolio is built as a Vue app with routed views and reusable data sections.',
  },
  {
    name: 'TypeScript',
    evidence: 'Project data and application setup use typed structures.',
  },
  {
    name: 'Responsive UI',
    evidence: 'Layouts adapt across desktop and mobile breakpoints.',
  },
  {
    name: 'Interaction',
    evidence: 'Navigation, project links, and contact routes remain functional.',
  },
  {
    name: 'Component Structure',
    evidence: 'Pages are separated by route and content is mapped from shared data.',
  },
  {
    name: 'Git',
    evidence: 'Project links and repository references are part of the portfolio content.',
  },
]

const routes = [
  { title: 'Projects', path: '/projects' },
  { title: 'Skills', path: '/skills' },
  { title: 'Playground', path: '/playground' },
  { title: 'About', path: '/about' },
  { title: 'Contact', path: '/contact' },
]

const socialLinks = [
  { label: 'Discord', handle: 'Community', url: 'https://discord.com' },
  { label: 'X', handle: '@sseries', url: 'https://x.com' },
  { label: 'GitHub', handle: 'S-Series', url: 'https://github.com/S-Series' },
  { label: 'Ko-fi', handle: 'Support', url: 'https://ko-fi.com' },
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
            A Vue portfolio foundation with routing, responsive sections, and shared project data.
          </p>
          <div class="link-row">
            <RouterLink to="/projects">Explore Work</RouterLink>
            <RouterLink to="/contact">Contact</RouterLink>
          </div>
        </div>

        <aside class="summary-panel" aria-label="Portfolio summary">
          <span class="tape-piece" aria-hidden="true"></span>
          <div class="paper-sheet summary-sheet">
            <h2>Frontend Developer</h2>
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
                <img :src="project.image" :alt="`${project.title} preview`" />
              </PaperLift>
              <div v-else class="project-thumb">
                <img :src="project.image" :alt="`${project.title} preview`" />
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

    <section class="screen-section route-section" aria-labelledby="routes-title">
      <div class="section-inner">
        <div class="section-heading">
          <p class="eyebrow">Routes</p>
          <h2 id="routes-title">Pages</h2>
        </div>

        <div class="route-grid">
          <PaperLift
            v-for="route in routes"
            :key="route.path"
            :to="route.path"
            v-bind="paperLiftPresets.card"
          >
            <span class="link-label">{{ route.path }}</span>
            <strong>{{ route.title }}</strong>
            <span class="link-cue" aria-hidden="true">Open →</span>
          </PaperLift>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped src="./HomeView.css"></style>
