import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { SITE } from '../config/site'
import { media } from '../lib/media'

const rooms = SITE.rooms

export function Gallery() {
  const [idx, setIdx] = useState<number | null>(null)
  const dlg = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLElement | null>(null)

  const open = (i: number, el: HTMLElement) => {
    opener.current = el
    setIdx(i)
  }
  const close = useCallback(() => setIdx(null), [])
  const step = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + rooms.length) % rooms.length)), [])

  useEffect(() => {
    const d = dlg.current
    if (!d) return
    if (idx !== null && !d.open) d.showModal?.()
    if (idx === null && d.open) {
      d.close()
      opener.current?.focus()
    }
  }, [idx])

  useEffect(() => {
    if (idx === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [idx, step])

  const r = idx !== null ? rooms[idx] : null

  return (
    <section id="ic-mekan" className="section gallery">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">İç mekân</p>
          <h2>Oda oda, içeriden gezin.</h2>
          <p>Teslim ettiğimiz evlerdeki malzeme ve işçilik standardı. Görsele dokunun, büyütün.</p>
        </div>
        <ul className="gallery-grid">
          {rooms.map((room, i) => (
            <li key={room.file} className={`gallery-item g-${i} reveal`}>
              <button type="button" onClick={(e) => open(i, e.currentTarget)} aria-label={`${room.title} görselini büyüt`}>
                <img src={media(`oda/${room.file}.webp`)} alt={`${room.title}: ${room.text}`} loading="lazy" width={1920} height={1080} />
                <span className="gallery-label">
                  <strong>{room.title}</strong>
                  {room.area && <small>{room.area}</small>}
                </span>
                <span className="gallery-zoom" aria-hidden="true"><Maximize2 /></span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog ref={dlg} className="lightbox" onClose={close} onClick={(e) => e.target === e.currentTarget && close()} aria-label={r ? r.title : 'Görsel'}>
        {r && (
          <figure>
            <img src={media(`oda/${r.file}.webp`)} alt={`${r.title}: ${r.text}`} />
            <figcaption>
              <strong>{r.title}</strong> {r.area && <span>· {r.area}</span>}
              <p>{r.text}</p>
            </figcaption>
          </figure>
        )}
        <button className="lb-btn lb-close" onClick={close} aria-label="Kapat"><X /></button>
        <button className="lb-btn lb-prev" onClick={() => step(-1)} aria-label="Önceki görsel"><ChevronLeft /></button>
        <button className="lb-btn lb-next" onClick={() => step(1)} aria-label="Sonraki görsel"><ChevronRight /></button>
      </dialog>
    </section>
  )
}
