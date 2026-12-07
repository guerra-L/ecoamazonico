import { useState } from 'react'
import {
  CO2_PRESERVATION_LEVERS,
  POLLUTION_AND_CO2_DATA,
  POLLUTION_AND_CO2_TABS,
} from '../data/amazonData'

function TopicBadgeIcon({ tab }) {
  if (tab === 'rios') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3.5C8.5 8 6 11.2 6 14.5a6 6 0 1 0 12 0c0-3.3-2.5-6.5-6-11Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  if (tab === 'suelo') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 17h16M6 13c2.5-3.5 5.5-5.5 10-7-1 4.5-3.2 7.5-7 8.5M12 17v-3.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="5.5" cy="9.5" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="18.5" cy="9.5" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7.6 10.4 9 11m6 0 1.4-.6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

function PollutionAndCo2Section() {
  const [activeTab, setActiveTab] = useState('co2')
  const [activeLevers, setActiveLevers] = useState(['fajas-riberenas', 'suelo-sin-quema'])
  const activeContent = POLLUTION_AND_CO2_DATA[activeTab]

  const toggleLever = (id) => {
    setActiveLevers((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const co2Retention = CO2_PRESERVATION_LEVERS.reduce(
    (sum, lever) => (activeLevers.includes(lever.id) ? sum + lever.co2Impact : sum),
    0,
  )

  const riverPreservation = CO2_PRESERVATION_LEVERS.reduce(
    (sum, lever) => (activeLevers.includes(lever.id) ? sum + lever.waterImpact : sum),
    0,
  )

  return (
    <section id="contaminacion" className="section section-alt">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Río Amazonas · Cuencas, Riberas y CO₂</span>
            <h2>Cuencas, riberas y CO₂ en la preservación del río Amazonas</h2>
          </div>
          <p className="section-subtitle">
            Analiza el equilibrio entre la captura de CO₂ en cuencas y riberas frente a los
            impactos de la quema y la contaminación en aguas y suelos amazónicos.
          </p>
        </div>

        <div className="co2-simulator">
          <div className="co2-sim-info">
            <span className="pillar-tag">Simulador interactivo · Preservación del Amazonas</span>
            <h3>Impacto combinado de proteger cuencas, riberas y reducir CO₂</h3>
            <p>
              Activa o desactiva medidas de preservación para observar cómo mejoran en
              conjunto la retención de dióxido de carbono (CO₂) y la salud del río
              Amazonas.
            </p>
            <div className="co2-meters" aria-live="polite">
              <div className="co2-meter-card">
                <div className="progress-header">
                  <span className="co2-meter-title">
                    <span className="mini-icon">
                      <TopicBadgeIcon tab="co2" />
                    </span>
                    Retención de CO₂ en cuenca
                  </span>
                  <strong>{co2Retention} %</strong>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${co2Retention}%` }} />
                </div>
              </div>
              <div className="co2-meter-card">
                <div className="progress-header">
                  <span className="co2-meter-title">
                    <span className="mini-icon river-icon">
                      <TopicBadgeIcon tab="rios" />
                    </span>
                    Preservación del río Amazonas
                  </span>
                  <strong>{riverPreservation} %</strong>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill water-fill"
                    style={{ width: `${riverPreservation}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="co2-levers">
            {CO2_PRESERVATION_LEVERS.map((lever) => {
              const checked = activeLevers.includes(lever.id)
              return (
                <label
                  key={lever.id}
                  className={`pledge-item co2-lever-item ${checked ? 'is-checked' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleLever(lever.id)}
                  />
                  <div>
                    <strong>{lever.label}</strong>
                    <p>{lever.detail}</p>
                  </div>
                </label>
              )
            })}
          </div>
        </div>

        <div
          className="filter-bar"
          role="tablist"
          aria-label="Categorías de cuencas, contaminación y CO2"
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
            <div className="cycle-pill-head">
              <span className="mini-icon river-icon">
                <TopicBadgeIcon tab={activeTab} />
              </span>
              <strong>Cuencas + Riberas + CO₂</strong>
            </div>
            <span>
              Preservar riberas y evitar la quema de suelos protege el agua del río
              Amazonas y mantiene activa la captura de CO₂.
            </span>
          </div>
        </div>

        <div className="cards-grid">
          {activeContent.cards.map((card) => (
            <article key={card.id} className="bio-card pollution-card">
              <div className="card-media">
                <img src={card.image} alt={card.imageAlt} loading="lazy" />
              </div>
              <div className="bio-card-top">
                <span className="category-badge">{card.tag}</span>
                <span className="card-topic-icon" aria-hidden="true">
                  <TopicBadgeIcon tab={activeTab} />
                </span>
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
