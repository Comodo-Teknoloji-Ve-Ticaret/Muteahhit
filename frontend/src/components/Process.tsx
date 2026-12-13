import { SITE } from '../config/site'

export function Process() {
  return (
    <section id="surec" className="section process">
      <div className="container process-grid">
        <div className="section-head reveal">
          <p className="eyebrow">Süreç</p>
          <h2>İlk görüşmeden anahtara, beş adım.</h2>
          <p>Her adımda ne olacağını, ne zaman olacağını ve neye mal olacağını baştan bilirsiniz.</p>
        </div>
        <ol className="steps">
          {SITE.process.map((s, i) => (
            <li key={s.title} className="reveal">
              <span className="step-num">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
