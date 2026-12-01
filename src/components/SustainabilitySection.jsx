import { ENVIRONMENTAL_SOLUTIONS } from '../data/amazonData'

function SustainabilitySection() {
  return (
    <section id="sostenibilidad" className="section">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Cuencas, riberas y suelos</span>
            <h2>Contaminación, quema de suelos y soluciones sostenibles</h2>
          </div>
          <p className="section-subtitle">
            Proteger las riberas de los ríos amazónicos y eliminar la quema del suelo es
            fundamental para evitar el arrastre de cenizas, sedimentos y residuos hacia las
            cuencas.
          </p>
        </div>

        <div className="cards-grid">
          {ENVIRONMENTAL_SOLUTIONS.map((item) => (
            <article key={item.id} className="bio-card">
              <div className="card-media">
                <img src={item.image} alt={item.imageAlt} loading="lazy" />
              </div>
              <div className="bio-card-top">
                <span className="category-badge">{item.area}</span>
                <span className="status-badge tone-stable">Solución sostenible</span>
              </div>
              <h3>{item.solution}</h3>
              <p className="scientific-name">Reto: {item.challenge}</p>
              <p className="bio-summary">{item.description}</p>
              <dl className="bio-meta">
                <div>
                  <dt>Impacto ambiental</dt>
                  <dd>{item.benefit}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SustainabilitySection

