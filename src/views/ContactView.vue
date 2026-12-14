<script setup lang="ts">
import { socialLinks } from '../datas/portfolio'
</script>

<template>
  <main class="contact-view">
    <section class="contact-hero" aria-labelledby="contact-title">
      <div class="contact-copy">
        <p class="eyebrow">Get in touch</p>
        <h1 id="contact-title">Contact</h1>
        <p>
          Web tools, game-adjacent services, and Unity work are all good fits. Send the context,
          the deadline, and the shape of the thing you want to make.
        </p>
      </div>

      <aside class="contact-details" aria-label="Contact details">
        <dl>
          <div v-for="link in socialLinks" :key="link.label">
            <dt>{{ link.label }}</dt>
            <dd>
              <a :href="link.url" target="_blank" rel="noopener">{{ link.handle }}</a>
            </dd>
          </div>
        </dl>
      </aside>
    </section>

    <section class="contact-grid" aria-label="Contact topics">
      <article>
        <span>01</span>
        <h2>Project Inquiry</h2>
        <p>Share the goal, audience, core screens, and any existing repository context.</p>
      </article>

      <article>
        <span>02</span>
        <h2>Collaboration</h2>
        <p>Frontend and backend web work, game data tools, and Unity gameplay systems.</p>
      </article>

      <article>
        <span>03</span>
        <h2>Quick Signal</h2>
        <p>
          A short note is enough when the idea is early. The first reply can shape the next step.
        </p>
      </article>
    </section>
  </main>
</template>

<style scoped src="./ContactView.css"></style>
