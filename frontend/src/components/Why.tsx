import { BadgeCheck, CalendarCheck, Leaf, ShieldCheck } from 'lucide-react'
import { SITE } from '../config/site'
import { media } from '../lib/media'

const ICONS = { shield: ShieldCheck, leaf: Leaf, calendar: CalendarCheck, badge: BadgeCheck } as const

export function Why() {
  return (
    <section id="neden" className="section why">
      <div className="container why-grid">
        <figure className="why-img reveal">
          <img src={media('oda/cephe.webp')} alt="Tamamlanmış evin dış cephesi ve bahçesi" loading="lazy" width={1920} height={1080} />
        </figure>
        <div>
          <div className="section-head reveal">
            <p className="eyebrow">Neden {SITE.brand.name}</p>
            <h2>Sağlam, verimli, zamanında.</h2>
          </div>
          <ul className="why-list">
            {SITE.why.map((w) => {
              const Icon = ICONS[w.icon as keyof typeof ICONS]
              return (
                <li key={w.title} className="reveal">
                  <span className="why-icon"><Icon aria-hidden="true" /></span>
                  <div>
                    <h3>{w.title}</h3>
                    <p>{w.text}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
