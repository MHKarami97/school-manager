<script setup lang="ts">
import { computed } from 'vue'
import type { Invitation, InvitationOrnament as InvitationOrnamentType, InvitationPageLayout, InvitationRecipient } from '../../types'
import { INVITATION_THEMES } from '../../config/invitation.config'
import { eventDateLabel, jalaaliDateLabel, renderInvitationText, salutationFor } from '../../utils/invitation-helpers'
import InvitationOrnament from './InvitationOrnament.vue'

const props = defineProps<{
  invitation: Invitation
  recipient: InvitationRecipient | null
  layout?: InvitationPageLayout
  compact?: boolean
}>()

const activeLayout = computed<InvitationPageLayout>(() => {
  if (props.layout) return props.layout
  return props.compact ? 'half' : 'full'
})

const theme = computed(() => INVITATION_THEMES[props.invitation.theme] ?? INVITATION_THEMES.modern)

const effectiveOrnament = computed<Exclude<InvitationOrnamentType, 'auto'>>(() => {
  const chosen = props.invitation.ornament
  if (!chosen || chosen === 'auto') return theme.value.defaultOrnament
  return chosen
})

const showTopOrnament = computed(() =>
  ['flower-top', 'flower-both', 'tazhib', 'stars'].includes(effectiveOrnament.value),
)
const showBottomOrnament = computed(() =>
  ['flower-bottom', 'flower-both', 'tazhib', 'stars'].includes(effectiveOrnament.value),
)

interface DensityMetrics {
  cardPadding: string
  headerPadding: string
  headerMarginBottom: string
  schoolFontSize: string
  titleFontSize: string
  bodyFontSize: string
  bodyLineHeight: number
  paragraphGap: string
  sectionGap: string
  infoPadding: string
  infoInline: boolean
  compactFooter: boolean
  metaFontSize: string
  slipPaddingTop: string
  slipFontSize: string
}

const DENSITY_BY_LAYOUT: Record<InvitationPageLayout, DensityMetrics> = {
  full: {
    cardPadding: '24px',
    headerPadding: '14px',
    headerMarginBottom: '14px',
    schoolFontSize: '12px',
    titleFontSize: '22px',
    bodyFontSize: '14px',
    bodyLineHeight: 1.9,
    paragraphGap: '6px',
    sectionGap: '14px',
    infoPadding: '10px 14px',
    infoInline: false,
    compactFooter: false,
    metaFontSize: '12px',
    slipPaddingTop: '10px',
    slipFontSize: '11.5px',
  },
  half: {
    cardPadding: '12px 16px',
    headerPadding: '7px 12px',
    headerMarginBottom: '8px',
    schoolFontSize: '10.5px',
    titleFontSize: '16px',
    bodyFontSize: '12px',
    bodyLineHeight: 1.65,
    paragraphGap: '3px',
    sectionGap: '8px',
    infoPadding: '6px 10px',
    infoInline: true,
    compactFooter: false,
    metaFontSize: '10.5px',
    slipPaddingTop: '7px',
    slipFontSize: '10px',
  },
  quarter: {
    cardPadding: '10px 12px',
    headerPadding: '6px 10px',
    headerMarginBottom: '7px',
    schoolFontSize: '10px',
    titleFontSize: '14.5px',
    bodyFontSize: '11px',
    bodyLineHeight: 1.58,
    paragraphGap: '2.5px',
    sectionGap: '7px',
    infoPadding: '5px 8px',
    infoInline: true,
    compactFooter: true,
    metaFontSize: '9.5px',
    slipPaddingTop: '6px',
    slipFontSize: '9.5px',
  },
  sixth: {
    cardPadding: '7px 10px',
    headerPadding: '4px 8px',
    headerMarginBottom: '5px',
    schoolFontSize: '9px',
    titleFontSize: '12.5px',
    bodyFontSize: '10px',
    bodyLineHeight: 1.46,
    paragraphGap: '1.5px',
    sectionGap: '4.5px',
    infoPadding: '4px 7px',
    infoInline: true,
    compactFooter: true,
    metaFontSize: '8.8px',
    slipPaddingTop: '4px',
    slipFontSize: '8.5px',
  },
  eighth: {
    cardPadding: '5px 8px',
    headerPadding: '3px 6px',
    headerMarginBottom: '3.5px',
    schoolFontSize: '8.2px',
    titleFontSize: '11.5px',
    bodyFontSize: '9.2px',
    bodyLineHeight: 1.38,
    paragraphGap: '1px',
    sectionGap: '3px',
    infoPadding: '3px 6px',
    infoInline: true,
    compactFooter: true,
    metaFontSize: '8.2px',
    slipPaddingTop: '3px',
    slipFontSize: '8px',
  },
}

