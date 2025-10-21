import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Context Providers
import { AppProvider } from './context';

// Analytics
import { useAnalytics } from './hooks/useAnalytics';

// Common Components
import { ErrorBoundary } from './components/common/ErrorBoundary';
import SEO from './components/SEO';
import SEO_CONFIG from './config/seo';
import PageTransition from './components/PageTransition';
import StructuredData, {
  getSportsOrganizationSchema,
  getWebsiteSchema,
} from './components/StructuredData';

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
// import Matches from './components/Matches';
import Sponsors from './components/Sponsors';
import SponsorsBanner from './components/SponsorsBanner';
import News from './components/News';
import History from './components/History';
import WhySupport from './components/WhySupport';
import AdBanner from './components/AdBanner';

// Loading component
import LoadingSpinner from './components/common/LoadingSpinner/LoadingSpinner';
// import SponsorsSocialProof from './components/SponsorsSocialProof';

// Lazy-loaded Pages
const Calendario = lazy(() => import('./pages/Calendario'));
const Contacto = lazy(() => import('./pages/Contacto'));
const Bancanos = lazy(() => import('./pages/Bancanos'));
const Donaciones = lazy(() => import('./pages/Donaciones'));
const NotFound = lazy(() => import('./pages/NotFound'));

/**
 * Loading component for Suspense fallback
 */
const LoadingFallback = () => (
  <div className="loading-fallback">
    <LoadingSpinner size="large" />
  </div>
);

/**
 * Home Page Component
 * Organización simplificada:
 * 1. Hero - Primera impresión y CTA principal
 * 2. SponsorsBanner - Banner de logos de sponsors
 * 3. WhySupport - Beneficios de ser sponsor
 * 4. [AD] Banner publicitario #1
 * 5. PlayerOfTheWeek - Engagement emocional
 * 6. Team - La banda (con accordion para reducir scroll)
 * 7. [AD] Banner publicitario #2
 * 8. Sponsors - Sponsors actuales
 * 9. History - Storytelling del club
 * 10. News - Últimas novedades
 * 11. [AD] Banner publicitario #3
 *
 * Nota: Matches eliminado - toda info de partidos está en /calendario
 * Nota: Donaciones ahora es una página separada en /donaciones
 */
function HomePage() {
  return (
    <>
      <SEO {...SEO_CONFIG.home} />
      <StructuredData data={[getSportsOrganizationSchema(), getWebsiteSchema()]} />
      <Hero />
      <SponsorsBanner />
      <WhySupport />

      {/* Anuncio 1: Después de WhySupport */}
      <AdBanner slot="homepage.topBanner" size="auto" format="auto" testMode="test" />

      <PlayerOfTheWeek />
      <Team />

      {/* Anuncio 2: Después de Team */}
      <AdBanner slot="homepage.betweenSections" size="auto" format="auto" testMode="test" />

      <Sponsors />
      <History />
      <News />

      {/* Anuncio 3: Después de News (final de página) */}
      <AdBanner
        slot="homepage.bottomBanner"
        size="leaderboard"
        format="horizontal"
        testMode="test"
      />
    </>
  );
}

/**
 * Analytics Wrapper Component
 * Initializes analytics tracking for all pages
 */
function AnalyticsWrapper({ children }) {
  useAnalytics(); // Initialize analytics tracking
  return children;
}

/**
 * Main App Component
 * Now with ErrorBoundary, AppProvider, and performance optimizations
 */
function App() {
  return (
    <ErrorBoundary>
      <Router>
        <AnalyticsWrapper>
          <AppProvider>
            <SkipLink />
            <div className="App">
              <Header />
              <main id="main-content" tabIndex="-1">
                <PageTransition>
                  <Suspense fallback={<LoadingFallback />}>
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/calendario" element={<Calendario />} />
                      <Route path="/bancanos" element={<Bancanos />} />
                      <Route path="/donaciones" element={<Donaciones />} />
                      <Route path="/contacto" element={<Contacto />} />
                      {/* Catch-all route for 404 */}
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </Suspense>
                </PageTransition>
              </main>
              <Footer />
              <FloatingWhatsApp />
              <BackToTop />
            </div>
          </AppProvider>
        </AnalyticsWrapper>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
