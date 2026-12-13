import { SITE } from '../config/site'

/** Demo logo: çatı çizgisi + marka adı. Müşteri logosu gelince SVG ile değiştirilir. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`logo${light ? ' logo-light' : ''}`}>
      <svg viewBox="0 0 40 32" aria-hidden="true">
        <path d="M3 15 L20 3 L37 15" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M11 29 V17 M29 29 V17 M20 29 V11" stroke="var(--c-accent)" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span className="logo-text">
        <strong>{SITE.brand.name}</strong>
        <small>{SITE.brand.tagline}</small>
      </span>
    </span>
  )
}
