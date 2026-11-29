import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import type { InvitationPageLayout, InvitationRecipient } from '@/types'
import { INVITATION_PAGE_LAYOUT_MAP } from '@/config/invitation.config'
import { buildInvitationPrintPages } from '@/utils/invitation-helpers'

function makeRecipients(count: number): InvitationRecipient[] {
  return Array.from({ length: count }, (_, idx) => ({
    id: `r-${idx + 1}`,
    kind: 'student',
    refId: `s-${idx + 1}`,
    name: `دانش‌آموز ${idx + 1}`,
    grade: 7,
    rsvp: 'pending',
    guestsCount: 0,
    note: '',
  }))
}

describe('buildInvitationPrintPages', () => {
  const layoutExpectations: Array<{ layout: InvitationPageLayout; perPage: number }> = [
    { layout: 'full', perPage: 1 },
    { layout: 'half', perPage: 2 },
    { layout: 'quarter', perPage: 4 },
    { layout: 'sixth', perPage: 6 },
    { layout: 'eighth', perPage: 8 },
  ]

  it('repeats generic invitation to fill one A4 sheet for every layout', () => {
    for (const { layout, perPage } of layoutExpectations) {
      const pages = buildInvitationPrintPages([], 'generic', layout)
      assert.equal(pages.length, 1)
      assert.equal(pages[0].length, perPage)
      assert.ok(pages[0].every((item) => item === null))
    }
  })

  it('ignores existing recipients in generic mode and fills sheet by layout', () => {
    const recipients = makeRecipients(10)
    const pages = buildInvitationPrintPages(recipients, 'generic', 'sixth')
    assert.equal(pages.length, 1)
    assert.equal(pages[0].length, 6)
    assert.ok(pages[0].every((item) => item === null))
  })

  it('chunks personalized recipients by selected cards per page', () => {
    const recipients = makeRecipients(10)
    assert.deepEqual(
      buildInvitationPrintPages(recipients, 'personalized', 'quarter').map((p) => p.length),
      [4, 4, 2],
    )
    assert.deepEqual(
      buildInvitationPrintPages(recipients, 'personalized', 'sixth').map((p) => p.length),
      [6, 4],
    )
    assert.deepEqual(
      buildInvitationPrintPages(recipients, 'personalized', 'eighth').map((p) => p.length),
      [8, 2],
    )
  })

  it('keeps total page grid height within A4 portrait printable bounds (<= 277mm)', () => {
    for (const layout of Object.values(INVITATION_PAGE_LAYOUT_MAP)) {
      const totalMm = layout.rows * layout.cellHeightMm
      assert.ok(totalMm <= 277, `${layout.value} total height ${totalMm}mm exceeds safe A4 printable height`)
    }
  })
})
