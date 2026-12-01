import { useEffect, useState } from 'react'
import { BIODIVERSITY_CATEGORIES, BIODIVERSITY_ITEMS } from '../data/amazonData'

function BiodiversitySection() {
  const [selectedCategory, setSelectedCategory] = useState('Todas')
  const [activeSpecies, setActiveSpecies] = useState(null)

  const filteredItems =
    selectedCategory === 'Todas'
      ? BIODIVERSITY_ITEMS
      : BIODIVERSITY_ITEMS.filter((item) => item.category === selectedCategory)

  useEffect(() => {
    if (!activeSpecies) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveSpecies(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeSpecies])

  return (
    <section id="biodiversidad" className="section">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Riqueza natural</span>
            <h2>Biodiversidad y ecosistemas emblemáticos</h2>
          </div>
          <p className="section-subtitle">
            Filtra por categoría y haz clic en cualquier ficha para descubrir su hábitat,
            función ecológica y cómo ayudar a protegerla.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filtrar biodiversidad">
          {BIODIVERSITY_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`filter-chip ${selectedCategory === category ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="cards-grid">
          {filteredItems.map((item) => (
            <article key={item.id} className="bio-card bio-card-interactive">
              <div className="card-media">
                <img src={item.image} alt={item.imageAlt} loading="lazy" />
              </div>
              <div className="bio-card-top">
                <span className="category-badge">{item.category}</span>
                <span className={`status-badge tone-${item.statusTone}`}>{item.status}</span>
              </div>
              <h3>{item.name}</h3>
              <p className="scientific-name">{item.scientificName}</p>
              <p className="bio-summary">{item.summary}</p>
              <dl className="bio-meta">
                <div>
                  <dt>Hábitat</dt>
                  <dd>{item.habitat}</dd>
                </div>
                <div>
                  <dt>Rol ecológico</dt>
                  <dd>{item.ecologicalRole}</dd>
                </div>
              </dl>
              <button
                type="button"
                className="card-action-btn"
                onClick={() => setActiveSpecies(item)}
              >
                Explorar ficha completa →
              </button>
            </article>
          ))}
        </div>
      </div>

      {activeSpecies && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setActiveSpecies(null)}
        >
          <div
            className="species-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-species-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Cerrar ficha"
              onClick={() => setActiveSpecies(null)}
            >
              ✕
            </button>
            <div className="modal-media">
              <img src={activeSpecies.image} alt={activeSpecies.imageAlt} />
            </div>
            <div className="modal-body">
              <div className="bio-card-top">
                <span className="category-badge">{activeSpecies.category}</span>
                <span className={`status-badge tone-${activeSpecies.statusTone}`}>
                  {activeSpecies.status}
                </span>
              </div>
              <h3 id="modal-species-title">{activeSpecies.name}</h3>
              <p className="scientific-name">{activeSpecies.scientificName}</p>
              <p>{activeSpecies.summary}</p>
              <div className="modal-highlights">
                <div>
                  <strong>Hábitat principal</strong>
                  <p>{activeSpecies.habitat}</p>
                </div>
                <div>
                  <strong>Rol en el ecosistema</strong>
                  <p>{activeSpecies.ecologicalRole}</p>
                </div>
                <div className="help-callout">
                  <strong>Cómo puedes ayudar</strong>
                  <p>{activeSpecies.howToHelp}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default BiodiversitySection
