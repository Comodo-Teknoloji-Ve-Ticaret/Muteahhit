import { CheckCircle2, MessageCircle } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'
import { SITE } from '../config/site'
import { todayIso, validateVisit, type VisitErrors, type VisitRequest } from '../domain/visit'
import { localVisitRepo, type StoredVisit, type VisitRepository } from '../infrastructure/visitRepo'
import { media } from '../lib/media'

const EMPTY: VisitRequest = { name: '', phone: '', date: '', time: '', people: 2, note: '', consent: false }

const fmtDate = (iso: string) => new Date(iso + 'T12:00:00').toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' })

export function Visit({ repo = localVisitRepo }: { repo?: VisitRepository }) {
  const id = useId()
  const [v, setV] = useState<VisitRequest>(EMPTY)
  const [errors, setErrors] = useState<VisitErrors>({})
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState<StoredVisit | null>(null)

  const set = <K extends keyof VisitRequest>(k: K, val: VisitRequest[K]) => {
    setV((o) => ({ ...o, [k]: val }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validateVisit(v)
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) {
      document.getElementById(`${id}-${first}`)?.focus()
      return
    }
    setSending(true)
    try {
      setDone(await repo.add(v))
    } finally {
      setSending(false)
    }
  }

  const field = (k: keyof VisitRequest) => ({
    id: `${id}-${k}`,
    'aria-invalid': !!errors[k] || undefined,
    'aria-describedby': errors[k] ? `${id}-${k}-err` : undefined,
  })
  const err = (k: keyof VisitRequest) => errors[k] && <p className="field-err" id={`${id}-${k}-err`}>{errors[k]}</p>

  return (
    <section id="ziyaret" className="section visit">
      <div className="container visit-grid">
        <div className="visit-side reveal">
          <img src={media('oda/salon.webp')} alt="Örnek evin salonu" loading="lazy" width={1920} height={1080} />
          <div className="visit-side-copy">
            <p className="eyebrow eyebrow-light">Randevu</p>
            <h2>{SITE.visit.title}</h2>
            <p>{SITE.visit.text}</p>
          </div>
        </div>

        <div className="visit-card reveal">
          {done ? (
            <div className="visit-done" role="status">
              <CheckCircle2 aria-hidden="true" />
              <h3>Talebiniz alındı, {done.name.split(' ')[0]}.</h3>
              <p>
                <strong>{fmtDate(done.date)}</strong>, saat <strong>{done.time}</strong> için {done.people} kişilik gezi talebinizi aldık.
                Satış ekibimiz gün içinde <strong>{done.phone}</strong> numarasından sizi arayıp onaylayacak.
              </p>
              <a className="btn btn-ghost" href={SITE.contact.whatsapp} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" /> WhatsApp'tan yazın
              </a>
              <button type="button" className="link-btn" onClick={() => { setDone(null); setV(EMPTY) }}>Yeni talep oluştur</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <h3>Gezi günü seçin</h3>
              <div className="field">
                <label htmlFor={`${id}-name`}>Ad soyad</label>
                <input {...field('name')} autoComplete="name" value={v.name} onChange={(e) => set('name', e.target.value)} />
                {err('name')}
              </div>
              <div className="field">
                <label htmlFor={`${id}-phone`}>Cep telefonu</label>
                <input {...field('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="05xx xxx xx xx" value={v.phone} onChange={(e) => set('phone', e.target.value)} />
                {err('phone')}
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor={`${id}-date`}>Gün</label>
                  <input {...field('date')} type="date" min={todayIso()} value={v.date} onChange={(e) => set('date', e.target.value)} />
                  {err('date')}
                </div>
                <div className="field">
                  <label htmlFor={`${id}-people`}>Kişi</label>
                  <select {...field('people')} value={v.people} onChange={(e) => set('people', +e.target.value)}>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                  {err('people')}
                </div>
              </div>
              <fieldset className="field">
                <legend>Saat</legend>
                <div className="chips" id={`${id}-time`} tabIndex={-1} aria-describedby={errors.time ? `${id}-time-err` : undefined}>
                  {SITE.visit.times.map((t) => (
                    <label key={t} className={`chip${v.time === t ? ' is-on' : ''}`}>
                      <input type="radio" name="time" value={t} checked={v.time === t} onChange={() => set('time', t)} />
                      {t}
                    </label>
                  ))}
                </div>
                {err('time')}
              </fieldset>
              <div className="field">
                <label htmlFor={`${id}-note`}>Not <span className="opt">(isteğe bağlı)</span></label>
                <textarea {...field('note')} rows={2} value={v.note} onChange={(e) => set('note', e.target.value)} placeholder="Örn. arsamız var, kendi parselimize yaptırmak istiyoruz" />
              </div>
              <div className="field">
                <label className="check">
                  <input {...field('consent')} type="checkbox" checked={v.consent} onChange={(e) => set('consent', e.target.checked)} />
                  <span>Randevu için benimle telefonla iletişime geçilmesine ve bilgilerimin bu amaçla işlenmesine onay veriyorum (KVKK).</span>
                </label>
                {err('consent')}
              </div>
              <button className="btn btn-primary btn-block" type="submit" disabled={sending}>
                {sending ? 'Gönderiliyor…' : 'Gezi randevusu iste'}
              </button>
              <p className="form-note">Pazar hariç her gün. Onay için sizi arayacağız.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
