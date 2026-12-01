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
          <span className="eyebrow">¿Sabías que…? · Suelo y Cuenca</span>
          <h2>Cómo la quema y la contaminación afectan a los ríos</h2>
          <p>
            Descubre por qué la salud del suelo amazónico y de las riberas arboladas
            determina la limpieza del agua en quebradas, cochas y ríos.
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

