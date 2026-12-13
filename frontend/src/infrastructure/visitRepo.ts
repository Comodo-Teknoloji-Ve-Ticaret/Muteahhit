import { normalizePhone, type VisitRequest } from '../domain/visit'

export interface StoredVisit extends VisitRequest {
  id: string
  createdAt: string
}

/** Arka uç bağlanana kadar talepler tarayıcıda saklanır (demo). Aynı arayüzle API'ye geçilecek. */
export interface VisitRepository {
  add(v: VisitRequest): Promise<StoredVisit>
  list(): Promise<StoredVisit[]>
}

const KEY = 'muteahhit.visits'

export const localVisitRepo: VisitRepository = {
  async add(v) {
    const item: StoredVisit = { ...v, phone: normalizePhone(v.phone) ?? v.phone, id: crypto.randomUUID(), createdAt: new Date().toISOString() }
    const all = await this.list()
    localStorage.setItem(KEY, JSON.stringify([item, ...all]))
    return item
  },
  async list() {
    try {
      return JSON.parse(localStorage.getItem(KEY) || '[]') as StoredVisit[]
    } catch {
      return []
    }
  },
}
