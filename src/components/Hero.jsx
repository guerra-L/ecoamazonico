import amazonHeroImg from '../assets/amazon-hero.jpg'
import { BIOME_METRICS } from '../data/amazonData'

function Hero() {
  return (
    <section id="inicio" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">Cuencas y Riberas · Suelo Sano · Cero Quema</span>
          <h1>
            Proteger las <span className="hero-highlight">cuencas y riberas</span> es
            frenar la contaminación amazónica
          </h1>
          <p className="hero-lead">
            <strong>EcoAmazónico</strong> visibiliza cómo la quema y contaminación del
            suelo amazónico impactan directamente en quebradas, cochas y ríos, y promueve
            soluciones sostenibles para conservar el agua, las riberas y la biodiversidad.
          </p>
          <div className="hero-badges" aria-label="Ejes temáticos">
            <span>🌊 Cuencas y riberas vivas</span>
            <span>🔥 Cero quema de suelos</span>
            <span>🌿 Retención de CO₂</span>
          </div>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#sostenibilidad">
              Ver soluciones ambientales
            </a>
            <a className="btn btn-secondary" href="#compromiso">
              Sumar acciones sostenibles
            </a>
          </div>
        </div>

        <aside className="metrics-panel" aria-label="Indicadores clave de la Amazonía">
          <div className="hero-media">
            <img
              src={amazonHeroImg}
              alt="Vista panorámica de río amazónico y riberas cubiertas de selva tropical"
            />
            <span className="hero-media-caption">Cuencas y Riberas Amazónicas</span>
          </div>
          <div className="metrics-header">
            <span className="status-dot" aria-hidden="true" />
            <span>Claves de cuencas, riberas y suelos</span>
          </div>
          <div className="metrics-grid">
            {BIOME_METRICS.map((metric) => (
              <article key={metric.id} className="metric-card">
                <strong className="metric-value">{metric.value}</strong>
                <h3>{metric.label}</h3>
                <p>{metric.detail}</p>
              </article>
            ))}
          </div>
        </aside>
      </div>
    </section>
  )
}

export default Hero
