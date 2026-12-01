function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a className="brand" href="#inicio" aria-label="EcoAmazónico inicio">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M19.5 4.5C12.5 4.5 7 8.4 5.5 14.5C4.9 16.9 5.5 19.5 5.5 19.5C5.5 19.5 8.1 20.1 10.5 19.5C16.6 18 19.5 12.5 19.5 4.5Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M5.5 19.5C8.5 15.5 12 12 16.5 8.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span>EcoAmazónico</span>
        </a>

        <nav className="nav-links" aria-label="Navegación principal">
          <a href="#inicio">Inicio</a>
          <a href="#sostenibilidad">Sostenibilidad</a>
          <a href="#contaminacion">Ríos, Suelo y CO₂</a>
          <a href="#biodiversidad">Biodiversidad</a>
          <a href="#pilares">Pilares</a>
          <a href="#compromiso">Acción</a>
          <a href="#proyecto">Proyecto</a>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
