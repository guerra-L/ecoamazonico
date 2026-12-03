import { useState } from 'react'
import { ACTION_PILLARS, SUSTAINABLE_ACTIONS } from '../data/amazonData'

function PillarIcon({ id }) {
  if (id === 'conservacion') {
    return (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M3 16c3-3 6-3 9 0s6 3 9 0M6 11c0-4 3-7 6-7s6 3 6 7"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    )
  }
  if (id === 'bioeconomia') {
    return (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M12 20V9M12 13c-4 0-6-2.5-6-6 4 0 6 2 6 6Zm0-2c4 0 6-2.5 6-6-4 0-6 2-6 6Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  if (id === 'ecoturismo') {
    return (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M12 3 4 7v5c0 4.6 3.4 8.6 8 9.6 4.6-1 8-5 8-9.6V7l-8-4Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M4 18V8m5 10V5m5 13v-7m5 7V9"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

function PillarsSection() {
  const [selectedIds, setSelectedIds] = useState(['cero-quema'])

  const toggleAction = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const totalScore = SUSTAINABLE_ACTIONS.reduce(
    (sum, action) => (selectedIds.includes(action.id) ? sum + action.impactPoints : sum),
    0,
  )

  const guardianLevel =
    totalScore === 100
      ? 'Embajador Amazónico'
      : totalScore >= 75
        ? 'Guardián del Bosque'
        : totalScore >= 50
          ? 'Protector Verde'
          : totalScore >= 25
            ? 'Aliado Sostenible'
            : 'Explorador Inicial'

  return (
    <>
      <section id="pilares" className="section section-alt">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-kicker">Estrategia territorial</span>
              <h2>Pilares para cuencas y suelos sanos</h2>
            </div>
            <p className="section-subtitle">
              Cuatro líneas de acción orientadas a proteger fajas ribereñas, erradicar la
              quema del suelo y reducir la contaminación en comunidades amazónicas.
            </p>
          </div>

          <div className="pillars-grid">
            {ACTION_PILLARS.map((pillar) => (
              <article key={pillar.id} className="pillar-card">
                <div className="pillar-header-row">
                  <span className="pillar-tag">{pillar.tag}</span>
                  <span className="pillar-icon" aria-hidden="true">
                    <PillarIcon id={pillar.id} />
                  </span>
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
                <ul>
                  {pillar.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="compromiso" className="section">
        <div className="container pledge-box">
          <div className="pledge-info">
            <span className="section-kicker">Participación ciudadana</span>
            <h2>Tu compromiso por riberas y suelos limpios</h2>
            <p>
              Evitar la quema, proteger las orillas y manejar bien los residuos reduce de
              forma directa la contaminación que llega a los ríos amazónicos:
            </p>

            <div className="progress-card" aria-live="polite">
              <div className="progress-header">
                <span>Nivel de compromiso activo</span>
                <strong>{totalScore} %</strong>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${totalScore}%` }} />
              </div>
              <div className="guardian-row">
                <span className="guardian-badge">{guardianLevel}</span>
                <p className="progress-caption">
                  {selectedIds.length} de {SUSTAINABLE_ACTIONS.length} prácticas sostenibles
                </p>
              </div>
            </div>
          </div>

          <div className="pledge-list">
            {SUSTAINABLE_ACTIONS.map((action) => {
              const checked = selectedIds.includes(action.id)
              return (
                <label
                  key={action.id}
                  className={`pledge-item ${checked ? 'is-checked' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleAction(action.id)}
                  />
                  <span>{action.label}</span>
                </label>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}

export default PillarsSection
