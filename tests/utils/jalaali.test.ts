import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  JALAALI_WEEKDAY_NAMES,
  jalaaliToIsoString,
  jalaaliWeekdayIndex,
  isoStringToJalaali,
} from '@/utils/jalaali'
import { eventDateLabel } from '@/utils/invitation-helpers'

describe('jalaaliWeekdayIndex & eventDateLabel', () => {
  it('computes exact weekday index for Azar 1405 (0 = شنبه ... 6 = جمعه)', () => {
    // ۱ آذر ۱۴۰۵ = یکشنبه (شاخص ۱)
    assert.equal(jalaaliWeekdayIndex(1405, 9, 1), 1)
    assert.equal(JALAALI_WEEKDAY_NAMES[jalaaliWeekdayIndex(1405, 9, 1)], 'یکشنبه')

    // ۸ آذر ۱۴۰۵ = یکشنبه (شاخص ۱)
    assert.equal(jalaaliWeekdayIndex(1405, 9, 8), 1)
    assert.equal(JALAALI_WEEKDAY_NAMES[jalaaliWeekdayIndex(1405, 9, 8)], 'یکشنبه')

    // ۹ آذر ۱۴۰۵ = دوشنبه (شاخص ۲)
    assert.equal(jalaaliWeekdayIndex(1405, 9, 9), 2)
    assert.equal(JALAALI_WEEKDAY_NAMES[jalaaliWeekdayIndex(1405, 9, 9)], 'دوشنبه')
  })

  it('matches Gregorian ISO and invitation eventDateLabel for 9 Azar 1405', () => {
    const iso = jalaaliToIsoString(1405, 9, 9)
    assert.equal(iso, '2026-11-30')
    assert.deepEqual(isoStringToJalaali(iso), { jy: 1405, jm: 9, jd: 9 })
    assert.equal(eventDateLabel(iso), 'دوشنبه 1405/09/09')
  })

  it('handles leap year Esfand 30 (1403/12/30 = پنجشنبه)', () => {
    assert.equal(jalaaliWeekdayIndex(1403, 12, 30), 5)
    assert.equal(JALAALI_WEEKDAY_NAMES[jalaaliWeekdayIndex(1403, 12, 30)], 'پنجشنبه')
    assert.equal(jalaaliWeekdayIndex(1404, 1, 1), 6)
    assert.equal(JALAALI_WEEKDAY_NAMES[jalaaliWeekdayIndex(1404, 1, 1)], 'جمعه')
  })
})
