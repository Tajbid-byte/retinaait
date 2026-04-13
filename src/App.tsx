import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GradesSection from './components/GradesSection';
import ScreeningSection from './components/ScreeningSection';
import PipelineSection from './components/PipelineSection';
import ArchitectureSection from './components/ArchitectureSection';
import ModelsSection from './components/ModelsSection';
import ResultsSection from './components/ResultsSection';
import XAISection from './components/XAISection';
import Footer from './components/Footer';
import Divider from './components/Divider';

export default function App() {
  return (
    <div className="noise">
      <Navbar />
      <Hero />
      <Divider />
      <GradesSection />
      <Divider />
      <ScreeningSection />
      <Divider />
      <PipelineSection />
      <Divider />
      <ArchitectureSection />
      <Divider />
      <ModelsSection />
      <Divider />
      <ResultsSection />
      <Divider />
      <XAISection />
      <Divider />
      <Footer />
    </div>
  );
}
