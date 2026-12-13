import { useEffect, useMemo, useRef, useState } from 'react'
import { SITE } from '../config/site'
import { media } from '../lib/media'
import { stageBlend } from '../lib/stageBlend'

const stages = SITE.stages
const N = stages.length

const prefersReduced = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
const isPortrait = () => typeof window !== 'undefined' && window.innerWidth / window.innerHeight < 0.85

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((res, rej) => {
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => res(img)
    img.onerror = rej
    img.src = src
  })
}

/** Kaydırdıkça inşa edilen ev: yapışkan tuval, aşamalar arası çapraz geçiş + yavaş yakınlaşma. */
export function ScrollBuild() {
  const [reduced] = useState(prefersReduced)
  if (reduced) return <StaticStages />
  return <PinnedStages />
}

function PinnedStages() {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [portrait, setPortrait] = useState(isPortrait)
  const dir = portrait ? 'asama-m' : 'asama'
  const urls = useMemo(() => stages.map((s) => media(`${dir}/${s.file}.webp`)), [dir])
  const imgs = useRef<(HTMLImageElement | undefined)[]>([])
  const [progress, setProgress] = useState(0)
  const [loaded, setLoaded] = useState(0)
  const [size, setSize] = useState(0)

  // görselleri sırayla yükle (ilki zaten <img> olarak geliyor)
  useEffect(() => {
    let alive = true
    imgs.current = []
    ;(async () => {
      for (let i = 0; i < urls.length; i++) {
        try {
          const img = await loadImage(urls[i])
          if (!alive) return
          imgs.current[i] = img
          setLoaded((n) => n + 1)
        } catch {
          /* eksik kare: en yakın yüklü kare kullanılır */
        }
      }
    })()
    return () => {
      alive = false
    }
  }, [urls])

  useEffect(() => {
    const onResize = () => {
      setPortrait(isPortrait())
      setSize((n) => n + 1)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // kaydırma -> ilerleme (yumuşatılmış)
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    let target = 0
    let cur = 0
    let raf = 0
    const read = () => {
      const r = el.getBoundingClientRect()
      const span = r.height - window.innerHeight
      target = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0
    }
    const tick = () => {
      cur += (target - cur) * 0.14
      if (Math.abs(target - cur) < 0.0004) cur = target
      setProgress(cur)
      raf = cur === target ? 0 : requestAnimationFrame(tick)
    }
    const onScroll = () => {
      read()
      if (!raf) raf = requestAnimationFrame(tick)
    }
    read()
    cur = target
    setProgress(cur)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  // çizim
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = Math.round(canvas.clientWidth * dpr)
    const h = Math.round(canvas.clientHeight * dpr)
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
    }
    const { a, b, mix } = stageBlend(progress, N)
    const pick = (i: number) => {
      for (let d = 0; d < N; d++) {
        const x = imgs.current[i - d] ?? imgs.current[i + d]
        if (x) return x
      }
      return undefined
    }
    const zoom = 1 + 0.07 * progress
    const draw = (img: HTMLImageElement, alpha: number) => {
      const s = Math.max(w / img.width, h / img.height) * zoom
      const dw = img.width * s
      const dh = img.height * s
      ctx.globalAlpha = alpha
      ctx.drawImage(img, (w - dw) / 2, (h - dh) * 0.55, dw, dh)
    }
    const ia = pick(a)
    const ib = pick(b)
    if (!ia) return
    draw(ia, 1)
    if (ib && mix > 0 && ib !== ia) draw(ib, mix)
    ctx.globalAlpha = 1
  }, [progress, loaded, portrait, size])

  const { a, b, mix } = stageBlend(progress, N)
  const active = mix > 0.5 ? b : a
  const introOut = Math.min(1, progress * N * 1.6)
  const stage = stages[active]

  return (
    <section ref={sectionRef} className="build" style={{ height: `${N * 85 + 40}vh` }} aria-label="İnşaat süreci, aşama aşama">
      <div className="build-sticky">
        <img className="build-poster" src={urls[0]} alt="" fetchPriority="high" />
        <canvas ref={canvasRef} className="build-canvas" aria-hidden="true" />
        <div className="build-shade" />

        <div className="container build-overlay">
          <div className="build-intro" style={{ opacity: 1 - introOut, transform: `translateY(${-introOut * 24}px)` }} aria-hidden={introOut > 0.9}>
            <p className="eyebrow eyebrow-light">{SITE.hero.eyebrow}</p>
            <h1>
              {SITE.hero.title.split('\n').map((l) => (
                <span key={l}>{l}</span>
              ))}
            </h1>
            <p>{SITE.hero.text}</p>
            <a className="btn btn-primary" href="#ziyaret">Örnek evi gezin</a>
          </div>

          <div className="build-caption" style={{ opacity: introOut }} aria-live="polite">
            <div className="build-count">
              <span>{String(active + 1).padStart(2, '0')}</span> / {String(N).padStart(2, '0')} · {stage.week}
            </div>
            <h2 key={stage.title}>{stage.title}</h2>
            <p key={stage.text}>{stage.text}</p>
          </div>

          <ol className="build-rail" aria-hidden="true">
            {stages.map((s, i) => (
              <li key={s.file} className={`${i <= active ? 'is-done' : ''}${i === active ? ' is-current' : ''}`}>
                <span>{s.title}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="build-scrollhint" style={{ opacity: 1 - introOut }} aria-hidden="true">
          Kaydırın
          <span />
        </div>
      </div>
    </section>
  )
}

/** Hareket azaltma tercihinde: aşamalar alt alta, sabit görseller */
function StaticStages() {
  return (
    <section className="build-static" aria-label="İnşaat süreci, aşama aşama">
      <div className="build-static-hero">
        <img src={media('asama/08-aksam.webp')} alt="Gün batımında tamamlanmış ev, ışıklar yanıyor" />
        <div className="container build-intro">
          <p className="eyebrow eyebrow-light">{SITE.hero.eyebrow}</p>
          <h1>{SITE.hero.title.replace('\n', ' ')}</h1>
          <a className="btn btn-primary" href="#ziyaret">Örnek evi gezin</a>
        </div>
      </div>
      <ol className="container build-static-list">
        {stages.map((s, i) => (
          <li key={s.file}>
            <img src={media(`asama/${s.file}.webp`)} alt={`${s.title}: ${s.text}`} loading="lazy" width={1920} height={1080} />
            <div>
              <span className="build-count">{String(i + 1).padStart(2, '0')} · {s.week}</span>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
