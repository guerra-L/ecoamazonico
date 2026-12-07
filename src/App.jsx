import './App.css'
import CornerDecor from './components/CornerDecor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SectionDivider from './components/SectionDivider'
import PollutionAndCo2Section from './components/PollutionAndCo2Section'
import SustainabilitySection from './components/SustainabilitySection'
import CuriositiesSection from './components/CuriositiesSection'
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
        <SectionDivider tone="emerald" variant="co2" />
        <PollutionAndCo2Section />
        <SectionDivider variant="river" />
        <SustainabilitySection />
        <SectionDivider tone="emerald" variant="leaf" />
        <CuriositiesSection />
        <SectionDivider variant="river" />
        <BiodiversitySection />
        <SectionDivider variant="leaf" />
        <PillarsSection />
        <SectionDivider variant="co2" />
        <ProjectDocsSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
