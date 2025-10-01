import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import PlayerOfTheWeek from './components/PlayerOfTheWeek';
import Stats from './components/Stats';
import Donations from './components/Donations';
import Sponsors from './components/Sponsors';
import Team from './components/Team';
import Matches from './components/Matches';
import News from './components/News';
import History from './components/History';
import Footer from './components/Footer';
import Calendario from './pages/Calendario';
import Contacto from './pages/Contacto';

function HomePage() {
  return (
    <>
      <Hero />
      <PlayerOfTheWeek />
      <Stats />
      <Team />
      <Matches />
      <Donations />
      <Sponsors />
      <News />
      <History />
    </>
  );
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Router>
      <div className="App">
        <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} scrolled={scrolled} />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/calendario" element={<Calendario />} />
          <Route path="/contacto" element={<Contacto />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;