<script setup lang="ts">
import { computed, ref, type Component } from 'vue'
import { RouterLink, type RouteLocationRaw } from 'vue-router'

defineOptions({ inheritAttrs: false })

type CssLength = number | string

const props = withDefaults(
  defineProps<{
    as?: string | Component
    href?: string
    to?: RouteLocationRaw
    active?: boolean
    disabled?: boolean
    cornerSize?: CssLength
    liftX?: number
    liftY?: number
    perspective?: number
    duration?: number
    rotation?: number
    shadowX?: number
    shadowY?: number
    shadowBlur?: number
    shadowOpacity?: number
    foldOpacity?: number
    baseFilter?: string
  }>(),
  {
    as: 'div',
    active: false,
    disabled: false,
    cornerSize: 38,
    liftX: 1.4,
    liftY: -2.2,
    perspective: 900,
    duration: 260,
    shadowX: 9,
    shadowY: 11,
    shadowBlur: 6,
    shadowOpacity: 0.18,
    foldOpacity: 0.96,
    baseFilter: 'brightness(1)',
  },
)

const emit = defineEmits<{
  'update:active': [active: boolean]
  'lift-start': []
  'lift-end': []
}>()

const isInteracting = ref(false)

const toCssLength = (value: CssLength) => (typeof value === 'number' ? `${value}px` : value)

const isLifted = computed(() => !props.disabled && (props.active || isInteracting.value))

const liftClasses = computed(() => ({
  'is-paper-lifted': isLifted.value,
  'is-paper-lift-disabled': props.disabled,
}))

const setInteraction = (active: boolean) => {
  if (props.disabled || isInteracting.value === active) return

  isInteracting.value = active
  emit('update:active', active)
  if (active) emit('lift-start')
  else emit('lift-end')
}

const lift = () => setInteraction(true)
const settle = () => setInteraction(false)
const toggle = () => setInteraction(!isInteracting.value)

defineExpose({ lift, settle, toggle })

const liftStyle = computed<Record<string, string>>(() => {
  const shadowOpacity = Math.min(1, Math.max(0, props.shadowOpacity))
  const foldOpacity = Math.min(1, Math.max(0, props.foldOpacity))
  const style: Record<string, string> = {
    '--paper-lift-corner': toCssLength(props.cornerSize),
    '--paper-lift-x': `${props.liftX}deg`,
    '--paper-lift-y': `${props.liftY}deg`,
    '--paper-lift-perspective': `${props.perspective}px`,
    '--paper-lift-duration': `${props.duration}ms`,
    '--paper-lift-shadow-x': `${props.shadowX}px`,
    '--paper-lift-shadow-y': `${props.shadowY}px`,
    '--paper-lift-shadow-blur': `${props.shadowBlur}px`,
    '--paper-lift-shadow-color': `rgb(63 54 43 / ${shadowOpacity})`,
    '--paper-lift-fold-opacity': `${foldOpacity}`,
    '--paper-lift-base-filter': props.baseFilter,
  }

  if (props.rotation != null) style['--paper-lift-rotation'] = `${props.rotation}deg`

  return style
})
</script>

<template>
  <RouterLink
    v-if="props.to != null"
    v-bind="$attrs"
    :to="props.to"
    class="paper-lift"
    :class="liftClasses"
    :style="liftStyle"
    :data-paper-lifted="isLifted || undefined"
    @pointerenter="lift"
    @pointerleave="settle"
    @focusin="lift"
    @focusout="settle"
  >
    <slot />
  </RouterLink>

  <a
    v-else-if="props.href != null"
    v-bind="$attrs"
    :href="props.href"
    class="paper-lift"
    :class="liftClasses"
    :style="liftStyle"
    :data-paper-lifted="isLifted || undefined"
    @pointerenter="lift"
    @pointerleave="settle"
    @focusin="lift"
    @focusout="settle"
  >
    <slot />
  </a>

  <component
    :is="props.as"
    v-else
    v-bind="$attrs"
    class="paper-lift"
    :class="liftClasses"
    :style="liftStyle"
    :data-paper-lifted="isLifted || undefined"
    @pointerenter="lift"
    @pointerleave="settle"
    @focusin="lift"
    @focusout="settle"
  >
    <slot />
  </component>
</template>

<style src="./PaperLift.css"></style>
