/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Products from './components/Products';
import Combine from './components/Combine';
import Markets from './components/Markets';
import Materials from './components/Materials';
import Finishes from './components/Finishes';
import FAQ from './components/FAQ';
import AboutUs from './components/AboutUs';
import Footer from './components/Footer';
import ConfiguratorModal from './components/ConfiguratorModal';
import DoypackPage from './components/DoypackPage';
import FlatBagPage from './components/FlatBagPage';
import InfoPage from './components/InfoPage';
import ScrollToTop from './components/ScrollToTop';

function HomePage({ onOpenConfigurator }: { onOpenConfigurator: () => void }) {
  return (
    <>
      <Header onOpenConfigurator={onOpenConfigurator} />
      <main>
        <Hero />
        <Features />
        <Products onOpenConfigurator={onOpenConfigurator} />
        <Combine />
        <Markets />
        <Materials />
        <Finishes />
        <FAQ />
        <AboutUs />
      </main>
      <Footer />
    </>
  );
}

function AppContent({ 
  onOpenConfigurator, 
  isConfiguratorOpen, 
  setIsConfiguratorOpen 
}: { 
  onOpenConfigurator: () => void, 
  isConfiguratorOpen: boolean,
  setIsConfiguratorOpen: (open: boolean) => void
}) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <ScrollToTop />
      <div key={location.pathname}>
        <Routes>
          <Route path="/" element={<HomePage onOpenConfigurator={onOpenConfigurator} />} />
        <Route path="/bolsas-doypack" element={<DoypackPage onOpenConfigurator={onOpenConfigurator} />} />
        <Route path="/bolsas-planas" element={<FlatBagPage onOpenConfigurator={onOpenConfigurator} />} />
        <Route 
          path="/servicios" 
          element={
            <InfoPage 
              title="Nuestros Servicios" 
              description="Ofrecemos servicios integrales de diseño, impresión y fabricación de envases flexibles. Desde la concepción de la idea hasta la entrega final, acompañamos a nuestros clientes en cada paso." 
              onOpenConfigurator={onOpenConfigurator}
              imageSeed="services-packaging"
            />
          } 
        />
        <Route 
          path="/mercados" 
          element={
            <InfoPage 
              title="Mercados" 
              description="Nuestras soluciones de packaging están presentes en diversos sectores: alimentación, cosmética, farmacia, industria química y más. Adaptamos cada envase a las normativas y necesidades de cada mercado." 
              onOpenConfigurator={onOpenConfigurator}
              imageSeed="market-industry"
            />
          } 
        />
        <Route 
          path="/acerca-de" 
          element={
            <InfoPage 
              title="Acerca de Forprini" 
              description="Forprini Packaging es líder en innovación de envases flexibles. Con años de experiencia en el sector, nos dedicamos a crear soluciones sostenibles y de alta calidad para marcas que buscan destacar." 
              onOpenConfigurator={onOpenConfigurator}
              imageSeed="team-office"
            />
          } 
        />
      </Routes>
    </div>
    {isConfiguratorOpen && <ConfiguratorModal onClose={() => setIsConfiguratorOpen(false)} />}
  </div>
  );
}

export default function App() {
  const [isConfiguratorOpen, setIsConfiguratorOpen] = useState(false);
  const openConfig = () => setIsConfiguratorOpen(true);

  return (
    <Router>
      <AppContent 
        onOpenConfigurator={openConfig} 
        isConfiguratorOpen={isConfiguratorOpen} 
        setIsConfiguratorOpen={setIsConfiguratorOpen} 
      />
    </Router>
  );
}
