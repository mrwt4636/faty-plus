import React, { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Features from './components/Features.jsx';
import Services from './components/Services.jsx';
import AppBanner from './components/AppBanner.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  // Which nav link is highlighted. Navbar sets it when a link is clicked.
  const [active, setActive] = useState('top');

  return (
    <div className="fp" dir="rtl" id="top">
      <Navbar active={active} onNavigate={setActive} />
      <Hero />
      <Features />
      <Services />
      <AppBanner />
      <Footer />
    </div>
  );
}
