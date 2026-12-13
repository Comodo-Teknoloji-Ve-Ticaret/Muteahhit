import { SITE } from '../config/site'

export function Stats() {
  return (
    <section className="stats" aria-label="Rakamlarla biz">
      <div className="container stats-row">
        {SITE.stats.map((s) => (
          <div key={s.label} className="stat reveal">
            <strong>
              {s.value}
              {s.unit && <small> {s.unit}</small>}
            </strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
