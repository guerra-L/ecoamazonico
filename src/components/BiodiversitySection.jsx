import { useState } from 'react'
import { BIODIVERSITY_CATEGORIES, BIODIVERSITY_ITEMS } from '../data/amazonData'

function BiodiversitySection() {
  const [selectedCategory, setSelectedCategory] = useState('Todas')

  const filteredItems =
    selectedCategory === 'Todas'
      ? BIODIVERSITY_ITEMS
      : BIODIVERSITY_ITEMS.filter((item) => item.category === selectedCategory)

  return (
    <section id="biodiversidad" className="section">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Riqueza natural</span>
            <h2>Biodiversidad y ecosistemas emblemáticos</h2>
          </div>
          <p className="section-subtitle">
            Filtra por categoría para conocer especies clave, su estado de conservación y
            la función ecológica que cumplen dentro de la selva amazónica.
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
            <article key={item.id} className="bio-card">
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
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BiodiversitySection

