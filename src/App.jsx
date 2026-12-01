import './App.css'
import CornerDecor from './components/CornerDecor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CuriositiesSection from './components/CuriositiesSection'
import SustainabilitySection from './components/SustainabilitySection'
import BiodiversitySection from './components/BiodiversitySection'
import PillarsSection from './components/PillarsSection'
import ProjectDocsSection from './components/ProjectDocsSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app-shell">
      <CornerDecor />
      <Navbar />
      <main>
        <Hero />
        <CuriositiesSection />
        <SustainabilitySection />
        <BiodiversitySection />
        <PillarsSection />
        <ProjectDocsSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
