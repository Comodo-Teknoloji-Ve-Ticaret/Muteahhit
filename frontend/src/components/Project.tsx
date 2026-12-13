import { SITE } from '../config/site'
import { media } from '../lib/media'

export function Project() {
  const p = SITE.project
  return (
    <section id="proje" className="section project">
      <div className="container project-grid">
        <div className="project-copy reveal">
          <p className="eyebrow">Örnek proje</p>
          <h2>{p.name}</h2>
          <p className="project-lead">{p.text}</p>
          <dl className="specs">
            {p.specs.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <a className="btn btn-primary" href="#ziyaret">Bu evi yerinde görün</a>
        </div>
        <figure className="project-plan reveal">
          <img src={media('plan.svg')} alt="Örnek evin kat planı" width={1220} height={1180} loading="lazy" />
          <figcaption>Kat planı · ölçüler yaklaşıktır</figcaption>
        </figure>
      </div>
    </section>
  )
}
