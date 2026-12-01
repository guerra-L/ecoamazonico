import { useState } from 'react'
import { AMAZON_CURIOSITIES } from '../data/amazonData'

function CuriositiesSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const currentFact = AMAZON_CURIOSITIES[activeIndex]

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % AMAZON_CURIOSITIES.length)
  }

  return (
    <section className="section curiosities-band" aria-label="Curiosidades del bioma amazónico">
      <div className="container curiosities-grid">
        <div className="curiosities-intro">
          <span className="eyebrow">¿Sabías que…? · Pulmón Vivo</span>
          <h2>Secretos sorprendentes de la Amazonía</h2>
          <p>
            Explora datos fascinantes que explican por qué la selva amazónica es clave
            para el clima, el agua y la vida en toda Sudamérica.
          </p>
          <div className="curiosity-nav">
            {AMAZON_CURIOSITIES.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={`curiosity-pill ${index === activeIndex ? 'is-active' : ''}`}
                onClick={() => setActiveIndex(index)}
              >
                {item.badge}
              </button>
            ))}
          </div>
        </div>

        <article className="curiosity-spotlight" aria-live="polite">
          <div className="curiosity-top">
            <span className="curiosity-stat">{currentFact.stat}</span>
            <span className="curiosity-counter">
              {activeIndex + 1} / {AMAZON_CURIOSITIES.length}
            </span>
          </div>
          <h3>{currentFact.title}</h3>
          <p className="curiosity-detail">{currentFact.detail}</p>
          <div className="curiosity-footer">
            <p className="curiosity-takeaway">
              <strong>Clave sostenible:</strong> {currentFact.takeaway}
            </p>
            <button type="button" className="btn btn-light" onClick={handleNext}>
              Siguiente dato →
            </button>
          </div>
        </article>
      </div>
    </section>
  )
}

export default CuriositiesSection

