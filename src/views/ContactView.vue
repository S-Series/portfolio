<script setup lang="ts">
import { socialLinks } from '../datas/portfolio'
import { t } from '../i18n/locale'
</script>

<template>
  <main class="contact-view">
    <section class="contact-hero" aria-labelledby="contact-title">
      <div class="contact-copy">
        <p class="eyebrow">Get in touch</p>
        <h1 id="contact-title">{{ t({ ko: '연락', en: 'Contact' }) }}</h1>
        <p>
          {{
            t({
              ko: '채용, 협업, 프로젝트 문의 모두 메일로 편하게 연락 주세요.',
              en: 'For hiring, collaboration, or project inquiries, email is the best way to reach me.',
            })
          }}
        </p>
      </div>

      <aside v-stick="150" v-tape="'details'" class="contact-details" :aria-label="t({ ko: '연락처', en: 'Contact details' })">
        <dl>
          <div v-for="link in socialLinks" :key="link.label">
            <dt>{{ link.label }}</dt>
            <dd>
              <a
                :href="link.url"
                :target="link.url.startsWith('http') ? '_blank' : undefined"
                rel="noopener"
                >{{ link.handle }}</a
              >
            </dd>
          </div>
        </dl>
      </aside>
    </section>

    <section class="contact-grid" :aria-label="t({ ko: '문의 유형', en: 'Contact topics' })">
      <article v-stick="0" v-tape="'hiring'">
        <span>01</span>
        <h2>{{ t({ ko: '채용', en: 'Hiring' }) }}</h2>
        <p>
          {{
            t({
              ko: '프론트엔드, ERP·SaaS 솔루션, 업무 자동화·RPA, AI 활용 직무에 관심이 있습니다.',
              en: 'Open to frontend, ERP/SaaS solutions, workflow automation and RPA, and AI-focused roles.',
            })
          }}
        </p>
      </article>

      <article v-stick="110" v-tape="'collab'">
        <span>02</span>
        <h2>{{ t({ ko: '협업', en: 'Collaboration' }) }}</h2>
        <p>
          {{
            t({
              ko: '웹 화면, 내부 도구, 데이터 자동화 작업이라면 이야기 나눠 보고 싶습니다.',
              en: 'Happy to talk about web interfaces, internal tools, and data automation.',
            })
          }}
        </p>
      </article>

      <article v-stick="220" v-tape="'note'">
        <span>03</span>
        <h2>{{ t({ ko: '가벼운 문의', en: 'Quick note' }) }}</h2>
        <p>
          {{
            t({
              ko: '아이디어 단계여도 괜찮습니다. 짧게 보내 주시면 답장으로 다음 단계를 정해요.',
              en: 'An early idea is fine. Send a short note and we can shape the next step from there.',
            })
          }}
        </p>
      </article>
    </section>
  </main>
</template>

<style scoped src="./ContactView.css"></style>
