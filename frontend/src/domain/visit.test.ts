import { describe, expect, it } from 'vitest'
import { isSunday, normalizePhone, validateVisit, type VisitRequest } from './visit'

const ok: VisitRequest = { name: 'Ayşe Yılmaz', phone: '0532 123 45 67', date: '2026-12-15', time: '10:00', people: 2, note: '', consent: true }
const now = new Date('2026-12-13T09:00:00')

describe('randevu doğrulama', () => {
  it('telefonu normalize eder', () => {
    expect(normalizePhone('+90 532 123 45 67')).toBe('05321234567')
    expect(normalizePhone('5321234567')).toBe('05321234567')
    expect(normalizePhone('0212 123 45 67')).toBeNull()
  })
  it('geçerli talepte hata yok', () => expect(validateVisit(ok, now)).toEqual({}))
  it('geçmiş gün ve pazarı reddeder', () => {
    expect(validateVisit({ ...ok, date: '2026-12-10' }, now).date).toMatch(/Geçmiş/)
    expect(isSunday('2026-12-20')).toBe(true)
    expect(validateVisit({ ...ok, date: '2026-12-20' }, now).date).toMatch(/Pazar/)
  })
  it('onay ve ad zorunlu', () => {
    const e = validateVisit({ ...ok, name: 'A', consent: false }, now)
    expect(e.name).toBeTruthy()
    expect(e.consent).toBeTruthy()
  })
})
