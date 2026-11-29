<script setup lang="ts">
import { computed } from 'vue'
import type { Invitation, InvitationPageLayout, InvitationRecipient } from '../../types'
import { INVITATION_PAGE_LAYOUT_MAP, RSVP_STATUS_LABELS } from '../../config/invitation.config'
import { gradeLabel } from '../../config/levels.config'
import { buildInvitationPrintPages, eventDateLabel, rsvpSummary } from '../../utils/invitation-helpers'
import InvitationCard from './InvitationCard.vue'

const props = defineProps<{
  invitation: Invitation
  mode: 'generic' | 'personalized' | 'attendance'
  layout: InvitationPageLayout
}>()

const layoutMeta = computed(() => INVITATION_PAGE_LAYOUT_MAP[props.layout] ?? INVITATION_PAGE_LAYOUT_MAP.full)
const perPage = computed(() => layoutMeta.value.perPage)

const pages = computed(() =>
  props.mode === 'attendance'
    ? []
    : buildInvitationPrintPages(props.invitation.recipients, props.mode, props.layout),
)

function cellStyle(index: number): Record<string, string> {
  if (perPage.value === 1) {
    return { height: 'auto' }
  }
  const cols = layoutMeta.value.cols
  const rows = layoutMeta.value.rows
  const colIdx = index % cols
  const rowIdx = Math.floor(index / cols)

  const style: Record<string, string> = {
    height: '100%',
    boxSizing: 'border-box',
    overflow: 'hidden',
  }

  // در چیدمان راست‌به‌چپ (dir="rtl") ستون ۰ در سمت راست و ستون ۱ در سمت چپ است
  if (cols === 2) {
    if (colIdx === 0) {
      style.paddingLeft = '2mm'
      style.borderLeft = '1px dashed #cbd5e1'
    } else {
      style.paddingRight = '2mm'
    }
  }

  if (rowIdx < rows - 1) {
    style.paddingBottom = '2mm'
    style.borderBottom = '1px dashed #cbd5e1'
  }
  if (rowIdx > 0) {
    style.paddingTop = '2mm'
  }

  return style
}

const summary = computed(() => rsvpSummary(props.invitation.recipients))
const printDate = new Date().toLocaleDateString('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' })
</script>

<template>
  <div class="invitation-print" dir="rtl">
    <!-- لیست حضور و امضا -->
    <div v-if="mode === 'attendance'" class="p-4 text-ink-900">
      <div class="mb-3 flex items-center justify-between border-b-2 border-ink-800 pb-2">
        <div>
          <h1 class="text-base font-bold">لیست حضور و امضا - {{ invitation.title }}</h1>
          <p class="text-[11px] text-ink-600">
            {{ eventDateLabel(invitation.eventDate) }} {{ invitation.eventTime }} - {{ invitation.location || '—' }}
          </p>
        </div>
        <p class="text-[11px] text-ink-500">{{ printDate }}</p>
      </div>
      <p class="mb-2 text-[11px] text-ink-600">
        مدعوین: {{ summary.total }} - تأییدشده: {{ summary.attending }} - همراهان: {{ summary.guests }} - در انتظار پاسخ: {{ summary.pending }}
      </p>
      <table class="w-full border-collapse text-[11px]">
        <thead>
          <tr>
            <th class="w-10 border border-ink-400 bg-ink-100 p-1.5">#</th>
            <th class="border border-ink-400 bg-ink-100 p-1.5">نام</th>
            <th class="border border-ink-400 bg-ink-100 p-1.5">پایه</th>
            <th class="border border-ink-400 bg-ink-100 p-1.5">وضعیت پاسخ</th>
            <th class="border border-ink-400 bg-ink-100 p-1.5">همراه</th>
            <th class="w-40 border border-ink-400 bg-ink-100 p-1.5">امضا</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(recipient, index) in invitation.recipients" :key="recipient.id" style="height: 26px">
            <td class="border border-ink-400 p-1.5 text-center">{{ index + 1 }}</td>
            <td class="border border-ink-400 p-1.5">{{ recipient.name }}</td>
            <td class="border border-ink-400 p-1.5 text-center">{{ recipient.grade ? gradeLabel(recipient.grade) : '—' }}</td>
            <td class="border border-ink-400 p-1.5 text-center">{{ RSVP_STATUS_LABELS[recipient.rsvp] }}</td>
            <td class="border border-ink-400 p-1.5 text-center">{{ recipient.guestsCount || '' }}</td>
            <td class="border border-ink-400 p-1.5"></td>
          </tr>
          <tr v-if="!invitation.recipients.length">
            <td colspan="6" class="border border-ink-400 p-4 text-center text-ink-400">مدعوینی ثبت نشده است.</td>
          </tr>
        </tbody>
      </table>
      <p class="mt-3 text-[10px] text-ink-400">school.mhkarami97.ir</p>
    </div>

    <!-- دعوت‌نامه‌ها -->
    <template v-else>
      <div
        v-for="(page, pageIndex) in pages"
        :key="pageIndex"
        :style="{
          breakAfter: pageIndex < pages.length - 1 ? 'page' : 'auto',
          pageBreakAfter: pageIndex < pages.length - 1 ? 'always' : 'auto',
          breakInside: 'avoid',
          display: perPage > 1 ? 'grid' : 'block',
          gridTemplateColumns: perPage > 1 ? (layoutMeta.cols === 2 ? 'repeat(2, minmax(0, 1fr))' : 'minmax(0, 1fr)') : undefined,
          gridTemplateRows: perPage > 1 ? `repeat(${layoutMeta.rows}, ${layoutMeta.cellHeightMm}mm)` : undefined,
          width: '100%',
          height: perPage > 1 ? `${layoutMeta.rows * layoutMeta.cellHeightMm}mm` : 'auto',
        }"
      >
        <div
          v-for="(recipient, index) in page"
          :key="recipient ? recipient.id : `generic-${pageIndex}-${index}`"
          :style="cellStyle(index)"
        >
          <InvitationCard :invitation="invitation" :recipient="recipient" :layout="layout" />
        </div>
      </div>
    </template>
  </div>
</template>

<style>
@media print {
  @page {
    size: A4 portrait;
    margin: 8mm;
  }
}
</style>
