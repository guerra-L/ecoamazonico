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
          <span className="eyebrow">¿Sabías que…? · Río Amazonas y CO₂</span>
          <h2>Cuencas, riberas y CO₂ en el equilibrio del Amazonas</h2>
          <p>
            Descubre cómo las riberas arboladas, el suelo libre de quema y los humedales
            regulan el dióxido de carbono (CO₂) y protegen el agua del río Amazonas.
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
          <div className="curiosity-halo" aria-hidden="true" />
          <div className="curiosity-media">
            <img src={currentFact.image} alt={currentFact.imageAlt} />
          </div>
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

