import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Context Providers
import { AppProvider } from './context';

// Common Components
import { ErrorBoundary } from './components/common/ErrorBoundary';

// Layout Components (not lazy-loaded for better UX)
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import BackToTop from './components/BackToTop';
import SkipLink from './components/SkipLink';

// Home Page Components (not lazy-loaded for better initial load)
import Hero from './components/Hero';
import PlayerOfTheWeek from './components/PlayerOfTheWeek';
import Team from './components/Team';
import Matches from './components/Matches';
import Sponsors from './components/Sponsors';
import News from './components/News';
import History from './components/History';
import WhySupport from './components/WhySupport';
import SponsorsSocialProof from './components/SponsorsSocialProof';

// Lazy-loaded Pages
const Calendario = lazy(() => import('./pages/Calendario'));
const Contacto = lazy(() => import('./pages/Contacto'));
const Bancanos = lazy(() => import('./pages/Bancanos'));

/**
 * Loading component for Suspense fallback
 */
const LoadingFallback = () => (
  <div
    className="loading-fallback"
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      fontSize: '1.5rem',
      color: 'var(--verde-oscuro, #2D5A3D)',
    }}
  >
    Cargando... ⚽
  </div>
);

/**
 * Home Page Component
 * Reorganizado según funnel de conversión de sponsors:
 * 1. Hero - Primera impresión y CTA principal
 * 2. SponsorsSocialProof - Prueba social inmediata (logos de sponsors)
 * 3. WhySupport - Beneficios de ser sponsor
 * 4. Matches - Próximos partidos (visibilidad del sponsor)
 * 5. PlayerOfTheWeek - Engagement emocional
 * 6. Team - La banda (con accordion para reducir scroll)
 * 7. Sponsors - Sponsors actuales
 * 8. History - Storytelling del club
 * 9. News - Últimas novedades
 */
function HomePage() {
  return (
    <>
      <Hero />
      <SponsorsSocialProof />
      <WhySupport />
      <Matches />
      <PlayerOfTheWeek />
      <Team />
      <Sponsors />
      <History />
      <News />
    </>
  );
}

/**
 * Main App Component
 * Now with ErrorBoundary, AppProvider, and performance optimizations
 */
function App() {
  return (
    <ErrorBoundary>
      <Router>
        <AppProvider>
          <SkipLink />
          <div className="App">
            <Header />
            <main id="main-content" tabIndex="-1">
              <Suspense fallback={<LoadingFallback />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/calendario" element={<Calendario />} />
                  <Route path="/bancanos" element={<Bancanos />} />
                  <Route path="/contacto" element={<Contacto />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
            <FloatingWhatsApp />
            <BackToTop />
          </div>
        </AppProvider>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
