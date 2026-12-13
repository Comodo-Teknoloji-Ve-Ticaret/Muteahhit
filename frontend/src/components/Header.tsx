import { Menu, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { SITE } from '../config/site'
import { Logo } from './Logo'

const NAV = [
  ['#proje', 'Proje'],
  ['#ic-mekan', 'İç mekân'],
  ['#surec', 'Süreç'],
  ['#neden', 'Neden biz'],
  ['#iletisim', 'İletişim'],
] as const

export function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    // kaydırma sahnesi bitene kadar şeffaf, sonra dolu zemin
    const onScroll = () => {
      const build = document.querySelector('.build, .build-static')
      const end = build ? build.getBoundingClientRect().bottom : 0
      setSolid(end < 80)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`header${solid || open ? ' is-solid' : ''}`}>
      <div className="container header-row">
        <a href="#top" className="header-logo" aria-label={`${SITE.brand.name} ana sayfa`}>
          <Logo light={!solid && !open} />
        </a>
        <nav className="header-nav" aria-label="Ana menü">
          {NAV.map(([href, label]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="header-phone" href={SITE.contact.phoneHref}>
            <Phone aria-hidden="true" /> <span>{SITE.contact.phone}</span>
          </a>
          <a className="btn btn-primary header-cta" href="#ziyaret">Gezi randevusu</a>
          <button className="header-burger" aria-expanded={open} aria-controls="mobil-menu" aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'} onClick={() => setOpen((o) => !o)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <nav id="mobil-menu" className={`mobile-nav${open ? ' is-open' : ''}`} aria-label="Mobil menü" hidden={!open}>
        {NAV.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="btn btn-primary" href="#ziyaret" onClick={() => setOpen(false)}>Örnek evi gezin</a>
        <a className="mobile-phone" href={SITE.contact.phoneHref}><Phone aria-hidden="true" /> {SITE.contact.phone}</a>
      </nav>
    </header>
  )
}
