import { useState } from 'react'
import { PROJECT_METADATA, WIREFRAME_BLOCKS } from '../data/projectDocs'

const DOC_TABS = [
  { id: 'contexto', label: 'Tema y Problema' },
  { id: 'antecedentes', label: 'Antecedentes' },
  { id: 'wireframe', label: 'Wireframe' },
  { id: 'prototipo', label: 'Prototipo' },
  { id: 'prompt', label: 'Prompt' },
]

function ProjectDocsSection() {
  const [activeTab, setActiveTab] = useState('contexto')

  return (
    <section id="proyecto" className="section section-alt">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Documentación del proyecto</span>
            <h2>Estructura académica y diseño de EcoAmazónico</h2>
          </div>
          <p className="section-subtitle">
            Consulta el planteamiento completo del proyecto: tema, línea de investigación,
            problema, justificación, antecedentes, wireframe, prototipo y prompt base.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Secciones de documentación">
          {DOC_TABS.map((tab) => (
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

        <div className="doc-panel">
          {activeTab === 'contexto' && (
            <div className="doc-grid">
              <article className="doc-card">
                <span className="pillar-tag">01 · Tema</span>
                <h3>Enfoque central</h3>
                <p>{PROJECT_METADATA.tema}</p>
              </article>

              <article className="doc-card">
                <span className="pillar-tag">02 · Línea de investigación</span>
                <h3>Área tecnológica y ambiental</h3>
                <p>{PROJECT_METADATA.lineaInvestigacion}</p>
              </article>

              <article className="doc-card">
                <span className="pillar-tag">03 · Descripción del problema</span>
                <h3>Situación detectada</h3>
                <p>{PROJECT_METADATA.problema}</p>
              </article>

              <article className="doc-card">
                <span className="pillar-tag">04 · Justificación</span>
                <h3>Importancia del proyecto</h3>
                <p>{PROJECT_METADATA.justificacion}</p>
              </article>
            </div>
          )}

          {activeTab === 'antecedentes' && (
            <div className="doc-stack">
              <div className="doc-intro">
                <span className="pillar-tag">05 · Antecedentes</span>
                <h3>Referentes regionales y digitales</h3>
                <p>
                  El diseño de EcoAmazónico toma como base experiencias previas de monitoreo
                  ambiental, bioeconomía y divulgación ecológica abierta en la Amazonía.
                </p>
              </div>
              <div className="cards-grid">
                {PROJECT_METADATA.antecedentes.map((item) => (
                  <article key={item.title} className="doc-card">
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </article>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'wireframe' && (
            <div className="doc-stack">
              <div className="doc-intro">
                <span className="pillar-tag">06 · Wireframe</span>
                <h3>Esquema estructural de baja fidelidad</h3>
                <p>
                  Distribución jerárquica de bloques pensada para lectura progresiva en
                  escritorio y adaptación vertical en dispositivos móviles.
                </p>
              </div>
              <div className="wireframe-board" aria-label="Esquema wireframe de la interfaz">
                {WIREFRAME_BLOCKS.map((block) => (
                  <div key={block.zone} className={`wireframe-block size-${block.height}`}>
                    <strong>{block.zone}</strong>
                    <span>{block.layout}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'prototipo' && (
            <div className="doc-stack">
              <div className="doc-intro">
                <span className="pillar-tag">07 · Prototipo funcional</span>
                <h3>Implementación interactiva en React + Vite</h3>
                <p>{PROJECT_METADATA.prototipo.resumen}</p>
              </div>
              <article className="doc-card">
                <h3>Módulos implementados en el prototipo</h3>
                <ul className="doc-list">
                  {PROJECT_METADATA.prototipo.modulos.map((modulo) => (
                    <li key={modulo}>{modulo}</li>
                  ))}
                </ul>
              </article>
            </div>
          )}

          {activeTab === 'prompt' && (
            <div className="doc-stack">
              <div className="doc-intro">
                <span className="pillar-tag">08 · Prompt</span>
                <h3>Prompt estructurado del proyecto</h3>
                <p>
                  Instrucción base utilizada para definir la arquitectura, el contenido
                  temático y la experiencia interactiva de EcoAmazónico.
                </p>
              </div>
              <pre className="prompt-box">
                <code>{PROJECT_METADATA.promptBase}</code>
              </pre>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default ProjectDocsSection

