<script setup lang="ts">
import { computed } from 'vue'
import type { InvitationOrnament, InvitationPageLayout } from '../../types'

const props = defineProps<{
  ornament: Exclude<InvitationOrnament, 'auto'>
  position: 'top' | 'bottom' | 'corners'
  accent: string
  secondary: string
  layout?: InvitationPageLayout
}>()

const garlandHeight = computed(() => {
  switch (props.layout) {
    case 'eighth':
      return 12
    case 'sixth':
      return 15
    case 'quarter':
      return 20
    case 'half':
      return 22
    default:
      return 28
  }
})

const cornerSize = computed(() => {
  switch (props.layout) {
    case 'eighth':
      return 18
    case 'sixth':
      return 22
    case 'quarter':
      return 28
    case 'half':
      return 30
    default:
      return 38
  }
})
</script>

<template>
  <!-- گوشه‌های گل‌دار -->
  <template v-if="position === 'corners' && ornament === 'flower-corners'">
    <svg
      v-for="(corner, idx) in [
        { top: '3px', right: '3px', transform: 'scale(1, 1)' },
        { top: '3px', left: '3px', transform: 'scale(-1, 1)' },
        { bottom: '3px', right: '3px', transform: 'scale(1, -1)' },
        { bottom: '3px', left: '3px', transform: 'scale(-1, -1)' },
      ]"
      :key="idx"
      :width="cornerSize"
      :height="cornerSize"
      viewBox="0 0 48 48"
      fill="none"
      class="pointer-events-none absolute"
      :style="{
        top: corner.top,
        bottom: corner.bottom,
        left: corner.left,
        right: corner.right,
        transform: corner.transform,
        opacity: 0.85,
      }"
    >
      <path d="M40 6 C26 6, 16 10, 10 22 C7 28, 6 35, 6 42" :stroke="secondary" stroke-width="1.6" stroke-linecap="round" />
      <path d="M24 10 C20 5, 13 6, 12 12 C17 14, 22 13, 24 10 Z" :fill="secondary" fill-opacity="0.28" :stroke="secondary" stroke-width="1" />
      <path d="M12 24 C6 22, 5 15, 11 14 C14 18, 14 22, 12 24 Z" :fill="secondary" fill-opacity="0.28" :stroke="secondary" stroke-width="1" />
      <circle cx="11" cy="11" r="4.2" :fill="accent" fill-opacity="0.88" />
      <circle cx="11" cy="11" r="1.6" fill="#fef08a" />
      <circle cx="31" cy="7" r="2.2" :fill="accent" fill-opacity="0.65" />
      <circle cx="7" cy="31" r="2.2" :fill="accent" fill-opacity="0.65" />
    </svg>
  </template>

  <!-- نوار تزیینی بالا یا پایین -->
  <div
    v-else-if="position !== 'corners' && ornament !== 'none' && ornament !== 'flower-corners'"
    class="flex w-full items-center justify-center overflow-hidden"
    :style="{
      marginBottom: position === 'top' ? (layout === 'eighth' ? '2px' : layout === 'sixth' ? '4px' : '6px') : '0',
      marginTop: position === 'bottom' ? (layout === 'eighth' ? '2px' : layout === 'sixth' ? '4px' : '6px') : '0',
    }"
  >
    <!-- گل و برگ (بالا / پایین / بالا و پایین) -->
    <svg
      v-if="
        (ornament === 'flower-top' && position === 'top') ||
        (ornament === 'flower-bottom' && position === 'bottom') ||
        ornament === 'flower-both'
      "
      :height="garlandHeight"
      viewBox="0 0 260 32"
      fill="none"
      class="w-full max-w-[260px]"
      :style="{ transform: position === 'bottom' ? 'scaleY(-1)' : 'none' }"
    >
      <!-- ساقه‌ها -->
      <path d="M12 22 C45 22, 78 12, 130 16 C182 12, 215 22, 248 22" :stroke="secondary" stroke-width="1.4" stroke-linecap="round" />
      <path d="M52 19 C64 25, 76 26, 90 21" :stroke="secondary" stroke-width="1" stroke-linecap="round" stroke-opacity="0.7" />
      <path d="M208 19 C196 25, 184 26, 170 21" :stroke="secondary" stroke-width="1" stroke-linecap="round" stroke-opacity="0.7" />
      <!-- برگ‌ها -->
      <ellipse cx="96" cy="14" rx="7" ry="3" transform="rotate(-18 96 14)" :fill="secondary" fill-opacity="0.32" :stroke="secondary" stroke-width="0.9" />
      <ellipse cx="164" cy="14" rx="7" ry="3" transform="rotate(18 164 14)" :fill="secondary" fill-opacity="0.32" :stroke="secondary" stroke-width="0.9" />
      <ellipse cx="62" cy="18" rx="6" ry="2.6" transform="rotate(-12 62 18)" :fill="secondary" fill-opacity="0.28" :stroke="secondary" stroke-width="0.8" />
      <ellipse cx="198" cy="18" rx="6" ry="2.6" transform="rotate(12 198 18)" :fill="secondary" fill-opacity="0.28" :stroke="secondary" stroke-width="0.8" />
      <ellipse cx="114" cy="20" rx="5.5" ry="2.5" transform="rotate(15 114 20)" :fill="secondary" fill-opacity="0.35" />
      <ellipse cx="146" cy="20" rx="5.5" ry="2.5" transform="rotate(-15 146 20)" :fill="secondary" fill-opacity="0.35" />
      <!-- گل مرکزی -->
      <g transform="translate(130 14)">
        <circle cx="0" cy="-6" r="4" :fill="accent" fill-opacity="0.82" />
        <circle cx="5.7" cy="-1.8" r="4" :fill="accent" fill-opacity="0.82" />
        <circle cx="3.5" cy="4.8" r="4" :fill="accent" fill-opacity="0.82" />
        <circle cx="-3.5" cy="4.8" r="4" :fill="accent" fill-opacity="0.82" />
        <circle cx="-5.7" cy="-1.8" r="4" :fill="accent" fill-opacity="0.82" />
        <circle cx="0" cy="0" r="2.6" fill="#fef08a" />
      </g>
      <!-- گل‌های کناری -->
      <g transform="translate(80 16) scale(0.72)">
        <circle cx="0" cy="-5" r="3.8" :fill="accent" fill-opacity="0.72" />
        <circle cx="4.8" cy="-1.5" r="3.8" :fill="accent" fill-opacity="0.72" />
        <circle cx="3" cy="4" r="3.8" :fill="accent" fill-opacity="0.72" />
        <circle cx="-3" cy="4" r="3.8" :fill="accent" fill-opacity="0.72" />
        <circle cx="-4.8" cy="-1.5" r="3.8" :fill="accent" fill-opacity="0.72" />
        <circle cx="0" cy="0" r="2.2" fill="#fef08a" />
      </g>
      <g transform="translate(180 16) scale(0.72)">
        <circle cx="0" cy="-5" r="3.8" :fill="accent" fill-opacity="0.72" />
        <circle cx="4.8" cy="-1.5" r="3.8" :fill="accent" fill-opacity="0.72" />
        <circle cx="3" cy="4" r="3.8" :fill="accent" fill-opacity="0.72" />
        <circle cx="-3" cy="4" r="3.8" :fill="accent" fill-opacity="0.72" />
        <circle cx="-4.8" cy="-1.5" r="3.8" :fill="accent" fill-opacity="0.72" />
        <circle cx="0" cy="0" r="2.2" fill="#fef08a" />
      </g>
      <!-- غنچه‌ها -->
      <circle cx="36" cy="21" r="2.4" :fill="accent" fill-opacity="0.6" />
      <circle cx="224" cy="21" r="2.4" :fill="accent" fill-opacity="0.6" />
    </svg>

    <!-- نقش سنتی / تذهیب -->
    <svg
      v-else-if="ornament === 'tazhib'"
      :height="garlandHeight"
      viewBox="0 0 260 28"
      fill="none"
      class="w-full max-w-[260px]"
    >
      <line x1="10" y1="14" x2="96" y2="14" :stroke="secondary" stroke-width="1.1" stroke-opacity="0.75" />
      <line x1="164" y1="14" x2="250" y2="14" :stroke="secondary" stroke-width="1.1" stroke-opacity="0.75" />
      <path d="M96 14 L112 7 L130 3 L148 7 L164 14 L148 21 L130 25 L112 21 Z" :fill="accent" fill-opacity="0.12" :stroke="accent" stroke-width="1.3" />
      <path d="M116 14 L130 7 L144 14 L130 21 Z" :fill="secondary" fill-opacity="0.25" :stroke="secondary" stroke-width="1.1" />
      <circle cx="130" cy="14" r="2.5" :fill="accent" />
      <circle cx="88" cy="14" r="2" :fill="secondary" />
      <circle cx="172" cy="14" r="2" :fill="secondary" />
      <path d="M40 14 L46 10 L52 14 L46 18 Z" :fill="accent" fill-opacity="0.5" />
      <path d="M208 14 L214 10 L220 14 L214 18 Z" :fill="accent" fill-opacity="0.5" />
    </svg>

    <!-- ستاره و جشن -->
    <svg
      v-else-if="ornament === 'stars'"
      :height="garlandHeight"
      viewBox="0 0 260 26"
      fill="none"
      class="w-full max-w-[260px]"
    >
      <path d="M18 13 Q74 4 130 13 Q186 22 242 13" :stroke="secondary" stroke-width="1.1" stroke-dasharray="3 3" stroke-opacity="0.65" />
      <path d="M130 4 L132.5 10 L139 10.5 L134 14.5 L135.5 21 L130 17.5 L124.5 21 L126 14.5 L121 10.5 L127.5 10 Z" :fill="secondary" />
      <path d="M84 6 L85.7 10.2 L90.2 10.5 L86.8 13.3 L87.8 17.8 L84 15.4 L80.2 17.8 L81.2 13.3 L77.8 10.5 L82.3 10.2 Z" :fill="accent" fill-opacity="0.85" />
      <path d="M176 6 L177.7 10.2 L182.2 10.5 L178.8 13.3 L179.8 17.8 L176 15.4 L172.2 17.8 L173.2 13.3 L169.8 10.5 L174.3 10.2 Z" :fill="accent" fill-opacity="0.85" />
      <circle cx="48" cy="13" r="2.2" :fill="secondary" fill-opacity="0.7" />
      <circle cx="212" cy="13" r="2.2" :fill="secondary" fill-opacity="0.7" />
      <circle cx="108" cy="13" r="1.6" :fill="accent" fill-opacity="0.55" />
      <circle cx="152" cy="13" r="1.6" :fill="accent" fill-opacity="0.55" />
    </svg>
  </div>
</template>
