import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BiodiversitySection from './components/BiodiversitySection'
import PillarsSection from './components/PillarsSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero />
        <BiodiversitySection />
        <PillarsSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
