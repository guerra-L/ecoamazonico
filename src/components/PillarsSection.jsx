import { useState } from 'react'
import { ACTION_PILLARS, SUSTAINABLE_ACTIONS } from '../data/amazonData'

const PILLAR_ICONS = {
  conservacion: '🌱',
  bioeconomia: '🌰',
  ecoturismo: '🛶',
  educacion: '🔬',
}

function PillarsSection() {
  const [selectedIds, setSelectedIds] = useState(['productos-bosque'])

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
              <h2>Pilares de EcoAmazónico</h2>
            </div>
            <p className="section-subtitle">
              Cuatro líneas de trabajo orientadas a mantener el bosque en pie, impulsar el
              desarrollo local y difundir conocimiento ambiental confiable.
            </p>
          </div>

          <div className="pillars-grid">
            {ACTION_PILLARS.map((pillar) => (
              <article key={pillar.id} className="pillar-card">
                <div className="pillar-header-row">
                  <span className="pillar-tag">{pillar.tag}</span>
                  <span className="pillar-icon" aria-hidden="true">
                    {PILLAR_ICONS[pillar.id]}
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
            <h2>Tu compromiso con la Amazonía</h2>
            <p>
              Las decisiones cotidianas de consumo e información influyen directamente en la
              presión sobre los bosques tropicales. Selecciona las acciones que aplicas o
              deseas adoptar:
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

