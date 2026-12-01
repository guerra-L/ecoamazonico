import './App.css'
import CornerDecor from './components/CornerDecor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SectionDivider from './components/SectionDivider'
import CuriositiesSection from './components/CuriositiesSection'
import PollutionAndCo2Section from './components/PollutionAndCo2Section'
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
        <SectionDivider tone="emerald" />
        <CuriositiesSection />
        <SectionDivider tone="bg" />
        <SustainabilitySection />
        <SectionDivider tone="alt" />
        <PollutionAndCo2Section />
        <BiodiversitySection />
        <SectionDivider tone="alt" />
        <PillarsSection />
        <SectionDivider tone="alt" />
        <ProjectDocsSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
