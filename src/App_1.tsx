import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ExaminationsSection from './components/ExaminationsSection';
import TreatmentsSection from './components/TreatmentsSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <ExaminationsSection />
        <TreatmentsSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