const density = computed(() => DENSITY_BY_LAYOUT[activeLayout.value])
const isMultiPerPage = computed(() => activeLayout.value !== 'full')

const salutation = computed(() => salutationFor(props.invitation, props.recipient))

const paragraphs = computed(() =>
  renderInvitationText(props.invitation.body, props.invitation, props.recipient)
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean),
)

const infoRows = computed(() => {
  const rows: { label: string; value: string }[] = []
  if (props.invitation.eventDate) rows.push({ label: 'تاریخ', value: eventDateLabel(props.invitation.eventDate) })
  if (props.invitation.eventTime) rows.push({ label: 'ساعت', value: props.invitation.eventTime })
  if (props.invitation.location) rows.push({ label: 'مکان', value: props.invitation.location })
  return rows
})

const showSlip = computed(() => props.invitation.requireRsvp && props.invitation.showRsvpSlip)
</script>

<template>
  <div
    class="invitation-card relative flex flex-col justify-between overflow-hidden text-ink-900"
    dir="rtl"
    :style="{
      background: theme.cardBg,
      border: theme.border,
      borderRadius: theme.borderRadius,
      padding: density.cardPadding,
      height: isMultiPerPage ? '100%' : 'auto',
      boxSizing: 'border-box',
    }"
  >
    <InvitationOrnament
      v-if="effectiveOrnament === 'flower-corners'"
      ornament="flower-corners"
      position="corners"
      :accent="theme.accent"
      :secondary="theme.secondary"
      :layout="activeLayout"
    />

    <div>
      <InvitationOrnament
        v-if="showTopOrnament"
        :ornament="effectiveOrnament"
        position="top"
        :accent="theme.accent"
        :secondary="theme.secondary"
        :layout="activeLayout"
      />

      <div
        class="rounded-lg text-center"
        :style="{
          background: theme.headerBg,
          color: theme.headerColor,
          padding: density.headerPadding,
          marginBottom: density.headerMarginBottom,
          borderBottom: theme.headerBg === 'transparent' ? `2px solid ${theme.accent}` : 'none',
        }"
      >
        <p
          v-if="invitation.schoolName"
          :style="{ fontSize: density.schoolFontSize, lineHeight: 1.3, opacity: 0.88 }"
        >
          {{ invitation.schoolName }}
        </p>
        <p class="font-extrabold" :style="{ fontSize: density.titleFontSize, lineHeight: 1.3 }">
          {{ invitation.title || 'عنوان دعوت‌نامه' }}
        </p>
      </div>

      <p
        class="font-bold"
        :style="{ color: theme.accent, fontSize: density.bodyFontSize, lineHeight: density.bodyLineHeight }"
      >
        {{ salutation }}
      </p>

      <div
        class="text-ink-800"
        :style="{
          fontSize: density.bodyFontSize,
          lineHeight: density.bodyLineHeight,
          marginTop: density.paragraphGap,
          display: 'flex',
          flexDirection: 'column',
          gap: density.paragraphGap,
        }"
      >
        <p v-for="(line, index) in paragraphs" :key="index">{{ line }}</p>
      </div>

      <div
        v-if="infoRows.length"
        class="rounded-lg"
        :style="{
          background: theme.soft,
          border: `1px solid ${theme.accent}`,
          padding: density.infoPadding,
          marginTop: density.sectionGap,
          fontSize: density.bodyFontSize,
          lineHeight: density.bodyLineHeight,
          display: density.infoInline ? 'flex' : 'block',
          flexWrap: 'wrap',
          columnGap: '12px',
          rowGap: '2px',
        }"
      >
        <p v-for="row in infoRows" :key="row.label">
          <strong :style="{ color: theme.accent }">{{ row.label }}:</strong> {{ row.value }}
        </p>
      </div>

      <div v-if="invitation.agenda.length" :style="{ marginTop: density.sectionGap }">
        <p
          class="font-bold"
          :style="{ color: theme.accent, fontSize: density.bodyFontSize, lineHeight: density.bodyLineHeight }"
        >
          برنامه
        </p>
        <ol
          class="list-decimal pr-4 text-ink-800"
          :style="{ fontSize: density.bodyFontSize, lineHeight: density.bodyLineHeight }"
        >
          <li v-for="(item, index) in invitation.agenda" :key="index">{{ item }}</li>
        </ol>
      </div>

      <div v-if="invitation.requirements.length" :style="{ marginTop: density.sectionGap }">
        <p
          class="font-bold"
          :style="{ color: theme.accent, fontSize: density.bodyFontSize, lineHeight: density.bodyLineHeight }"
        >
          نکات و همراهان لازم
        </p>
        <ul
          class="list-disc pr-4 text-ink-800"
          :style="{ fontSize: density.bodyFontSize, lineHeight: density.bodyLineHeight }"
        >
          <li v-for="(item, index) in invitation.requirements" :key="index">{{ item }}</li>
        </ul>
      </div>
    </div>

    <div :style="{ marginTop: density.sectionGap }">
      <!-- حالت فشرده (۴، ۶ و ۸ در برگه): اطلاعات پاسخ/تماس کنار امضا برای حفظ فضا و خوانایی -->
      <template v-if="density.compactFooter">
        <div class="flex flex-wrap items-end justify-between gap-2">
          <div
            class="text-ink-700"
            :style="{ fontSize: density.metaFontSize, lineHeight: 1.4 }"
          >
            <p v-if="invitation.requireRsvp && invitation.rsvpDeadline">
              مهلت اعلام حضور: <strong>{{ jalaaliDateLabel(invitation.rsvpDeadline) }}</strong>
            </p>
            <p v-if="invitation.contactPhone">
              تلفن تماس: <span dir="ltr">{{ invitation.contactPhone }}</span>
            </p>
          </div>
          <div v-if="invitation.senderName || invitation.senderTitle" class="mr-auto text-center">
            <p class="font-bold" :style="{ fontSize: density.bodyFontSize, lineHeight: 1.3 }">
              {{ invitation.senderName }}
            </p>
            <p class="text-ink-500" :style="{ fontSize: density.metaFontSize, lineHeight: 1.3 }">
              {{ invitation.senderTitle }}
            </p>
          </div>
        </div>
      </template>

      <!-- حالت عادی (۱ و ۲ در برگه) -->
      <template v-else>
        <p
          v-if="invitation.requireRsvp && invitation.rsvpDeadline"
          class="text-ink-700"
          :style="{ fontSize: density.bodyFontSize, lineHeight: density.bodyLineHeight }"
        >
          خواهشمند است تا تاریخ <strong>{{ jalaaliDateLabel(invitation.rsvpDeadline) }}</strong> حضور خود را اعلام فرمایید.
        </p>
        <p
          v-if="invitation.contactPhone"
          class="text-ink-700"
          :style="{ fontSize: density.bodyFontSize, lineHeight: density.bodyLineHeight }"
        >
          تلفن تماس: <span dir="ltr">{{ invitation.contactPhone }}</span>
        </p>

        <div
          v-if="invitation.senderName || invitation.senderTitle"
          class="flex justify-end"
          :style="{ marginTop: density.sectionGap }"
        >
          <div class="text-center">
            <p class="font-bold" :style="{ fontSize: density.bodyFontSize, lineHeight: 1.4 }">
              {{ invitation.senderName }}
            </p>
            <p class="text-ink-500" :style="{ fontSize: density.metaFontSize, lineHeight: 1.4 }">
              {{ invitation.senderTitle }}
            </p>
          </div>
        </div>
      </template>

      <div
        v-if="showSlip"
        class="border-t-2 border-dashed border-ink-300"
        :style="{ marginTop: density.sectionGap, paddingTop: density.slipPaddingTop }"
      >
        <p class="mb-0.5 font-bold text-ink-700" :style="{ fontSize: density.slipFontSize, lineHeight: 1.35 }">
          ✂ برگه‌ی پاسخ - {{ recipient ? recipient.name : 'نام و نام‌خانوادگی: ....................' }}
        </p>
        <p class="text-ink-700" :style="{ fontSize: density.slipFontSize, lineHeight: 1.35 }">
          ⬜ حضور دارم &nbsp;&nbsp; ⬜ حضور ندارم &nbsp;&nbsp; همراه: ...... &nbsp;&nbsp; امضا: ..........
        </p>
      </div>

      <InvitationOrnament
        v-if="showBottomOrnament"
        :ornament="effectiveOrnament"
        position="bottom"
        :accent="theme.accent"
        :secondary="theme.secondary"
        :layout="activeLayout"
      />
    </div>
  </div>
</template>

<style>
.invitation-card {
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}
</style>
