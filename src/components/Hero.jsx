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
            <span>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M3 15c3-3 6-3 9 0s6 3 9 0M3 9c3-3 6-3 9 0s6 3 9 0"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
              </svg>
              Cuencas y riberas
            </span>
            <span>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M17.5 19H7a4 4 0 0 1-.4-7.98A5.5 5.5 0 0 1 17.3 9.5a3.5 3.5 0 0 1 .2 7"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Captura de CO₂
            </span>
            <span>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 21c4.5 0 7-3.2 7-7.2 0-3.5-2.5-6.8-7-10.8-4.5 4-7 7.3-7 10.8C5 17.8 7.5 21 12 21Z"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
              </svg>
              Suelos sin quema
            </span>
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
