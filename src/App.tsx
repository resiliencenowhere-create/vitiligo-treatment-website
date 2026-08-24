import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ExaminationsSection from './components/ExaminationsSection';
import TreatmentsSection from './components/TreatmentsSection';
import Footer from './components/Footer';
import ConcentratedHerbalExtractsPage from './pages/ConcentratedHerbalExtractsPage';
import HerbalFumigationPage from './pages/HerbalFumigationPage';
import AcupointTherapyPage from './pages/AcupointTherapyPage';
import PhotonicDrugDeliveryPage from './pages/PhotonicDrugDeliveryPage';
import NanoMicroneedleInjectionPage from './pages/NanoMicroneedleInjectionPage';
import CgfTherapyPage from './pages/CgfTherapyPage';
import ImmunomodulationTherapyPage from './pages/ImmunomodulationTherapyPage';
import MedicationTherapyPage from './pages/MedicationTherapyPage';
import SuctionBlisterEpidermalGraftingPage from './pages/SuctionBlisterEpidermalGraftingPage';
import MycellCellSuspensionPage from './pages/MycellCellSuspensionPage';
import PrpAutologousEpidermalGraftingPage from './pages/PrpAutologousEpidermalGraftingPage';
import SplitThicknessSkinGraftPage from './pages/SplitThicknessSkinGraftPage';
import Excimer308nmLaserPage from './pages/Excimer308nmLaserPage';
import NbUvbPage from './pages/NbUvbPage';
import WofmannPhototherapyPage from './pages/WofmannPhototherapyPage';
import Local236bPhototherapyPage from './pages/Local236bPhototherapyPage';
import FractionalLaserPage from './pages/FractionalLaserPage';
import ElectromagneticTherapyPage from './pages/ElectromagneticTherapyPage';
import RedBlueLightTherapyPage from './pages/RedBlueLightTherapyPage';
import PhotonicEnergyTherapyPage from './pages/PhotonicEnergyTherapyPage';
import PhotonicGuidedTherapyPage from './pages/PhotonicGuidedTherapyPage';
import TcmSyndromeDifferentiationPage from './pages/TcmSyndromeDifferentiationPage';
import BloodImmuneAssessmentPage from './pages/BloodImmuneAssessmentPage';
import OpticalExaminationPage from './pages/OpticalExaminationPage';
import { usePathname } from './lib/navigate';

function HomePage() {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      requestAnimationFrame(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      });
    }
  }, []);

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

function App() {
  const [path, setPath] = useState(() => window.location.pathname);

  useEffect(() => usePathname(setPath), []);

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, [path]);

  if (path === '/treatments/concentrated-herbal-extracts') {
    return <ConcentratedHerbalExtractsPage />;
  }

  if (path === '/treatments/herbal-fumigation') {
    return <HerbalFumigationPage />;
  }

  if (path === '/treatments/acupoint-therapy') {
    return <AcupointTherapyPage />;
  }

  if (path === '/treatments/photonic-drug-delivery') {
    return <PhotonicDrugDeliveryPage />;
  }

  if (path === '/treatments/nano-microneedle-injection') {
    return <NanoMicroneedleInjectionPage />;
  }

  if (path === '/treatments/cgf-therapy') {
    return <CgfTherapyPage />;
  }

  if (path === '/treatments/immunomodulation-therapy') {
    return <ImmunomodulationTherapyPage />;
  }

  if (path === '/treatments/medication-therapy') {
    return <MedicationTherapyPage />;
  }

  if (path === '/treatments/suction-blister-epidermal-grafting') {
    return <SuctionBlisterEpidermalGraftingPage />;
  }

  if (path === '/treatments/mycell-cell-suspension') {
    return <MycellCellSuspensionPage />;
  }

  if (path === '/treatments/prp-autologous-epidermal-grafting') {
    return <PrpAutologousEpidermalGraftingPage />;
  }

  if (path === '/treatments/split-thickness-skin-graft') {
    return <SplitThicknessSkinGraftPage />;
  }

  if (path === '/treatments/308nm-excimer-laser') {
    return <Excimer308nmLaserPage />;
  }

  if (path === '/treatments/nb-uvb') {
    return <NbUvbPage />;
  }

  if (path === '/treatments/wofmann-phototherapy') {
    return <WofmannPhototherapyPage />;
  }

  if (path === '/treatments/236b-local-phototherapy') {
    return <Local236bPhototherapyPage />;
  }

  if (path === '/treatments/fractional-laser') {
    return <FractionalLaserPage />;
  }

  if (path === '/treatments/electromagnetic-therapy') {
    return <ElectromagneticTherapyPage />;
  }

  if (path === '/treatments/red-blue-light-therapy') {
    return <RedBlueLightTherapyPage />;
  }

  if (path === '/treatments/photonic-energy-therapy') {
    return <PhotonicEnergyTherapyPage />;
  }

  if (path === '/treatments/photonic-guided-therapy') {
    return <PhotonicGuidedTherapyPage />;
  }

  if (path === '/examinations/tcm-syndrome-differentiation') {
    return <TcmSyndromeDifferentiationPage />;
  }

  if (path === '/examinations/blood-immune-assessment') {
    return <BloodImmuneAssessmentPage />;
  }

  if (path === '/examinations/optical-examination') {
    return <OpticalExaminationPage />;
  }

  return <HomePage />;
}

export default App;
