import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { SITE } from '../config/site'
import { Logo } from './Logo'

export function Footer() {
  const c = SITE.contact
  return (
    <footer id="iletisim" className="footer">
      <div className="container footer-grid">
        <div>
          <Logo light />
          <p className="footer-about">{SITE.brand.founded}'den bu yana konut ve villa projeleri. Arsanıza ya da projelerimizden birine, anahtar teslim.</p>
        </div>
        <ul className="footer-contact">
          <li><Phone aria-hidden="true" /><a href={c.phoneHref}>{c.phone}</a></li>
          <li><Mail aria-hidden="true" /><a href={`mailto:${c.email}`}>{c.email}</a></li>
          <li><MapPin aria-hidden="true" /><span>{c.address}</span></li>
          <li><Clock aria-hidden="true" /><span>{c.hours}</span></li>
        </ul>
        <div className="footer-cta">
          <p>Örnek evi görmeden karar vermeyin.</p>
          <a className="btn btn-primary" href="#ziyaret">Gezi randevusu</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {SITE.brand.name}</span>
        <span>Demo site · görseller ışın izlemeli 3D render, marka ve rakamlar örnektir</span>
      </div>
    </footer>
  )
}
