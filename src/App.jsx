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
        <SectionDivider tone="emerald" />
        <PollutionAndCo2Section />
        <SectionDivider />
        <SustainabilitySection />
        <SectionDivider tone="emerald" />
        <CuriositiesSection />
        <SectionDivider />
        <BiodiversitySection />
        <SectionDivider />
        <PillarsSection />
        <SectionDivider />
        <ProjectDocsSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
