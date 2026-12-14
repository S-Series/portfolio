<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { PageFlip } from 'page-flip'

/*
 * Wraps content in a one-page page-flip "book" so hovering lifts the bottom-right
 * corner with the same engine (and shading) as the route page turn.
 * The flip itself is never completed: we only fold the corner and let it fall back.
 */
const root = ref<HTMLElement>()
const book = ref<HTMLElement>()
const front = ref<HTMLElement>()
const back = ref<HTMLElement>()

let pageFlip: PageFlip | undefined

/* page-flip ships getFlipController() but leaves it out of its typings. */
type Point = { x: number; y: number }
type FlipController = { fold(position: Point): void; stopMove(): void }
const controller = () => (pageFlip as unknown as { getFlipController(): FlipController }).getFlipController()

/* How far the corner travels at full lift, in px, and how long the ease takes. */
const LIFT_X = 44
const LIFT_Y = 84
const LIFT_MS = 270

let progress = 0
let frame = 0
let resizeObserver: ResizeObserver | undefined
let size = { width: 0, height: 0 }

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

const build = () => {
  if (!root.value || !book.value || !front.value || !back.value) return
  const rect = root.value.getBoundingClientRect()
  const width = Math.round(rect.width)
  const height = Math.round(rect.height)
  if (!width || !height || (width === size.width && height === size.height && pageFlip)) return
  size = { width, height }

  pageFlip?.destroy()
  pageFlip = new PageFlip(book.value, {
    width,
    height,
    size: 'stretch',
    minWidth: width,
    maxWidth: width,
    minHeight: height,
    maxHeight: height,
    autoSize: false,
    usePortrait: true,
    showCover: false,
    drawShadow: true,
    maxShadowOpacity: 0.32,
    flippingTime: 420,
    mobileScrollSupport: false,
    useMouseEvents: false,
    showPageCorners: true,
    disableFlipByClick: true,
  })
  pageFlip.loadFromHTML([front.value, back.value])
}

const cornerAt = (amount: number): Point => ({
  x: size.width - 1 - amount * LIFT_X,
  y: size.height - 1 - amount * LIFT_Y,
})

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

/*
 * page-flip's own showCorner jumps to a fixed 50px fold almost instantly, so we drive
 * the fold ourselves: tween the corner point and hand each frame to fold().
 */
const animateTo = (target: 0 | 1) => {
  if (!pageFlip) return
  cancelAnimationFrame(frame)
  const from = progress
  const duration = LIFT_MS * Math.abs(target - from)
  const started = performance.now()

  const step = (now: number) => {
    const t = duration ? Math.min(1, (now - started) / duration) : 1
    progress = from + (target - from) * easeInOutCubic(t)
    controller().fold(cornerAt(progress))
    markBackSide()

    if (t < 1) frame = requestAnimationFrame(step)
    else if (target === 0) controller().stopMove()
  }
  frame = requestAnimationFrame(step)
}

const lift = () => {
  if (reducedMotion.matches) return
  animateTo(1)
}

const settle = () => {
  if (progress > 0) animateTo(0)
}

/*
 * In portrait mode page-flip draws the lifted flap with a clone of the front page.
 * Turn that clone into plain paper so the flap reads as the back of the photo.
 */
const markBackSide = () => {
  const copies = book.value?.querySelectorAll<HTMLElement>('.paper-curl__front') ?? []
  copies.forEach((page, index) => page.classList.toggle('is-back-side', index > 0))
}

defineExpose({ lift, settle })

onMounted(() => {
  build()
  resizeObserver = new ResizeObserver(() => build())
  if (root.value) resizeObserver.observe(root.value)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  resizeObserver?.disconnect()
  try {
    pageFlip?.destroy()
  } catch {
    /* the book element is going away with the component anyway */
  }
  pageFlip = undefined
})

</script>

<template>
  <span ref="root" class="paper-curl" @pointerenter="lift" @pointerleave="settle">
    <span ref="book" class="paper-curl__book">
      <span ref="front" class="paper-curl__page paper-curl__front"><slot /></span>
      <span ref="back" class="paper-curl__page paper-curl__back"></span>
    </span>
  </span>
</template>

<style>
.paper-curl,
.paper-curl__book,
.paper-curl .stf__parent,
.paper-curl .stf__wrapper,
.paper-curl .stf__block {
  display: block;
  width: 100% !important;
  height: 100% !important;
}

.paper-curl {
  position: relative;
}

.paper-curl .stf__wrapper {
  padding-bottom: 0 !important;
}

.paper-curl__page {
  display: block;
  overflow: hidden;
  background: var(--paper-light);
}

.paper-curl__front.is-back-side {
  background:
    linear-gradient(135deg, rgb(0 0 0 / 0%) 40%, rgb(63 54 43 / 10%)),
    url('/notebook/paper-grain.svg') repeat,
    var(--paper-light);
}

.paper-curl__front.is-back-side > * {
  visibility: hidden;
}

.paper-curl__back {
  background:
    url('/notebook/paper-grain.svg') repeat,
    var(--paper);
}
</style>
