import { useState } from 'react'
import { POLLUTION_AND_CO2_DATA, POLLUTION_AND_CO2_TABS } from '../data/amazonData'

function PollutionAndCo2Section() {
  const [activeTab, setActiveTab] = useState('rios')
  const activeContent = POLLUTION_AND_CO2_DATA[activeTab]

  return (
    <section id="contaminacion" className="section section-alt">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Ríos, suelo y carbono</span>
            <h2>Contaminación en ríos y suelos, cuencas y CO₂ en el Amazonas</h2>
          </div>
          <p className="section-subtitle">
            Explora cómo las prácticas en tierra firme afectan la calidad del agua del río
            Amazonas y el equilibrio de dióxido de carbono (CO₂) en la cuenca.
          </p>
        </div>

        <div
          className="filter-bar"
          role="tablist"
          aria-label="Categorías de contaminación y CO2"
        >
          {POLLUTION_AND_CO2_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`filter-chip ${activeTab === tab.id ? 'is-active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="pollution-banner">
          <div>
            <span className="pillar-tag">{activeContent.kicker}</span>
            <h3>{activeContent.title}</h3>
            <p>{activeContent.summary}</p>
          </div>
          <div className="co2-cycle-pill" aria-label="Relación cuencas, contaminación y CO2">
            <strong>Cuencas + Suelo + CO₂</strong>
            <span>
              Riberas protegidas y suelos sin quema frenan la contaminación del agua y
              retienen carbono en el bosque amazónico.
            </span>
          </div>
        </div>

        <div className="cards-grid">
          {activeContent.cards.map((card) => (
            <article key={card.id} className="bio-card pollution-card">
              <div className="bio-card-top">
                <span className="category-badge">{card.tag}</span>
              </div>
              <h3>{card.title}</h3>
              <p className="bio-summary">{card.detail}</p>
              <dl className="bio-meta">
                <div>
                  <dt>Consecuencia / impacto</dt>
                  <dd>{card.effect}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PollutionAndCo2Section
