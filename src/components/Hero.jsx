import amazonHeroImg from '../assets/amazon-hero.jpg'
import { BIOME_METRICS } from '../data/amazonData'

function Hero() {
  return (
    <section id="inicio" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">Río Amazonas · Cuencas y Riberas · Regulación de CO₂</span>
          <h1>
            Cuencas, riberas y <span className="hero-highlight">control de CO₂</span> para
            preservar el río Amazonas
          </h1>
          <p className="hero-lead">
            <strong>EcoAmazónico</strong> explica cómo las cuencas y riberas del río
            Amazonas capturan dióxido de carbono (CO₂), frenan la contaminación del agua
            y del suelo por quema, y sostienen la preservación ambiental amazónica.
          </p>
          <div className="hero-badges" aria-label="Ejes temáticos">
            <span>🌊 Cuencas y riberas</span>
            <span>🌿 Captura de CO₂</span>
            <span>🔥 Cero quema en suelos</span>
          </div>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#contaminacion">
              Explorar Cuencas y CO₂
            </a>
            <a className="btn btn-secondary" href="#sostenibilidad">
              Ver soluciones ambientales
            </a>
          </div>
        </div>

        <aside className="metrics-panel" aria-label="Indicadores clave de la Amazonía">
          <div className="hero-media">
            <img
              src={amazonHeroImg}
              alt="Vista panorámica del río Amazonas y sus riberas cubiertas de bosque captador de CO2"
            />
            <span className="hero-media-caption">Río Amazonas · Cuencas y Sumidero de CO₂</span>
          </div>
          <div className="metrics-header">
            <span className="status-dot" aria-hidden="true" />
            <span>Preservación del río Amazonas y CO₂</span>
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
