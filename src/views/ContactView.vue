<template>
  <main class="contact-view">
    <section class="contact-hero" aria-labelledby="contact-title">
      <div class="contact-copy">
        <p class="eyebrow">Get in touch</p>
        <h1 id="contact-title">Contact</h1>
        <p>
          Portfolio work, interface builds, and Vue-based experiments are good fits. Send the
          context, deadline, and the shape of the thing you want to make.
        </p>
      </div>

      <aside class="contact-details" aria-label="Contact details">
        <dl>
          <div>
            <dt>Primary</dt>
            <dd>
              <a href="https://github.com/S-Series" target="_blank" rel="noopener">
                github.com/S-Series
              </a>
            </dd>
          </div>
          <div>
            <dt>GitHub</dt>
            <dd>
              <a href="https://github.com/S-Series" target="_blank" rel="noopener">S-Series</a>
            </dd>
          </div>
          <div>
            <dt>Response</dt>
            <dd>Usually within 1-2 days</dd>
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
        <p>Useful for frontend work, Vue page structure, and portfolio systems.</p>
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
