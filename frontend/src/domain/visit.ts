// Örnek ev gezisi randevu talebi: alanlar ve doğrulama
export interface VisitRequest {
  name: string
  phone: string
  date: string // YYYY-MM-DD
  time: string
  people: number
  note: string
  consent: boolean
}

export type VisitErrors = Partial<Record<keyof VisitRequest, string>>

/** Türkiye cep numarası: 05xx xxx xx xx (boşluk, tire, +90 serbest) */
export function normalizePhone(raw: string): string | null {
  let d = raw.replace(/\D/g, '')
  if (d.startsWith('90')) d = d.slice(2)
  if (d.length === 10 && d.startsWith('5')) d = '0' + d
  return /^05\d{9}$/.test(d) ? d : null
}

export const todayIso = (now = new Date()) => {
  const z = (n: number) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${z(now.getMonth() + 1)}-${z(now.getDate())}`
}

/** Pazar günleri gezi yok */
export const isSunday = (iso: string) => new Date(iso + 'T12:00:00').getDay() === 0

export function validateVisit(v: VisitRequest, now = new Date()): VisitErrors {
  const e: VisitErrors = {}
  if (v.name.trim().length < 3) e.name = 'Adınızı ve soyadınızı yazın.'
  if (!normalizePhone(v.phone)) e.phone = 'Geçerli bir cep telefonu yazın (05xx xxx xx xx).'
  if (!v.date) e.date = 'Bir gün seçin.'
  else if (v.date < todayIso(now)) e.date = 'Geçmiş bir gün seçilemez.'
  else if (isSunday(v.date)) e.date = 'Pazar günleri örnek ev kapalı; başka bir gün seçin.'
  if (!v.time) e.time = 'Bir saat seçin.'
  if (!(v.people >= 1 && v.people <= 8)) e.people = '1 ile 8 kişi arası.'
  if (!v.consent) e.consent = 'Size ulaşabilmemiz için onay gerekiyor.'
  return e
}
