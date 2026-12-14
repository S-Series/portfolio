<script setup lang="ts">
import { useId } from 'vue'
import { RouterLink, type RouteLocationRaw } from 'vue-router'

/*
 * A link circled in graphite pencil. The ring is two overlapping hand-drawn
 * passes with a grainy texture. On hover the label tilts right and grows,
 * while the ring tilts left and is redrawn stroke by stroke.
 */
const props = defineProps<{
  href?: string
  to?: RouteLocationRaw
}>()

const grainId = `circle-grain-${useId()}`
</script>

<template>
  <component
    :is="props.to ? RouterLink : 'a'"
    v-bind="props.to ? { to: props.to } : { href: props.href }"
    class="circle-link"
  >
    <span class="circle-link__label"><slot /></span>
    <svg class="circle-link__ring" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <filter :id="grainId" x="-10%" y="-25%" width="120%" height="150%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="0.6"
            xChannelSelector="R"
            yChannelSelector="G"
            result="rough"
          />
          <feColorMatrix
            in="noise"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.2 1.45"
            result="grain"
          />
          <feComposite in="rough" in2="grain" operator="in" />
        </filter>
      </defs>
      <g :filter="`url(#${grainId})`">
        <path
          class="circle-link__pass circle-link__pass--main"
          pathLength="1"
          d="M8 15C10 6 40 2 62 3C84 4 98 10 96 20C94 31 70 37 46 37C22 37 3 31 4 21C5 12 22 6 44 5C62 4 80 6 91 11"
        />
        <path
          class="circle-link__pass circle-link__pass--echo"
          pathLength="1"
          d="M15 9C34 3 70 2 88 7C98 11 99 24 88 31C74 38 36 39 18 34C6 30 2 22 9 15"
        />
      </g>
    </svg>
  </component>
</template>

<style src="./CircleLink.css"></style>
