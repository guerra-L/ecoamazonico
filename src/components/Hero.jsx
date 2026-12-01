import amazonHeroImg from '../assets/amazon-hero.jpg'
import { BIOME_METRICS } from '../data/amazonData'

function Hero() {
  return (
    <section id="inicio" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">Conservación · Bioeconomía · Ciencia Abierta</span>
          <h1>
            Proteger la Amazonía es cuidar el{' '}
            <span className="hero-highlight">equilibrio climático</span> del planeta
          </h1>
          <p className="hero-lead">
            <strong>EcoAmazónico</strong> reúne información clave sobre la biodiversidad del
            bioma amazónico, el rol estratégico de sus ecosistemas y las iniciativas
            sostenibles que fortalecen el bosque en pie junto a las comunidades locales.
          </p>
          <div className="hero-badges" aria-label="Ejes temáticos">
            <span>🌿 Biodiversidad viva</span>
            <span>💧 Cuencas saludables</span>
            <span>☀️ Energía limpia</span>
          </div>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#biodiversidad">
              Explorar biodiversidad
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
              alt="Vista panorámica de río amazónico y dosel de selva tropical al amanecer"
            />
            <span className="hero-media-caption">Cuenca Amazónica · Bosque en pie</span>
          </div>
          <div className="metrics-header">
            <span className="status-dot" aria-hidden="true" />
            <span>Datos clave del bioma amazónico</span>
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
