import { useState } from 'react'
import { media } from '../lib/media'

/** Gündüz / akşam karşılaştırması: sürgü ile iki görsel arasında geçiş */
export function DayNight() {
  const [v, setV] = useState(50)
  return (
    <section className="section daynight" aria-labelledby="dn-title">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow eyebrow-light">Gündüz ve akşam</p>
          <h2 id="dn-title">Güneş batınca da güzel.</h2>
          <p>Saçak altı aydınlatma, bahçe ışıkları ve sıcak beyaz gömme spotlar standart olarak gelir. Sürgüyü kaydırın.</p>
        </div>
        <div className="dn-frame reveal" style={{ ['--v' as string]: `${v}%` }}>
          <img src={media('oda/aksam-teras.webp')} alt="Akşam: teras ve salon, ışıklar yanıyor" loading="lazy" width={1920} height={1080} />
          <img className="dn-top" src={media('oda/teras.webp')} alt="Gündüz: teras ve salon" loading="lazy" width={1920} height={1080} />
          <span className="dn-tag dn-tag-l" aria-hidden="true">Gündüz</span>
          <span className="dn-tag dn-tag-r" aria-hidden="true">Akşam</span>
          <span className="dn-handle" aria-hidden="true" />
          <input type="range" min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} aria-label="Gündüz ile akşam görünümü arasında kaydırın" />
        </div>
      </div>
    </section>
  )
}
